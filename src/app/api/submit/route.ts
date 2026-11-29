import {
  appendSubmissionToGoogleSheet,
  isGoogleSheetsConfigured,
  type SurveySubmissionPayload,
} from "@/lib/googleSheets";

export async function POST(request: Request) {
  let body: Partial<SurveySubmissionPayload>;
  try {
    body = (await request.json()) as Partial<SurveySubmissionPayload>;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const reg = body.registration;
  const answers = body.answers;

  if (
    !reg ||
    !reg.fullName?.trim() ||
    !reg.email?.trim() ||
    !reg.phone?.trim() ||
    !reg.stream?.trim()
  ) {
    return Response.json(
      {
        ok: false,
        code: "MISSING_REGISTRATION",
        error: "Please fill out your registration details before submitting.",
      },
      { status: 400 }
    );
  }

  if (!answers || typeof answers !== "object") {
    return Response.json(
      { ok: false, error: "Survey answers are missing." },
      { status: 400 }
    );
  }

  for (let i = 1; i <= 10; i++) {
    if (!String(answers[String(i)] ?? "").trim()) {
      return Response.json(
        {
          ok: false,
          code: "MISSING_ANSWER",
          missingQuestion: i,
          error: `Please answer Question ${i} before submitting.`,
        },
        { status: 400 }
      );
    }
  }

  if (!isGoogleSheetsConfigured()) {
    return Response.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error:
          "Google Spreadsheet is not connected yet. Add GOOGLE_SHEETS_WEBHOOK_URL (or Service Account keys) to .env.local and restart the server.",
      },
      { status: 503 }
    );
  }

  try {
    await appendSubmissionToGoogleSheet({
      registration: reg,
      answers,
      q5OtherDetail: body.q5OtherDetail,
    });

    return Response.json({ ok: true });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Failed to save submission to Google Spreadsheet.";
    console.error("[/api/submit] Google Sheets error:", message);
    return Response.json(
      { ok: false, code: "SHEETS_ERROR", error: message },
      { status: 502 }
    );
  }
}
