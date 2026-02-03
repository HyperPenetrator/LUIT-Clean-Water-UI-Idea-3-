# LUIT Clean Water - Hackathon Project

## Quick Start - Local Development

### ⚠️ IMPORTANT: Python Version
This project requires **Python 3.11** (not 3.8, not 3.14). Python 3.14 has breaking changes with Flask/Werkzeug.

### Fast Setup (Windows PowerShell)

**See detailed guide:** [PYTHON_3.11_SETUP.md](PYTHON_3.11_SETUP.md)

#### 1. Download & Install Python 3.11
Visit https://www.python.org/downloads/release/python-3110/ and install with ✅ **"Add Python to PATH"**

#### 2. Backend Setup (PowerShell Terminal 1)
```powershell
cd "d:\SIH 1.0\LUIT-CleanWater@1\backend"
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python main.py
```
✅ Backend runs on http://localhost:5000

#### 3. Frontend Setup (PowerShell Terminal 2)
```powershell
cd "d:\SIH 1.0\LUIT-CleanWater@1\frontend"
npm run dev
```
✅ Frontend runs on http://localhost:3000

### Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

### Development Mode (No Firebase Needed)

The backend runs in **development mode** with Firebase disabled by default:
- ✅ No serviceAccountKey.json required
- ✅ Database calls return mock data
- ✅ File uploads work locally
- ✅ All endpoints respond normally

Set `FIREBASE_DEV_MODE=false` in `backend/.env` to enable real Firebase.

## Troubleshooting

**Issue: "python: command not found"**
- Ensure Python 3.11 is installed with PATH enabled
- Verify: `python --version` should show `3.11.x`

**Issue: "npm: command not found"**
- Install Node.js 16+ from https://nodejs.org

**Issue: Port 5000/3000 already in use**
- Change port in `.env` or close conflicting apps
- Check: `netstat -ano | findstr :5000` (PowerShell)

**See full guide:** [PYTHON_3.11_SETUP.md](PYTHON_3.11_SETUP.md)

## Alternative Deployment Options

For other deployment methods, see [DEPLOYMENT_OPTIONS.md](DEPLOYMENT_OPTIONS.md):
- **Docker Compose** (requires Docker installed)
- **Python with Conda** (anaconda/miniconda)
- **Production Deployment** (Railway/Vercel)

1. **Landing Page** - Real-time water quality status with area contamination popup
2. **Reporting System** - Submit contamination reports with GPS and severity levels
3. **PHC Dashboard** - Manage active reports and send to labs
4. **Lab Dashboard** - Test samples and upload solutions
5. **Hotspot Map** - Visualize contaminated areas
6. **Solution History** - Access past solutions by area or district

## Environment Variables

### Backend (.env)
```
FLASK_ENV=development
FIREBASE_DATABASE_URL=xxx
FIREBASE_STORAGE_BUCKET=xxx
FIREBASE_KEY_PATH=serviceAccountKey.json
```

### Frontend (.env)
```
VITE_FIREBASE_API_KEY=xxx
VITE_FIREBASE_PROJECT_ID=xxx
VITE_FIREBASE_DATABASE_URL=xxx
```

## Deploy to Railway/Vercel

This project is pre-configured for Railway (backend) and Vercel (frontend) deployment.

Update environment variables in your deployment platform with Firebase credentials.

## Support

For issues or questions, refer to the main README.md file.
