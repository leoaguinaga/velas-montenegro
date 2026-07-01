# Formulario de contacto → Google Sheets + correo (Apps Script)

El `ContactForm` del footer envía cada lead a un Web App de Google Apps Script, que:
1. Guarda una fila en la hoja **Leads** de una Google Sheet.
2. Envía un correo de notificación.

Si el envío falla (o el endpoint aún no está configurado), el formulario muestra un aviso y
siempre deja disponible el botón "¿Prefieres WhatsApp? Escríbenos directo" como respaldo — ningún
lead se pierde mientras se termina de configurar esto.

## Pasos para desplegarlo

1. Crea una Google Sheet nueva (o usa una existente) — ahí se guardarán los leads.
2. En la Sheet: **Extensiones → Apps Script**.
3. Borra el contenido de `Code.gs` que abre por defecto y pega el contenido de
   [`Code.gs`](./Code.gs) de esta carpeta.
4. Cambia la constante `NOTIFY_EMAIL` al correo real que debe recibir los leads.
5. **Implementar → Nueva implementación**:
   - Tipo: **Aplicación web**
   - Ejecutar como: **Yo** (tu cuenta)
   - Quién tiene acceso: **Cualquier usuario**
6. Autoriza los permisos que pida Google (acceso a la Sheet y a enviar correo con `MailApp`).
7. Copia la URL de la implementación (termina en `/exec`).
8. Pégala en [`src/lib/site-config.ts`](../../src/lib/site-config.ts), en `leadsEndpoint`.

## Notas

- Cada vez que edites `Code.gs` en el editor de Apps Script, tienes que crear una **nueva
  versión** de la implementación (Implementar → Gestionar implementaciones → editar → Nueva
  versión) para que los cambios se reflejen en la URL ya publicada.
- La columna "Fecha" se guarda con la hora del servidor de Apps Script.
- Si en algún momento aparece un error de CORS en el navegador, es porque `leadsEndpoint`
  no es la URL `/exec` de una implementación con acceso "Cualquier usuario".
