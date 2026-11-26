@echo off
rem Opens Kor'Vesa in its own Microsoft Edge app window (no tabs or toolbars).
rem If Edge can't be started, it falls back to your default browser.
setlocal EnableDelayedExpansion
set "APP=%~dp0KorVesa.html"
set "URL=!APP:\=/!"
set "URL=!URL: =%%20!"
start "" msedge --app="file:///!URL!"
if errorlevel 1 start "" "!APP!"
endlocal
