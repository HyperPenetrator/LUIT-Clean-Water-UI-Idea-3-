# Local Deployment Instructions

Since Docker isn't installed, here are your options:

## Option 1: Install Docker Desktop (Recommended)

### Windows:
1. Download [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop)
2. Run the installer and follow the setup wizard
3. Restart your computer
4. Run from the repo root:
   ```powershell
   docker-compose up --build
   ```

Then access:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Backend Health: http://localhost:5000/api/health

---

## Option 2: Install Python 3.11 Manually (Without Docker)

If you don't want to install Docker, follow these steps:

### 1. Install Python 3.11
- Download [Python 3.11](https://www.python.org/downloads/release/python-3110/) or newer 3.11.x version
- During installation, **check "Add Python to PATH"**
- Verify installation:
  ```powershell
  python --version
  ```

### 2. Create Backend Virtual Environment
```powershell
cd "d:\SIH 1.0\LUIT-CleanWater@1\backend"
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### 3. Set Backend Environment
Create/update `backend\.env`:
```
FLASK_ENV=development
FLASK_DEBUG=True
PORT=5000
FIREBASE_DEV_MODE=true
FIREBASE_DATABASE_URL=your_firebase_database_url
FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
FIREBASE_KEY_PATH=serviceAccountKey.json
SECRET_KEY=your_secret_key_here
```

### 4. Start Backend
```powershell
cd "d:\SIH 1.0\LUIT-CleanWater@1\backend"
python main.py
```
✅ Backend runs on http://localhost:5000/api

### 5. Start Frontend (New Terminal)
```powershell
cd "d:\SIH 1.0\LUIT-CleanWater@1\frontend"
npm run dev
```
✅ Frontend runs on http://localhost:3000 (or http://localhost:5173)

---

## Option 3: Run with Conda (If You Have It)

```bash
conda create -n luit-clean-water python=3.11
conda activate luit-clean-water
cd backend
pip install -r requirements.txt
python main.py
```

---

## Testing the Deployment

Once services are running:

### Test Backend Health
```powershell
curl http://localhost:5000/api/health
```

Expected response:
```json
{"status": "healthy", "message": "LUIT Clean Water Backend is running"}
```

### Test Frontend
Open http://localhost:3000 in your browser

---

## Next Steps

### For Firebase Integration (Optional)
If you have Firebase credentials:
1. Get your Firebase service account key JSON
2. Save it as `backend/serviceAccountKey.json`
3. Update `backend/.env` with:
   - `FIREBASE_DEV_MODE=false`
   - `FIREBASE_PROJECT_ID=your_project_id`
   - `FIREBASE_DATABASE_URL=your_database_url`
   - `FIREBASE_STORAGE_BUCKET=your_bucket`

### Troubleshooting

**Port 5000 already in use:**
```powershell
# Change in backend/.env:
PORT=5001
# Then restart Flask
```

**Port 3000 already in use:**
```powershell
# Vite will auto-try 3001, 3002, etc. or change in vite.config.js
```

**Module not found errors in backend:**
```powershell
cd backend
pip install -r requirements.txt
```

**Frontend build issues:**
```powershell
cd frontend
npm install
npm run dev
```

---

## Files Created for Docker (Use Later)

- `Dockerfile.backend` - Backend container image
- `Dockerfile.frontend` - Frontend container image
- `docker-compose.yml` - Orchestration file
- `DOCKER_SETUP.md` - Detailed Docker guide
- `.dockerignore` - Optimization file

Once Docker is installed, simply run:
```powershell
docker-compose up --build
```
