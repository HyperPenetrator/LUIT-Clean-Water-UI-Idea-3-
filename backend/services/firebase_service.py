import os
import json
import logging

logger = logging.getLogger(__name__)

class FirebaseService:
    """Firebase service for database operations"""
    
    def __init__(self):
        """Initialize Firebase app"""
        # If running in dev mode, skip initializing real Firebase
        if os.getenv('FIREBASE_DEV_MODE') == 'true':
            logger.info('FIREBASE_DEV_MODE enabled; running without Firebase')
            self.db = None
            return

        # Proceed with normal Firebase initialization (import lazily)
        try:
            import firebase_admin
            from firebase_admin import credentials, firestore, storage, auth

            cred = None

            # Method 1: service account file
            cred_path = os.getenv('FIREBASE_KEY_PATH', 'serviceAccountKey.json')
            if cred_path and os.path.exists(cred_path):
                cred = credentials.Certificate(cred_path)

            # Method 2: credentials JSON in env var
            elif os.getenv('FIREBASE_CREDENTIALS'):
                cred = credentials.Certificate(json.loads(os.getenv('FIREBASE_CREDENTIALS')))

            # Method 3: construct from individual env vars
            elif os.getenv('FIREBASE_PROJECT_ID'):
                cred_dict = {
                    'type': 'service_account',
                    'project_id': os.getenv('FIREBASE_PROJECT_ID'),
                    'private_key_id': os.getenv('FIREBASE_PRIVATE_KEY_ID'),
                    'private_key': os.getenv('FIREBASE_PRIVATE_KEY', '').replace('\\n', '\n'),
                    'client_email': os.getenv('FIREBASE_CLIENT_EMAIL'),
                    'client_id': os.getenv('FIREBASE_CLIENT_ID'),
                }
                cred = credentials.Certificate(cred_dict)

            if not cred:
                logger.warning('No Firebase credentials found; falling back to dev mode')
                self.db = None
                return

            storage_bucket = os.getenv('FIREBASE_STORAGE_BUCKET') or (os.getenv('FIREBASE_PROJECT_ID') + '.appspot.com' if os.getenv('FIREBASE_PROJECT_ID') else None)

            firebase_admin.initialize_app(cred, {'storageBucket': storage_bucket} if storage_bucket else None)
            self.db = firestore.client()
            # store module refs for later use
            self._firestore = firestore
            self._storage = storage
        except Exception as e:
            logger.error(f'Failed to initialize Firebase: {e}')
            self.db = None
            self._firestore = None
            self._storage = None

    def add_water_quality_report(self, report_data):
        import uuid
        report_id = str(uuid.uuid4())
        if self.db:
            self.db.collection('water_quality_reports').document(report_id).set(report_data)
        return report_id

    def get_water_quality_reports(self, district=None):
        try:
            if not self.db:
                return {}
            if district:
                docs = self.db.collection('water_quality_reports').where(filter=self._firestore.FieldFilter('district', '==', district)).stream()
            else:
                docs = self.db.collection('water_quality_reports').stream()
            reports = {doc.id: doc.to_dict() for doc in docs}
            return reports
        except Exception as e:
            logger.info(f'No reports found or error: {e}')
            return {}

    def get_active_reports(self):
        try:
            if not self.db:
                return {}
            docs = self.db.collection('water_quality_reports').where(filter=self._firestore.FieldFilter('active', '==', True)).stream()
            reports = {}
            for doc in docs:
                data = doc.to_dict()
                if data.get('status') in ['reported', 'contaminated']:
                    reports[doc.id] = data
            return reports
        except Exception as e:
            logger.info(f'No active reports found or error: {e}')
            return {}

    def update_report_status(self, report_id, status):
        if self.db:
            self.db.collection('water_quality_reports').document(report_id).update({'status': status})
        return True

    def add_lab_assignment(self, assignment_data):
        import uuid
        assignment_id = str(uuid.uuid4())
        if self.db:
            self.db.collection('lab_assignments').document(assignment_id).set(assignment_data)
        return assignment_id

    def add_phc_user(self, user_data):
        import uuid
        user_id = str(uuid.uuid4())
        if self.db:
            self.db.collection('phc_users').document(user_id).set(user_data)
        return user_id

    def add_lab_user(self, user_data):
        import uuid
        user_id = str(uuid.uuid4())
        if self.db:
            self.db.collection('lab_users').document(user_id).set(user_data)
        return user_id

    def get_phc_by_email(self, email):
        try:
            if not self.db:
                logger.warning('Database not initialized (dev mode)')
                return None
            docs = self.db.collection('phc_users').where(filter=self._firestore.FieldFilter('email', '==', email)).stream()
            users = {doc.id: doc.to_dict() for doc in docs}
            return users if users else None
        except Exception as e:
            logger.error(f'Error getting PHC user: {e}', exc_info=True)
            return None

    def get_lab_by_email(self, email):
        try:
            if not self.db:
                return None
            docs = self.db.collection('lab_users').where(filter=self._firestore.FieldFilter('email', '==', email)).stream()
            users = {doc.id: doc.to_dict() for doc in docs}
            return users if users else None
        except Exception as e:
            logger.error(f'Error getting Lab user: {e}', exc_info=True)
            return None

    def upload_file(self, file_path, destination_path):
        if not self.db:
            logger.warning("Firebase not initialized - skipping file upload")
            return f"/dev/uploads/{destination_path}"
        try:
            bucket = self._storage.bucket()
            blob = bucket.blob(destination_path)
            blob.upload_from_filename(file_path)
            return blob.public_url
        except Exception as e:
            logger.error(f'File upload failed: {e}')
            return f'/dev/uploads/{destination_path}'

    def add_lab_solution(self, solution_data):
        import uuid
        solution_id = str(uuid.uuid4())
        if self.db:
            self.db.collection('lab_solutions').document(solution_id).set(solution_data)
        return solution_id

    def get_lab_solutions(self, district=None):
        try:
            if not self.db:
                return {}
            if district:
                docs = self.db.collection('lab_solutions').where(filter=firestore.FieldFilter('district', '==', district)).stream()
            else:
                docs = self.db.collection('lab_solutions').stream()
            solutions = {doc.id: doc.to_dict() for doc in docs}
            return solutions
        except Exception as e:
            logger.info(f'No lab solutions found: {e}')
            return {}

firebase_service = FirebaseService()
