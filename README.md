# LUIT Clean Water

**Current Status:** V1.0 - Hackathon Submission  
**Live Demo:** [https://luit-clean-water-plum.vercel.app/](https://luit-clean-water-plum.vercel.app/)

A comprehensive water quality monitoring and management system designed for tracking contaminated water bodies and coordinating efforts between Public Health Centers (PHCs) and Water Treatment Labs.

## 🚀 Features

### Public Portal
- **Real-time Map**: Visualize contamination hotspots and clean water sources.
- **Reporting System**: Submit water quality issues with GPS location and photos.
- **Area Status**: Instant lookup of water quality safety in your locality.
- **Dashboard**: View community statistics and recent reports.

### PHC Dashboard (Public Health Center)
- **Report Management**: Review and validate public submissions.
- **Lab Coordination**: Forward verified reports to testing labs.
- **Verification**: Mark areas as safe after treatment confirmation.

### Lab Dashboard
- **Assignment Tracking**: Manage testing requests from PHCs.
- **Result Upload**: Submit water quality reports and PDF findings.
- **Solution Logging**: Recommend treatment plans for contaminated sources.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, TailwindCSS, Lucide Icons
- **Backend**: Python 3.11/3.14, Flask, Werkzeug
- **Database & Storage**: Firebase (Firestore, Storage, Auth)
- **Deployment**: Vercel (Frontend), Railway/Docker (Backend)

## 📦 Getting Started

### Prerequisites
- **Python 3.11+**
- **Node.js 16+** & **npm**

### Quick Start (Local Development)

1.  **Clone the repository**
    ```bash
    git clone https://github.com/HyperPenetrator/LUIT-Clean-Water-UI-Idea-3-
    cd LUIT-Clean-Water-UI-Idea-3-
    ```

2.  **Backend Setup**
    ```bash
    cd backend
    python -m venv venv
    
    # Windows
    .\venv\Scripts\Activate
    # macOS/Linux
    source venv/bin/activate
    
    pip install -r requirements.txt
    python main.py
    ```
    *Server runs on: `http://localhost:5000`*

3.  **Frontend Setup** (New Terminal)
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    *App runs on: `http://localhost:3000`*

### Docker Support

Alternatively, run the entire stack with Docker Compose:

```bash
docker-compose up --build
```

## ⚙️ Configuration

Create a `.env` file in the `backend/` directory for local development (optional, defaults provided for dev mode):

```env
FLASK_ENV=development
FIREBASE_DATABASE_URL=your_db_url
FIREBASE_STORAGE_BUCKET=your_storage_bucket
FIREBASE_KEY_PATH=serviceAccountKey.json
```

For advanced SMS integration settings, see [docs/SMS_INTEGRATION.md](docs/SMS_INTEGRATION.md).

## 📄 API Documentation

Key endpoints available at `http://localhost:5000/api`:

- **Auth**: `/auth/login`, `/auth/register`
- **Reports**: `/water-quality/reports`, `/reporting/submit-report`
- **PHC**: `/phc/active-reports`, `/phc/send-to-lab`
- **Lab**: `/lab/assignments`, `/lab/upload-test-result`

## 🤝 Contribution

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
