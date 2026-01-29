# Guía de Despliegue (Actualizada 2026)

Efectivamente, **GitHub + Vercel** sigue siendo el "Estándar de Oro" para aplicaciones React/Vite en 2026 debido a su simplicidad, velocidad y capa gratuita generosa.

Aquí tienes los pasos exactos para subir tu simulador:

## Paso 1: Preparar Repositorio Local
(Si no tienes git inicializado)
1. Abre una nueva terminal en VS Code o tu consola.
2. Ejecuta los siguientes comandos en la carpeta de tu proyecto:
   ```bash
   git init
   git add .
   git commit -m "Versión final simulador examen"
   ```

## Paso 2: Subir a GitHub
1. Ve a [GitHub.com](https://github.com) y crea un **Nuevo Repositorio** (New Repository).
   - Ponle un nombre, ej: `simulador-examen-2026`.
   - Déjalo en **Público** (o Privado, Vercel soporta ambos).
   - **No** marques "Initialize with README".
2. Copia los comandos que te da GitHub bajo el título "...or push an existing repository from the command line". Serán algo así:
   ```bash
   git remote add origin https://github.com/TU_USUARIO/simulador-examen-2026.git
   git branch -M main
   git push -u origin main
   ```
3. Ejecútalos en tu terminal.

## Paso 3: Desplegar en Vercel
1. Ve a [Vercel.com](https://vercel.com) e inicia sesión con GitHub.
2. Haz clic en **"Add New..."** -> **"Project"**.
3. Verás tu repositorio `simulador-examen-2026` en la lista "Import Git Repository". Dale a **Import**.
4. **Configuración de Build** (Vercel suele detectarlo solo, pero verifica):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build` (o `vite build`)
   - **Output Directory**: `dist`
5. Dale a **Deploy**.

## Paso 4: ¡Listo!
- Vercel te dará un dominio tipo `https://simulador-examen-2026.vercel.app`.
- Puedes compartir ese link y abrirlo desde tu móvil, tablet o PC.
- Si haces cambios en el código, solo haz `git push` y Vercel actualizará la web automáticamente.

---

### Alternativa: Netlify Drop (Sin GitHub)
Si no quieres usar git, puedes usar "Drag & Drop":
1. Ejecuta `npm run build` en tu terminal.
2. Se creará una carpeta `dist`.
3. Ve a [app.netlify.com/drop](https://app.netlify.com/drop).
4. Arrastra la carpeta `dist` ahí.
5. ¡Online en segundos! (Pero es más difícil de actualizar después).
