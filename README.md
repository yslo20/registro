# Registro — instrucciones

Archivos añadidos:

- `index.html` — formulario con validación y consentimiento.
- `server.js` — backend Express simple que recibe POST `/register` y guarda en `registrations.json`.
- `registrations.json` — almacenamiento local de registros (JSON).
- `package.json` — dependencias y script `start`.

Para probar localmente:

1. Instala dependencias:

```bash
cd /workspaces/registro
npm install
```

2. Inicia el servidor:

```bash
npm start
# o: node server.js
```

3. Abre en el navegador:

```
http://localhost:3000/index.html
```

El formulario intentará enviar al endpoint `/register`. Los registros se escribirán en `registrations.json`.

Publicar en GitHub Pages

- `index.html` ya está en la raíz del repo; para usar GitHub Pages desde la rama `main`, sube los cambios y en GitHub configura Pages para servir desde la rama `main` y la carpeta `/`.
- Alternativamente, puedes usar una acción de GitHub Actions para desplegar automáticamente.

Notas de privacidad

- Se añadió un checkbox de consentimiento; revisa que el texto cumple la normativa aplicable antes de recolectar datos en producción.
# registro