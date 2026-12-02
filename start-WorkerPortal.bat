@echo off
title Grama Kural - WorkerPortal (Port 5182)
cd /d "%~dp0"

echo ==================================================
echo   Starting WorkerPortal on http://localhost:5182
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

set "VITE_STANDALONE_PAGE=WorkerPortal"
echo Launching Vite dev server and opening browser...
call npx vite --host localhost --port 5182 --open
pause
