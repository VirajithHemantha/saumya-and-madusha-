const SPREADSHEET_ID = '1aA73larJZIrjRgLK_KPXRkTT-WMWQlt0AOMlrzExq3E';

// Each key is a sheet tab. Tabs and headers are created automatically.
const SHEETS = {
  RSVP: {
    headers: ['Timestamp', 'Name', 'Attendance', 'Guests'],
    fields: ['name', 'attendance', 'guests'],
    required: ['name', 'attendance'],
  },
  WISH: {
    headers: ['Timestamp', 'Name', 'Message'],
    fields: ['name', 'message'],
    required: ['name', 'message'],
  },
};

// Run this once from the editor to authorize the script and create both tabs.
function setup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (key) {
    getOrCreateSheet_(ss, key);
  });
}

function doGet() {
  return jsonResponse_({ ok: true, message: 'Wedding form endpoint is running.' });
}

// Receives RSVP and wish submissions from the invitation.
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = (e && e.parameter) || {};
    const key = String(data.sheet || '').toUpperCase();
    if (!Object.prototype.hasOwnProperty.call(SHEETS, key)) {
      return jsonResponse_({ ok: false, error: 'Invalid sheet. Use RSVP or WISH.' });
    }

    const config = SHEETS[key];
    const missing = config.required.filter(function (field) {
      return !String(data[field] || '').trim();
    });
    if (missing.length > 0) {
      return jsonResponse_({ ok: false, error: 'Missing: ' + missing.join(', ') });
    }

    // One write at a time, so two guests can't create the same tab twice.
    lock.waitLock(20000);
    const sheet = getOrCreateSheet_(SpreadsheetApp.openById(SPREADSHEET_ID), key);
    const values = config.fields.map(function (field) {
      return safeText_(data[field]);
    });
    sheet.appendRow([new Date()].concat(values));
    SpreadsheetApp.flush();

    return jsonResponse_({ ok: true });
  } catch (error) {
    return jsonResponse_({ ok: false, error: String((error && error.message) || error) });
  } finally {
    lock.releaseLock();
  }
}

function getOrCreateSheet_(ss, key) {
  const headers = SHEETS[key].headers;
  const sheet = ss.getSheetByName(key) || ss.insertSheet(key);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange('A2:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
  }
  return sheet;
}

// Limits length and stops text such as "=IMPORTXML(...)" running as a formula.
function safeText_(value) {
  const text = String(value || '').trim().slice(0, 2000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
