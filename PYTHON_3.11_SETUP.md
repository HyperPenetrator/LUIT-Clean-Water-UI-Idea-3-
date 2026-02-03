# Python 3.11 Installation & Local Deployment Quick Guide

## Step 1: Install Python 3.11

### Windows:
1. Go to https://www.python.org/downloads/release/python-3110/
2. Download **Windows installer (64-bit)** or **Windows installer (32-bit)** based on your system
3. Run the installer
4. **IMPORTANT**: Check the box "Add Python to PATH" before clicking Install
5. Click "Install Now"
6. Wait for installation to complete
7. Verify installation by opening PowerShell and running:
   ```powershell
   python --version
   ```
   Should show: `Python 3.11.x`

---

## Step 2: Backend Setup (Terminal 1)

```powershell
# Navigate to backend
cd "d:\SIH 1.0\LUIT-CleanWater@1\backend"

# Create fresh virtual environment with Python 3.11
python -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Start backend server
python main.py
```

**Expected Output:**
```
WARNING: Running on http://127.0.0.1:5000
```

✅ Backend is now running on http://localhost:5000

Test it:
```powershell
# In a new PowerShell window:
curl http://localhost:5000/api/health
```

---

## Step 3: Frontend Setup (Terminal 2)

Open a **new PowerShell window** (keep backend running):

```powershell
# Navigate to frontend
cd "d:\SIH 1.0\LUIT-CleanWater@1\frontend"

# Start development server
npm run dev
```

**Expected Output:**
```
Local:   http://localhost:3000
```

✅ Frontend is now running on http://localhost:3000

---

## Step 4: Access the Application

Open your browser and go to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

---

## Notes

- Keep both terminals running while developing
- Backend runs on port 5000
- Frontend runs on port 3000 (or next available if 3000 is in use)
- Changes to frontend code auto-refresh
- Backend changes require restart
- Firebase is in dev mode (no real credentials needed)

---

## Troubleshooting

### Python not found
- Verify Python 3.11 is installed: `python --version`
- If not found, restart PowerShell or add Python to PATH manually
- Install Python 3.11 from https://www.python.org/downloads/

### Port already in use (Port 5000)
- Edit `backend\.env` and change `PORT=5001`
- Restart backend

### Port already in use (Port 3000)
- Vite will automatically try 3001, 3002, etc.
- Or manually configure in `frontend/vite.config.js`

### Module not found in backend
```powershell
cd backend
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

### npm commands not found
- Verify Node.js is installed: `node --version`
- Download from https://nodejs.org/ if needed
- Restart PowerShell after installation

---

## Once Running

Your local development environment is ready! You can now:
- Edit React components in `frontend/src/`
- Edit Flask routes in `backend/routes/`
- See changes reflected in real-time (frontend) or after restart (backend)
