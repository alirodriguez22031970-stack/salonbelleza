@echo off
echo ========================================
echo Configurando proyecto para GitHub
echo ========================================
echo.

echo Configurando Git...
git config --global user.name "alirodriguez22031970-stack"
git config --global user.email "alirodriguez22031970@gmail.com"

echo.
echo Inicializando repositorio...
git init

echo.
echo Agregando archivos...
git add .

echo.
echo Haciendo commit inicial...
git commit -m "Initial commit: Valentina Beauty - Sistema de Agendamiento de Citas"

echo.
echo Configurando repositorio remoto...
git remote add origin https://github.com/alirodriguez22031970-stack/salonbelleza.git

echo.
echo Cambiando a rama main...
git branch -M main

echo.
echo Subiendo al repositorio...
git push -u origin main

echo.
echo ========================================
echo ¡Proyecto subido exitosamente!
echo ========================================
echo.
echo Tu proyecto está disponible en:
echo https://github.com/alirodriguez22031970-stack/salonbelleza
echo.
pause
