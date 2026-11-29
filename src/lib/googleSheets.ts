import crypto from "node:crypto";

export interface SurveySubmissionPayload {
  registration: {
    fullName: string;
    email: string;
    phone: string;
    stream: string;
  };
  answers: Record<string, string>;
  q5OtherDetail?: string;
}

export const SHEET_HEADERS = [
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

export function isGoogleSheetsConfigured(): boolean {
  const hasWebhook = Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim());
  const hasServiceAccount = Boolean(
    process.env.GOOGLE_SPREADSHEET_ID?.trim() &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() &&
      process.env.GOOGLE_PRIVATE_KEY?.trim()
  );
  return hasWebhook || hasServiceAccount;
}

function buildSubmissionRow(payload: SurveySubmissionPayload) {
  const submittedAt = new Date().toLocaleString("en-GB", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const q5Base = (payload.answers["5"] ?? "").trim();
  const q5Detail = (payload.q5OtherDetail ?? "").trim();
  const q5Combined =
    q5Base === "Other" && q5Detail ? `Other: ${q5Detail}` : q5Base;

  const q10Raw = (payload.answers["10"] ?? "").trim();

  return {
    submittedAt,
    row: [
      submittedAt,
      payload.registration.fullName.trim(),
      payload.registration.email.trim(),
      payload.registration.phone.trim(),
      payload.registration.stream.trim(),
      (payload.answers["1"] ?? "").trim(),
      (payload.answers["2"] ?? "").trim(),
      (payload.answers["3"] ?? "").trim(),
      (payload.answers["4"] ?? "").trim(),
      q5Combined,
      (payload.answers["6"] ?? "").trim(),
      (payload.answers["7"] ?? "").trim(),
      (payload.answers["8"] ?? "").trim(),
      (payload.answers["9"] ?? "").trim(),
      q10Raw,
    ],
  };
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleAccessToken(
  clientEmail: string,
  privateKeyRaw: string
): Promise<string> {
  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);

  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${unsignedJwt}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(`Google OAuth token exchange failed: ${errText}`);
  }

  const tokenJson = (await tokenRes.json()) as { access_token?: string };
  if (!tokenJson.access_token) {
    throw new Error("Google OAuth response did not include an access token.");
  }
  return tokenJson.access_token;
}

async function appendViaWebhook(
  webhookUrl: string,
  payload: SurveySubmissionPayload,
  submittedAt: string,
  row: string[]
) {
  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      headers: SHEET_HEADERS,
      row,
      submittedAt,
      fullName: payload.registration.fullName.trim(),
      email: payload.registration.email.trim(),
      phone: payload.registration.phone.trim(),
      stream: payload.registration.stream.trim(),
      q1: row[5],
      q2: row[6],
      q3: row[7],
      q4: row[8],
      q5: row[9],
      q6: row[10],
      q7: row[11],
      q8: row[12],
      q9: row[13],
      q10: row[14],
    }),
    redirect: "follow",
  });

  const bodyText = await res.text();
  if (!res.ok) {
    throw new Error(
      `Google Apps Script webhook failed (${res.status}): ${bodyText.slice(0, 200)}`
    );
  }
  if (
    bodyText.includes("ServiceLogin") ||
    bodyText.trimStart().startsWith("<!DOCTYPE") ||
    bodyText.trimStart().startsWith("<html")
  ) {
    throw new Error(
      'Google Apps Script returned an HTML page instead of JSON. Make sure Web App access is set to "Anyone".'
    );
  }
}

async function appendViaServiceAccount(row: string[]) {
  const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID!.trim();
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!.trim();
  const privateKey = process.env.GOOGLE_PRIVATE_KEY!.trim();
  const sheetName = (process.env.GOOGLE_SHEET_NAME || "Sheet1").trim();

  const accessToken = await getGoogleAccessToken(clientEmail, privateKey);

  // Ensure row 1 contains headers if sheet is blank
  const headerRange = encodeURIComponent(`${sheetName}!A1:O1`);
  const checkRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${headerRange}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (checkRes.ok) {
    const checkJson = (await checkRes.json()) as { values?: string[][] };
    if (!checkJson.values || checkJson.values.length === 0) {
      await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${headerRange}?valueInputOption=RAW`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ values: [SHEET_HEADERS] }),
        }
      );
    }
  }

  // Append student submission as RAW text so leading zeroes in phone numbers are preserved
  const appendRange = encodeURIComponent(`${sheetName}!A:O`);
  const appendRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${appendRange}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: [row] }),
    }
  );

  if (!appendRes.ok) {
    const errText = await appendRes.text();
    throw new Error(`Google Sheets API append failed: ${errText}`);
  }
}

export async function appendSubmissionToGoogleSheet(
  payload: SurveySubmissionPayload
) {
  const { submittedAt, row } = buildSubmissionRow(payload);

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    await appendViaWebhook(webhookUrl, payload, submittedAt, row);
    return;
  }

  if (
    process.env.GOOGLE_SPREADSHEET_ID?.trim() &&
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() &&
    process.env.GOOGLE_PRIVATE_KEY?.trim()
  ) {
    await appendViaServiceAccount(row);
    return;
  }

  throw new Error(
    "Google Spreadsheet integration is not configured yet. Set GOOGLE_SHEETS_WEBHOOK_URL or Service Account credentials in .env.local."
  );
}
