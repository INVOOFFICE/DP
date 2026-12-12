@echo off
setlocal
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERREUR] Node.js/npm est introuvable. Installez Node.js LTS puis relancez.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Installation des dependances...
  call npm install
  if errorlevel 1 (
    echo [ERREUR] L'installation des dependances a echoue.
    pause
    exit /b 1
  )
)

echo.
echo Demarrage du site DP Services (interface de consultation)...
echo URL: http://localhost:4321/
echo Fermez cette fenetre pour arreter le serveur.
echo.
start "" powershell -NoProfile -Command "Start-Sleep 5; Start-Process 'http://localhost:4321/'"
call npm run dev
pause
