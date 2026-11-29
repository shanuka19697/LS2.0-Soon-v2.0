/**
 * Google Apps Script for Learn-Steer 2.0 Survey -> Google Spreadsheet
 *
 * Setup Steps:
 * 1. Open your Google Spreadsheet -> Extensions -> Apps Script
 * 2. Delete everything in Code.gs and paste this entire script
 * 3. Click Save (Ctrl+S)
 * 4. Click Deploy -> New deployment -> Select type: Web app
 *    - Description: Learn-Steer 2.0 Survey
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Click Deploy -> Authorize access -> Copy the Web App URL (ends with /exec)
 * 6. Paste that URL into GOOGLE_SHEETS_WEBHOOK_URL in .env.local and restart the dev server
 */

const SHEET_NAME = "Sheet1";

const DEFAULT_HEADERS = [
  "Submitted At",
  "Full Name",
  "Email",
  "Phone Number",
  "Stream",
  "Q1: Used online platform for studying",
  "Q2: Best online education experience",
  "Q3: Biggest challenge learning online",
  "Q4: Struggled to find practice questions",
  "Q5: Most useful online resource",
  "Q6: Most helpful feedback",
  "Q7: Motivation to practise regularly",
  "Q8: Enjoy challenges & leaderboards",
  "Q9: One feature to add",
  "Q10: Online education better if...",
];

function doGet() {
  return ContentService
    .createTextOutput(
      JSON.stringify({
        status: "ok",
        message: "Learn-Steer 2.0 Google Sheets webhook is live.",
      })
    )
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "error", message: "Empty request body" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    const data = JSON.parse(e.postData.contents);

    const headers =
      Array.isArray(data.headers) && data.headers.length > 0
        ? data.headers
        : DEFAULT_HEADERS;

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
      sheet
        .getRange(1, 1, 1, headers.length)
        .setFontWeight("bold")
        .setBackground("#ebf3fa")
        .setFontColor("#0f2c59");
      sheet.setFrozenRows(1);
    }

    const rowValues = Array.isArray(data.row)
      ? data.row
      : [
          data.submittedAt || new Date().toISOString(),
          data.fullName || "",
          data.email || "",
          data.phone || "",
          data.stream || "",
          data.q1 || "",
          data.q2 || "",
          data.q3 || "",
          data.q4 || "",
          data.q5 || "",
          data.q6 || "",
          data.q7 || "",
          data.q8 || "",
          data.q9 || "",
          data.q10 || "",
        ];

    const nextRow = sheet.getLastRow() + 1;
    const range = sheet.getRange(nextRow, 1, 1, rowValues.length);
    // Format as plain text so leading zeroes in phone numbers are preserved
    range.setNumberFormat("@");
    range.setValues([
      rowValues.map(function (v) {
        return v === undefined || v === null ? "" : String(v);
      }),
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok", row: nextRow }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
