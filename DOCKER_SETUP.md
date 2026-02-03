# Docker Deployment Guide

## Prerequisites
- Docker and Docker Compose installed on your system
  - Windows: Download [Docker Desktop](https://www.docker.com/products/docker-desktop)
  - Mac/Linux: Install via package manager or [Docker docs](https://docs.docker.com/engine/install/)

## Quick Start

### 1. Build and Start All Services
```bash
docker-compose up --build
```

This will:
- Build backend image with Python 3.11
- Build frontend image with Node.js 18
- Start both services and connect them via a shared network
- Automatically wait for backend to be healthy before starting frontend

### 2. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Backend Health Check**: http://localhost:5000/api/health

### 3. View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### 4. Stop Services
```bash
docker-compose down
```

### 5. Rebuild After Code Changes
```bash
docker-compose up --build
```

## Environment Variables

### Backend (.env)
The backend container automatically sets:
- `FLASK_ENV=development`
- `FLASK_DEBUG=True`
- `FIREBASE_DEV_MODE=true` (runs without real Firebase)
- `PORT=5000`

For real Firebase credentials, modify `docker-compose.yml` to add your credentials to the backend service environment section.

### Frontend (.env)
The frontend automatically connects to the backend via:
- `VITE_API_URL=http://localhost:5000/api`

## Useful Commands

### Remove volumes and rebuild from scratch
```bash
docker-compose down -v
docker-compose up --build
```

### Run backend service only
```bash
docker-compose up backend
```

### Run frontend service only
```bash
docker-compose up frontend
```

### Access backend shell
```bash
docker-compose exec backend bash
```

### View backend logs
```bash
docker-compose logs -f backend
```

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use:
- Edit `docker-compose.yml` and change the ports section
- Example: Change `5000:5000` to `5001:5000`

### Services Not Communicating
- Check the logs: `docker-compose logs`
- Ensure both services are in the same network (they are by default)
- Frontend should use `http://backend:5000` for internal communication (not localhost)

### Rebuild Cache Issues
```bash
docker-compose build --no-cache
docker-compose up
```

### Container Crashes
```bash
docker-compose logs backend
docker-compose logs frontend
```

Check the output for specific error messages and adjust configuration as needed.
