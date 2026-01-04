@echo off
setlocal

echo === BACKEND: npm install ===
cd backend
call npm install
if errorlevel 1 goto :error

echo === BACKEND: start server ===
start "BACKEND" cmd /k "node app.js"
cd ..

echo === FRONTEND: npm install ===
cd frontend
call npm install
if errorlevel 1 goto :error

echo === FRONTEND: start dev server ===
start "FRONTEND" cmd /k "npm run dev"
cd ..

echo === DONE ===
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
pause
exit /b 0

:error
echo.
echo ERROR: Something failed.
pause
exit /b 1
