/** @OnlyCurrentDoc */
// Zählt gespeicherte Videos und sammelt Ideen in dieser Tabelle.
function blatt(name, kopf) {
  const t = SpreadsheetApp.getActiveSpreadsheet();
  let b = t.getSheetByName(name);
  if (!b) { b = t.insertSheet(name); b.appendRow(kopf); }
  return b;
}
function zaehler() { return blatt('Zähler', ['Erstellte Videos']).getRange('A2'); }
function antwort(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
// Text säubern: kürzen und nie als Formel speichern
function text(v, max) {
  const s = String(v || '').trim().slice(0, max);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}
function doGet() { return antwort({ videos: Number(zaehler().getValue()) || 0 }); }
function doPost(e) {
  const p = (e && e.parameter) || {};
  const sperre = LockService.getScriptLock();
  if (!sperre.tryLock(10000)) return antwort({ ok: false });
  try {
    if (p.art === 'video') {
      const z = zaehler(), n = (Number(z.getValue()) || 0) + 1;
      z.setValue(n);
      return antwort({ ok: true, videos: n });
    }
    if (p.art === 'idee') {
      const idee = text(p.idee, 500);
      if (!idee || p.webseite) return antwort({ ok: false });
      // Schutz vor Spam: höchstens 100 Ideen in 6 Stunden
      const c = CacheService.getScriptCache(), n = Number(c.get('ideen')) || 0;
      if (n >= 100) return antwort({ ok: false });
      c.put('ideen', String(n + 1), 21600);
      blatt('Ideen', ['Datum', 'Idee', 'Instaname']).appendRow([new Date(), idee, text(p.insta, 31)]);
      return antwort({ ok: true });
    }
    return antwort({ ok: false });
  } finally { SpreadsheetApp.flush(); sperre.releaseLock(); }
}
