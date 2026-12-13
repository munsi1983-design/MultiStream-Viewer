@echo off
setlocal
cd /d "%~dp0"
title MultiStream Viewer - Installer erstellen
echo ==========================================
echo   MultiStream Viewer - Windows Installer
echo ==========================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo FEHLER: Node.js wurde nicht gefunden.
  echo Bitte Node.js LTS von https://nodejs.org installieren.
  pause
  exit /b 1
)
echo [1/3] Abhaengigkeiten installieren...
call npm install
if errorlevel 1 (
  echo FEHLER bei npm install.
  pause
  exit /b 1
)
echo.
echo [2/3] Windows-Installer bauen...
call npm run dist
if errorlevel 1 (
  echo FEHLER beim Erstellen oder Veroeffentlichen.
  pause
  exit /b 1
)
echo.
echo [3/3] Fertig!
echo Installer und Update-Metadaten liegen im Ordner dist.
explorer "%CD%\dist"
pause
