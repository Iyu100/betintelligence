@echo off
title BetIntelligence - Lancement

echo ================================================
echo        BetIntelligence - Demarrage
echo ================================================
echo.

:: Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] Python non trouve. Installez Python 3.10+
    pause & exit /b 1
)

:: Check Node
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERREUR] Node.js non trouve. Installez Node.js 18+
    pause & exit /b 1
)

:: Install backend deps
echo [1/4] Installation des dependances backend...
cd backend
pip install -r requirements.txt -q
if errorlevel 1 ( echo [ERREUR] pip install echoue & pause & exit /b 1 )

:: Start backend in new window
echo [2/4] Demarrage du backend (port 8000)...
start "BetIntelligence Backend" cmd /k "python main.py"
cd ..

:: Install frontend deps
echo [3/4] Installation des dependances frontend...
cd frontend
if not exist node_modules (
    npm install
    if errorlevel 1 ( echo [ERREUR] npm install echoue & pause & exit /b 1 )
)

:: Start frontend
echo [4/4] Demarrage du frontend (port 3000)...
echo.
echo ================================================
echo  Backend  : http://localhost:8000
echo  Frontend : http://localhost:3000
echo  API docs : http://localhost:8000/docs
echo ================================================
echo.
start "" "http://localhost:3000"
npm run dev
