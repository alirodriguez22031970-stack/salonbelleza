# 📋 Instrucciones para Subir Proyecto a GitHub

## 🎯 Objetivo
Subir tu proyecto "Valentina Beauty - Sistema de Agendamiento de Citas" al repositorio GitHub: `https://github.com/alirodriguez22031970-stack/salonbelleza`

## 📝 Información del Repositorio
- **Usuario GitHub:** alirodriguez22031970-stack
- **Email:** alirodriguez22031970@gmail.com
- **Repositorio:** https://github.com/alirodriguez22031970-stack/salonbelleza

## 🚀 Pasos a Seguir

### Paso 1: Instalar Git (si no lo tienes)
1. Ve a: https://git-scm.com/download/win
2. Descarga la versión para Windows
3. Ejecuta el instalador con opciones por defecto
4. Reinicia PowerShell después de la instalación

### Paso 2: Verificar instalación de Git
```bash
git --version
```
Deberías ver algo como: `git version 2.x.x.windows.x`

### Paso 3: Ejecutar el script automático
1. Abre PowerShell en la carpeta de tu proyecto
2. Ejecuta el archivo `setup-github.bat` haciendo doble clic
3. O ejecuta manualmente los comandos del script

### Paso 4: Autenticación (si es necesario)
Si GitHub te pide autenticación:
1. Usa tu nombre de usuario: `alirodriguez22031970-stack`
2. Para la contraseña, usa un **Personal Access Token**
3. Si no tienes token, ve a GitHub → Settings → Developer settings → Personal access tokens → Generate new token

## 🔧 Comandos Manuales (Alternativa)

Si prefieres ejecutar los comandos manualmente:

```bash
# Configurar Git
git config --global user.name "alirodriguez22031970-stack"
git config --global user.email "alirodriguez22031970@gmail.com"

# Inicializar repositorio
git init

# Agregar archivos
git add .

# Commit inicial
git commit -m "Initial commit: Valentina Beauty - Sistema de Agendamiento de Citas"

# Configurar repositorio remoto
git remote add origin https://github.com/alirodriguez22031970-stack/salonbelleza.git

# Cambiar a rama main
git branch -M main

# Subir al repositorio
git push -u origin main
```

## ✅ Verificación

Después de completar los pasos:
1. Ve a: https://github.com/alirodriguez22031970-stack/salonbelleza
2. Deberías ver todos tus archivos subidos
3. El README.md se mostrará en la página principal

## 🆘 Solución de Problemas

### Error: "git is not recognized"
- Git no está instalado o no está en el PATH
- Reinstala Git y reinicia PowerShell

### Error: "Authentication failed"
- Usa un Personal Access Token en lugar de tu contraseña
- Genera un token en GitHub Settings

### Error: "Repository not found"
- Verifica que el repositorio existe en GitHub
- Asegúrate de tener permisos de escritura

## 📞 Soporte

Si tienes problemas:
1. Verifica que Git esté instalado correctamente
2. Asegúrate de estar en la carpeta correcta del proyecto
3. Revisa que el repositorio exista en GitHub
4. Verifica tu autenticación con GitHub
