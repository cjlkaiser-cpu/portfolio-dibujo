# 📤 Cómo Subir tu Portfolio a GitHub

## Paso 1: Crear Repositorio en GitHub

1. Ve a https://github.com y **inicia sesión**
2. Click en el botón **"+"** (arriba derecha) → **"New repository"**
3. Configura:
   - **Repository name**: `portfolio-dibujo` (o el nombre que prefieras)
   - **Description**: "Portfolio de estudios de dibujo académico 2024-2025"
   - **Visibilidad**:
     - ✅ **Public** (si quieres que cualquiera lo vea)
     - ⬜ Private (si solo tú quieres verlo)
   - ⚠️ **NO marques** "Add a README file"
   - ⚠️ **NO marques** "Add .gitignore"
4. Click **"Create repository"**

## Paso 2: Conectar tu Repositorio Local con GitHub

Una vez creado el repositorio, **copia la URL** que te da GitHub (algo como `https://github.com/TU_USUARIO/portfolio-dibujo.git`)

Luego, ejecuta estos comandos en la terminal:

```bash
# Ve a la carpeta del proyecto
cd /Users/carlos/Desktop/portfolio-dibujo

# Conecta con GitHub (reemplaza con TU URL)
git remote add origin https://github.com/TU_USUARIO/portfolio-dibujo.git

# Renombra la rama a main (si no lo está ya)
git branch -M main

# Sube todo a GitHub
git push -u origin main
```

## Paso 3: Activar GitHub Pages (para verlo online)

1. En tu repositorio de GitHub, ve a **Settings** (arriba derecha)
2. En el menú izquierdo, click en **"Pages"**
3. En **"Source"**, selecciona:
   - Branch: **main**
   - Folder: **/ (root)**
4. Click **"Save"**
5. **Espera 1-2 minutos**

✅ Tu portfolio estará disponible en:
```
https://TU_USUARIO.github.io/portfolio-dibujo/
```

## 🎯 Archivos que se Publicarán

- ✅ `index.html` - Página principal (https://TU_USUARIO.github.io/portfolio-dibujo/)
- ✅ `obra-lapiz.html` - Proyecto lápiz (https://TU_USUARIO.github.io/portfolio-dibujo/obra-lapiz.html)
- ✅ `obra-carboncillo.html` - Proyecto carboncillo
- ✅ Todas las fotos en `/Seguimiento dibujo/`

## 🔄 Actualizar el Portfolio en el Futuro

Cuando hagas cambios:

```bash
# Añadir cambios
git add .

# Hacer commit
git commit -m "Descripción de tus cambios"

# Subir a GitHub
git push
```

**GitHub Pages se actualizará automáticamente** en 1-2 minutos.

## 📱 Compartir tu Portfolio

Una vez publicado, puedes compartir la URL:
```
https://TU_USUARIO.github.io/portfolio-dibujo/
```

Se verá perfecto en:
- 💻 Ordenadores
- 📱 Móviles
- 📲 Tablets

---

**¿Necesitas ayuda?** Pregúntame lo que necesites.
