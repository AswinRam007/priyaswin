/**
 * PriyasWin invite — RSVP, wishes and blessings backend.
 *
 * Paste this whole file into the Apps Script editor of the RSVP Google Sheet
 * (Extensions → Apps Script), then Deploy → New deployment → Web app:
 *   Execute as: Me      Who has access: Anyone
 * Copy the web app URL into js/config.js → backendUrl.
 *
 * To hide a wish from the site, type anything in its "Hide wish" cell, or delete the row.
 */

var RSVP_SHEET = 'RSVPs';
var META_SHEET = 'Blessings';
var HEADERS = ['Timestamp', 'Name', 'Attending', 'Guests', 'Wish', 'Hide wish'];
var ATTENDING = {
  all: 'All functions',
  gobi: 'Gobichettipalayam only',
  trichy: 'Trichy reception only',
  afar: 'Blessings from afar'
};
var CACHE_KEY = 'summary-v1';

/** Run once from the editor (Run ▶ setup) to create the tabs. Also runs automatically. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var rsvp = ss.getSheetByName(RSVP_SHEET);
  if (!rsvp) {
    rsvp = ss.insertSheet(RSVP_SHEET);
    rsvp.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#FCE8EF');
    rsvp.setFrozenRows(1);
    rsvp.setColumnWidth(2, 200);
    rsvp.setColumnWidth(3, 190);
    rsvp.setColumnWidth(5, 380);
  }
  var meta = ss.getSheetByName(META_SHEET);
  if (!meta) {
    meta = ss.insertSheet(META_SHEET);
    meta.getRange('A1:B1').setValues([['Blessings showered', 0]]);
    meta.getRange('A1').setFontWeight('bold');
  }
  var blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(blank);
  return { rsvp: rsvp, meta: meta };
}

function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) || 'summary';
  if (action !== 'summary') return json_({ ok: false, error: 'unknown action' });
  var cache = CacheService.getScriptCache();
  var hit = cache.get(CACHE_KEY);
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  var body = JSON.stringify(summary_());
  cache.put(CACHE_KEY, body, 20);
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var data;
  try { data = JSON.parse((e && e.postData && e.postData.contents) || '{}'); }
  catch (err) { return json_({ ok: false, error: 'bad request' }); }

  var lock = LockService.getScriptLock();
  try { lock.waitLock(10000); } catch (err) { return json_({ ok: false, error: 'busy' }); }
  try {
    var sheets = setup();
    if (data.type === 'bless') {
      var cell = sheets.meta.getRange('B1');
      var n = (Number(cell.getValue()) || 0) + 1;
      cell.setValue(n);
      CacheService.getScriptCache().remove(CACHE_KEY);
      return json_({ ok: true, blessings: n });
    }
    if (data.type === 'rsvp') {
      if (data.website) return json_({ ok: true }); // bot trap
      var name = clean_(data.name, 80);
      var attending = ATTENDING[data.attending] ? data.attending : '';
      var guests = attending === 'afar' ? '' : clean_(data.guests, 3);
      var wish = clean_(data.wish, 500);
      if (name.length < 2 || !attending) return json_({ ok: false, error: 'missing fields' });
      sheets.rsvp.appendRow([new Date(), name, ATTENDING[attending], guests, wish, '']);
      CacheService.getScriptCache().remove(CACHE_KEY);
      return json_({ ok: true });
    }
    return json_({ ok: false, error: 'unknown type' });
  } finally {
    lock.releaseLock();
  }
}

function summary_() {
  var sheets = setup();
  var blessings = Number(sheets.meta.getRange('B1').getValue()) || 0;
  var last = sheets.rsvp.getLastRow();
  var wishes = [];
  if (last > 1) {
    var rows = sheets.rsvp.getRange(2, 1, last - 1, HEADERS.length).getValues();
    var codeFor = {};
    Object.keys(ATTENDING).forEach(function (k) { codeFor[ATTENDING[k]] = k; });
    for (var i = rows.length - 1; i >= 0 && wishes.length < 200; i--) {
      var r = rows[i];
      var wish = String(r[4] || '').trim();
      var hidden = String(r[5] || '').trim();
      if (!wish || hidden) continue;
      wishes.push({ name: unclean_(r[1]), attending: codeFor[r[2]] || '', wish: unclean_(wish) });
    }
  }
  return { ok: true, blessings: blessings, wishes: wishes };
}

/** Trim, cap length, and stop text from being read as a spreadsheet formula. */
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function unclean_(v) { return String(v == null ? '' : v).replace(/^'/, ''); }

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
