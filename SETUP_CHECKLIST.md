# LUIT Clean Water - Setup Checklist

## Pre-Setup
- [ ] Python 3.11 downloaded from https://www.python.org/downloads/release/python-3110/
- [ ] Python 3.11 installed with "Add Python to PATH" ✅ checked
- [ ] Verify: Open PowerShell and run `python --version` → should show `3.11.x`
- [ ] Node.js 16+ installed (verify: `node --version`)
- [ ] npm installed (verify: `npm --version`)

## Backend Setup
- [ ] Open PowerShell Terminal 1
- [ ] Navigate: `cd "d:\SIH 1.0\LUIT-CleanWater@1\backend"`
- [ ] Create venv: `python -m venv venv`
- [ ] Activate venv: `.\venv\Scripts\Activate.ps1`
- [ ] Install dependencies: `pip install -r requirements.txt`
- [ ] Start backend: `python main.py`
- [ ] Verify running: Check http://localhost:5000/api/health → responds with `{"status": "ok"}`

## Frontend Setup
- [ ] Open PowerShell Terminal 2 (while backend is still running)
- [ ] Navigate: `cd "d:\SIH 1.0\LUIT-CleanWater@1\frontend"`
- [ ] Start frontend: `npm run dev`
- [ ] Verify running: Check http://localhost:3000 → Landing page loads

## Verification
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can access landing page
- [ ] Hot reload works (edit frontend file, see changes auto-apply)
- [ ] Backend logs show requests from frontend

## Features to Test (Optional)
- [ ] Login/Register page loads
- [ ] Water quality data displays
- [ ] Map renders
- [ ] Report submission form works
- [ ] Theme toggle works (top-right corner)

## Common Issues

**Python 3.11 not found:**
- Reinstall Python 3.11 from python.org
- Make sure "Add Python to PATH" is checked
- Restart PowerShell after installation

**Port already in use:**
- Check what's using port 5000: `netstat -ano | findstr :5000`
- Or change port in `backend/.env`

**npm install fails:**
- Delete `node_modules` folder
- Run `npm install` again
- If still fails, ensure Node.js 16+ is installed

**Module not found errors:**
- Ensure venv is activated (should see `(venv)` in PowerShell prompt)
- Run `pip install -r requirements.txt` again

## Documentation

- **Quick Reference:** QUICKSTART.md
- **Detailed Setup:** PYTHON_3.11_SETUP.md
- **Alternative Options:** DEPLOYMENT_OPTIONS.md
- **Docker Setup:** DOCKER_SETUP.md (requires Docker installation)

---

**Status:** Ready to deploy with Python 3.11 ✅
