@echo off
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
set "APP_URL=file:///%~dp0index.html"
set "APP_URL=%APP_URL:\=/%"

if exist "%EDGE%" (
  start "" "%EDGE%" --app="%APP_URL%" --window-size=430,740
  exit /b 0
)

if exist "%CHROME%" (
  start "" "%CHROME%" --app="%APP_URL%" --window-size=430,740
  exit /b 0
)

start "" "%~dp0index.html"
