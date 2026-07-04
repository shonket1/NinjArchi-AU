@echo off
echo ==============================================
echo      NinjArchi Full-Stack Orchestrator
echo ==============================================
echo.
echo Installing any missing dependencies...
call npm run install:all

echo.
echo Starting Backend API and Frontend UI...
echo (You can close this window at any time to shut everything down)
echo.
call npm start
