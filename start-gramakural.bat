@echo off
title Grama Kural - Localhost Server
cd /d "%~dp0"

echo ==================================================
echo   Starting Grama Kural on http://localhost:5173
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

echo Launching Vite dev server and opening browser...
call npx vite --host localhost --port 5173 --open
pause
