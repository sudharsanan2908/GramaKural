@echo off
title Grama Kural - OfficialPortal (Port 5176)
cd /d "%~dp0"

echo ==================================================
echo   Starting OfficialPortal on http://localhost:5176
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

set "VITE_STANDALONE_PAGE=OfficialPortal"
echo Launching Vite dev server and opening browser...
call npx vite --host localhost --port 5176 --open
pause
