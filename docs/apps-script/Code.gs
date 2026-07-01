/**
 * Web App de Google Apps Script para el formulario de contacto de Velas Montenegro.
 * Recibe los leads del sitio, los guarda en la hoja "Leads" de esta planilla
 * y envía un correo de notificación por cada uno.
 *
 * Instrucciones de despliegue: ver docs/apps-script/README.md
 */

const NOTIFY_EMAIL = 'CAMBIAR_ESTE_CORREO@ejemplo.com';
const SHEET_NAME = 'Leads';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();

    sheet.appendRow([
      new Date(),
      data.nombre || '',
      data.telefono || '',
      data.interes || '',
      data.producto || '',
      data.mensaje || '',
    ]);

    sendNotificationEmail(data);

    return jsonResponse({ result: 'success' });
  } catch (err) {
    return jsonResponse({ result: 'error', message: err.message });
  }
}

function getOrCreateSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Fecha', 'Nombre', 'Teléfono', 'Tipo de interés', 'Producto de interés', 'Mensaje']);
  }
  return sheet;
}

function sendNotificationEmail(data) {
  const subject = 'Nuevo lead — Velas Montenegro';
  const body = [
    'Nombre: ' + (data.nombre || ''),
    'Teléfono: ' + (data.telefono || ''),
    'Tipo de interés: ' + (data.interes || ''),
    'Producto de interés: ' + (data.producto || ''),
    'Mensaje: ' + (data.mensaje || ''),
  ].join('\n');

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
