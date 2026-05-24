@echo off
REM Script for Windows to easily push to GitHub
REM Usage: push-to-github.bat YOUR_USERNAME

IF "%1"=="" (
    echo.
    echo Usage: push-to-github.bat YOUR_GITHUB_USERNAME
    echo.
    echo Example:
    echo   push-to-github.bat jean-dupont
    echo.
    exit /b 1
)

SET USERNAME=%1
SET REPO=beltexco
SET REMOTE_URL=https://github.com/%USERNAME%/%REPO%.git

echo.
echo ========================================
echo PUSHING TO GITHUB
echo ========================================
echo.
echo Repository: %REMOTE_URL%
echo.

REM Add remote
echo Adding remote...
git remote add origin %REMOTE_URL%

REM Rename branch to main
echo Renaming branch to 'main'...
git branch -M main

REM Push to GitHub
echo Pushing to GitHub...
git push -u origin main

echo.
echo ========================================
echo SUCCESS! 
echo ========================================
echo.
echo Your repository is now on GitHub:
echo   %REMOTE_URL%
echo.
echo Next steps:
echo   1. Go to the repository on GitHub
echo   2. Verify all files are there
echo   3. Ready for Vercel deployment!
echo.
pause
