/**
 * Fidel cards – receives quiz scores and adds them to this Google Sheet.
 * Setup: see README.txt, step 2.
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Results')
           || SpreadsheetApp.getActiveSpreadsheet().insertSheet('Results');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Date & time', 'Student', 'Class', 'Letter family', 'Score', 'Out of', 'Letters missed']);
    sheet.setFrozenRows(1);
  }
  var rows = JSON.parse(e.postData.contents);
  if (!Array.isArray(rows)) rows = [rows];
  rows.forEach(function (r) {
    sheet.appendRow([r.time, String(r.name).slice(0, 60), String(r.cls).slice(0, 60), r.family, r.score, r.total, r.wrong]);
  });
  return ContentService.createTextOutput('ok');
}
