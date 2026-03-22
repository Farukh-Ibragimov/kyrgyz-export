@echo off
echo Starting build process...
cd /d "c:\Users\Isa\Desktop\kyrgyz-export_frontend"
echo Running TypeScript compilation...
npx tsc --noEmit
if %errorlevel% neq 0 (
    echo TypeScript compilation failed!
    pause
    exit /b 1
)
echo TypeScript compilation successful!
echo Building with Vite...
npx vite build
if %errorlevel% neq 0 (
    echo Vite build failed!
    pause
    exit /b 1
)
echo Build completed successfully!
echo Build files are in the dist folder.
pause
