/**
 * Recibe las respuestas de rsvp.html y agrega una fila por respuesta en la
 * pestaña "Hoja 1" de la hoja de cálculo a la que está vinculado este script.
 * Instrucciones de instalación: README.md (en esta misma carpeta).
 */

var SHEET_NAME = "Hoja 1";
var HEADERS = ["Fecha", "Nombre completo", "Asistencia", "Restricción alimentaria"];
var MAX_NAME_LENGTH = 120;
var LOCK_TIMEOUT_MS = 15000;

// Tienen que coincidir exactamente con los "value" de las opciones en rsvp.html.
var ATTENDANCE_VALUES = ["Sí", "No"];
var DIETARY_VALUES = [
    "Ninguna",
    "Vegetariano",
    "Vegano",
    "Celíaco / sin gluten",
    "Sin lactosa",
    "Otra"
];

function doPost(e) {
    try {
        var params = (e && e.parameter) || {};
        var name = String(params.nombre || "").replace(/\s+/g, " ").trim();
        var attendance = String(params.asistencia || "");
        var dietary = String(params.restriccion || "");

        if (!name) return fail("Falta completar el nombre.");
        if (name.length > MAX_NAME_LENGTH) return fail("El nombre es demasiado largo.");
        if (ATTENDANCE_VALUES.indexOf(attendance) === -1) return fail("La opción de asistencia no es válida.");
        if (DIETARY_VALUES.indexOf(dietary) === -1) return fail("La restricción alimentaria no es válida.");

        saveResponse([new Date(), escapeFormula(name), attendance, dietary]);
        return jsonResponse({ ok: true });
    } catch (error) {
        console.error(error);
        return fail("No se pudo guardar la respuesta. Se puede volver a intentar en unos minutos.");
    }
}

function saveResponse(row) {
    // El bloqueo evita que dos respuestas simultáneas se pisen o creen dos veces la pestaña.
    var lock = LockService.getScriptLock();
    lock.waitLock(LOCK_TIMEOUT_MS);
    try {
        getResponseSheet().appendRow(row);
        SpreadsheetApp.flush();
    } finally {
        lock.releaseLock();
    }
}

function getResponseSheet() {
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
        sheet.appendRow(HEADERS);
        sheet.setFrozenRows(1);
    }
    return sheet;
}

// El apóstrofo inicial hace que Sheets trate el valor como texto y no como fórmula.
function escapeFormula(value) {
    return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function fail(message) {
    return jsonResponse({ ok: false, error: message });
}

function jsonResponse(data) {
    return ContentService
        .createTextOutput(JSON.stringify(data))
        .setMimeType(ContentService.MimeType.JSON);
}
