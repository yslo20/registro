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

### Configurar Google Sheets

El backend ahora envía cada registro a una hoja de cálculo. Define estas variables de entorno antes de iniciar el servidor:

- `GOOGLE_SERVICE_ACCOUNT_EMAIL`: correo del servicio con acceso de edición a la hoja.
- `GOOGLE_PRIVATE_KEY`: clave privada del servicio (usa `\n` para saltos de línea si la defines en una sola línea).
- `GOOGLE_SPREADSHEET_ID`: ID de la hoja de cálculo de destino.

Las columnas se guardan en el orden: nombre, correo, ¿es corredora?, empresa (si aplica), consentimiento, timestamp ISO.

Publicar en GitHub Pages

- `index.html` ya está en la raíz del repo; para usar GitHub Pages desde la rama `main`, sube los cambios y en GitHub configura Pages para servir desde la rama `main` y la carpeta `/`.
- Alternativamente, puedes usar una acción de GitHub Actions para desplegar automáticamente.

Notas de privacidad

- Se añadió un checkbox de consentimiento; revisa que el texto cumple la normativa aplicable antes de recolectar datos en producción.