<div align="center">

<a href="#-architecture-blueprint">
  <img src="assets/readme-header.png" alt="Learn-Steer 2.0 — Student Survey & Onboarding Portal" width="100%" />
</a>

<br />
<br />

<!-- Tech Stack & Platform Badges -->
<p>
  <img src="https://img.shields.io/badge/Next.js-16.4.6-0F172A?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.4.6" />
  <img src="https://img.shields.io/badge/React-19.3.0-0EA5E9?style=for-the-badge&logo=react&logoColor=white" alt="React 19.3.0" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4.3-2866ED?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Framer_Motion-14.14-8B5CF6?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Google_Sheets-Sync_Ready-10B981?style=for-the-badge&logo=googlesheets&logoColor=white" alt="Google Sheets Sync" />
  <img src="https://img.shields.io/badge/Deploy-Vercel_CDN-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel Ready" />
</p>

<h3>
  🎓 <strong>Learn-Steer 2.0</strong> — <em>by Sasnaka Sansada</em>
</h3>

<p>
  A modern, high-throughput student registration &amp; 10-question learning survey portal featuring an animated welcome splash, back-and-forth editable survey cards, zero mid-flow backend round-trips, and atomic Google Sheets persistence.
</p>

<!-- Quick Navigation -->
<p>
  <a href="#-signature-highlights"><img src="https://img.shields.io/badge/%E2%9C%A8_Highlights-2866ED?style=flat-square" alt="Highlights" /></a>
  <a href="#-architecture-blueprint"><img src="https://img.shields.io/badge/%F0%9F%8F%97%EF%B8%8F_Architecture-0EA5E9?style=flat-square" alt="Architecture" /></a>
  <a href="#-user-journey--state-engine"><img src="https://img.shields.io/badge/%F0%9F%A7%AD_Survey_Flow-6366F1?style=flat-square" alt="Survey Flow" /></a>
  <a href="#-google-sheets-persistence"><img src="https://img.shields.io/badge/%F0%9F%93%8A_Google_Sheets-10B981?style=flat-square" alt="Google Sheets" /></a>
  <a href="#-traffic--concurrency"><img src="https://img.shields.io/badge/%E2%9A%A1_Concurrency-F59E0B?style=flat-square" alt="Concurrency" /></a>
  <a href="#-quick-start--vercel-deploy"><img src="https://img.shields.io/badge/%F0%9F%9A%80_Deploy-0F172A?style=flat-square" alt="Deploy" /></a>
</p>

</div>

---

> [!TIP]
> **Built for Real Student Traffic ✨** — Steps `1–9` run 100% in the browser via `SurveyContext` (`sessionStorage` + `useSyncExternalStore` + adjacent route prefetching). Only clicking **Submit** on Step 10 sends a single validated payload to `POST /api/submit`.

---

## ✨ Signature Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎬 Modern Welcome &amp; Registration</h3>
      <p>
        <img src="https://img.shields.io/badge/Route-%2F-2866ED?style=flat-square" alt="Root Route" />
        <img src="https://img.shields.io/badge/Aspect_Locked-576%3A968-0EA5E9?style=flat-square" alt="Aspect Ratio Locked" />
      </p>
      <ul>
        <li>🌊 <strong>Animated SplashScreen</strong> with ambient gradient orbs, layered vector waves, and auto-dismiss on revisit/back navigation via <code>markSplashSeen()</code>.</li>
        <li>🪪 <strong>Pixel-Locked Card Layout</strong> keeps peeking student illustrations aligned cleanly around inputs on mobile and desktop viewports.</li>
        <li>📚 Captures <strong>Full Name</strong>, <strong>Email</strong>, <strong>Phone</strong>, and <strong>A/L Stream</strong> before prefetching <code>/questions/1</code>.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🧭 Editable 10-Step Survey Engine</h3>
      <p>
        <img src="https://img.shields.io/badge/Routes-%2Fquestions%2F%5B1..10%5D-6366F1?style=flat-square" alt="Question Routes" />
        <img src="https://img.shields.io/badge/SSG-generateStaticParams-8B5CF6?style=flat-square" alt="Static Params" />
      </p>
      <ul>
        <li>⬅️ <strong>Full Back &amp; Edit Support</strong> across every question (<code>Q1–Q10</code>) and back to registration without losing progress.</li>
        <li>⚡ <strong>Zero-Flicker Store</strong> powered by React 19 <code>useSyncExternalStore</code> + <code>sessionStorage</code> with cross-tab sync and memory fallback.</li>
        <li>🧩 Handles single-choice chips, Q5 <code>"Other"</code> conditional detail input, open-ended responses, confetti celebration, and <code>&lt;Activity&gt;</code> state reset via <code>useLayoutEffect</code>.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📊 Dual Google Sheets Backend</h3>
      <p>
        <img src="https://img.shields.io/badge/Endpoint-POST_%2Fapi%2Fsubmit-10B981?style=flat-square" alt="POST /api/submit" />
        <img src="https://img.shields.io/badge/Schema-15_Columns-059669?style=flat-square" alt="15 Columns" />
      </p>
      <ul>
        <li>🟢 <strong>Option A — Apps Script Webhook</strong> (<code>GOOGLE_SHEETS_WEBHOOK_URL</code>): zero GCP key setup, atomic <code>LockService</code> serialization, and text formatting for leading phone zeroes.</li>
        <li>🔐 <strong>Option B — Service Account JWT</strong>: dependency-free Node <code>crypto</code> <code>RS256</code> OAuth2 token exchange with Sheets API v4 <code>RAW</code> append.</li>
        <li>🕒 Automatic <code>Asia/Colombo</code> timestamps and auto-bootstrapped header rows on blank sheets.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>⚡ Edge-Ready Next.js 16 Stack</h3>
      <p>
        <img src="https://img.shields.io/badge/Turbopack-Enabled-F59E0B?style=flat-square" alt="Turbopack" />
        <img src="https://img.shields.io/badge/Icons-SVG_%2B_PNG-0284C7?style=flat-square" alt="Favicon & Icons" />
      </p>
      <ul>
        <li>🏎️ Pre-generated static question shells via <code>generateStaticParams()</code> with <code>cacheComponents</code> and <code>partialPrefetching</code> enabled.</li>
        <li>🎨 Custom typography pairing <strong>Plus Jakarta Sans</strong>, <strong>Geist</strong>, and <strong>Geist Mono</strong> on a soft sky palette (<code>#ebf4fd</code>).</li>
        <li>🖼️ Learn-Steer brand favicon wired via <code>src/app/icon.png</code>, <code>apple-icon.png</code>, and <code>favicon.ico</code>.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏗️ Architecture Blueprint

> [!NOTE]
> The diagram below reflects the exact runtime architecture across browser state, Next.js 16 App Router on Vercel, serverless validation in [`src/app/api/submit/route.ts`](src/app/api/submit/route.ts), and dual Google Sheets storage adapters in [`src/lib/googleSheets.ts`](src/lib/googleSheets.ts).

<div align="center">
  <img src="assets/architecture.png" alt="Learn-Steer 2.0 Architecture Diagram" width="100%" />
</div>

---

## 🧭 User Journey & State Engine

```diff
! 1. Entry (/)               SplashScreen plays once per session -> RegistrationForm validates student profile
+ 2. Steps 1..9              Static CDN shells (/questions/[step]) + SurveyContext (sessionStorage + route prefetch)
+    ↳ Edit Anytime          Back button preserves answers in ls2_survey_answers_v1 & ls2_registration_v1
! 3. Step 10 Submit          QuestionCard dispatches ONE async POST /api/submit with profile + Q1..Q10 answers
+ 4. Cloud Append            Serverless route validates payload -> appendSubmissionToGoogleSheet() -> Sheet1
+ 5. Complete                Routes to /questions/complete -> SurveyCompleteCard triggers canvas-confetti celebration
```

### 💾 Client Storage Keys (`src/context/SurveyContext.tsx`)

| Key | Purpose | Persistence Scope |
| :--- | :--- | :--- |
| `ls2_registration_v1` | Stores `fullName`, `email`, `phone`, `stream` | `sessionStorage` (+ in-memory fallback) |
| `ls2_survey_answers_v1` | Stores keyed responses map `{ [1..10]: string }` | `sessionStorage` (+ in-memory fallback) |
| `ls2_survey_q5_other_v1` | Stores custom text when `Q5 === "Other"` | `sessionStorage` (+ in-memory fallback) |

> [!IMPORTANT]
> **Next.js 16 `<Activity>` Lifecycle Safety**: When navigating between pre-rendered routes in Next.js 16 with `cacheComponents: true` and `partialPrefetching: true`, hidden routes remain mounted via React `<Activity>`. Both [`RegistrationForm.tsx`](src/components/RegistrationForm.tsx) and [`QuestionCard.tsx`](src/components/questions/QuestionCard.tsx) reset `isSubmitting` / `isNavigating` synchronously inside `useLayoutEffect` cleanup so Back navigation never leaves buttons disabled.

---

## 📊 Google Sheets Persistence

Every completed survey appends **15 columns** (`A:O`) to `Sheet1` (or your configured sheet tab):

| Col | Field | Example / Notes |
| :---: | :--- | :--- |
| `A` | **Submitted At** | `05/12/2026, 10:02:15 am` (`Asia/Colombo` timezone) |
| `B` | **Full Name** | Student full name (trimmed) |
| `C` | **Email** | Student contact email |
| `D` | **Phone Number** | Stored as plain text (`@` format / `RAW`) to keep leading `0` |
| `E` | **Stream** | A/L Stream (`Physical Science`, `Bio`, `Commerce`, `Tech`, `Arts`, `Other`) |
| `F–N` | **Q1 – Q9** | Survey answers (`Q5` formats custom entry as `Other: <detail>`) |
| `O` | **Q10** | Final vision / open-ended answer |

### 🔀 Choosing Your Storage Mode

[`appendSubmissionToGoogleSheet()`](src/lib/googleSheets.ts) inspects environment variables in priority order:

<details>
<summary><strong>🟢 Mode A: Google Apps Script Webhook (Recommended — Zero GCP Keys)</strong></summary>

1. Open your target Google Spreadsheet → **Extensions → Apps Script**.
2. Paste [`docs/google-apps-script.gs`](docs/google-apps-script.gs) into `Code.gs` and save.
3. Click **Deploy → New deployment → Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Copy the `/exec` Web App URL into `.env.local` (and Vercel Environment Variables):

```env
GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

5. Optional health check: open your `/exec` URL in a browser to verify `{"ok":true,"status":"Learn-Steer 2.0 webhook is active"}`.

</details>

<details>
<summary><strong>🔐 Mode B: Google Service Account JWT (Direct Sheets API v4)</strong></summary>

Used automatically whenever `GOOGLE_SHEETS_WEBHOOK_URL` is unset and Service Account credentials are provided:

```env
GOOGLE_SPREADSHEET_ID=your_spreadsheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-sa@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_NAME=Sheet1
```

- Signs an `RS256` JWT directly with Node's built-in `node:crypto` module (no heavy SDK bundle overhead).
- Exchanges the assertion for an OAuth2 access token and writes via `values:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`.

</details>

---

## ⚡ Traffic & Concurrency

> [!WARNING]
> **Concurrency Ceiling on Final Submit**: Browsing, registration, and Questions `1–9` scale effortlessly across Vercel CDN static assets. However, Step 10 (`POST /api/submit`) writes synchronously to Google Sheets, so concurrency limits apply at submission time.

- 🔒 **Apps Script `LockService`**: [`docs/google-apps-script.gs`](docs/google-apps-script.gs) calls `LockService.getScriptLock().waitLock(15000)` to prevent overlapping row overwrites, meaning concurrent final submissions queue cleanly (capped by Google Apps Script's ~30 simultaneous executions quota).
- ⏱️ **Sheets API Quota**: Direct Service Account mode removes the 30-execution Apps Script ceiling and leaves Google Sheets API's **60 write requests/minute/user** quota as the throughput limit.
- 📈 **High-Burst Tip**: For viral campus launches (`100+` simultaneous submissions/sec), place an async queue (such as Upstash Redis / Vercel Queues) in front of Google Sheets batch appends.

---

## 🗂️ Repository Structure

```text
LS2.0-Soon-v2.0/
├── assets/
│   ├── architecture.png                   # High-DPI system architecture diagram
│   └── readme-header.png                  # Custom Bento UI repository header
├── docs/
│   └── google-apps-script.gs              # Apps Script doGet / doPost + LockService handler
├── public/
│   └── images/
│       ├── card-frame.png                 # Aspect-locked registration frame
│       ├── learnsteer-mark.png            # Learn-Steer brand mark
│       ├── question-card-bg.png           # Survey card background artwork
│       └── quections-images/              # Step-by-step student character illustrations
├── src/
│   ├── app/
│   │   ├── api/submit/route.ts            # POST /api/submit validator & Sheets dispatcher
│   │   ├── questions/
│   │   │   ├── [step]/page.tsx            # Pre-rendered Q1–Q10 survey step pages
│   │   │   ├── complete/page.tsx          # Survey completion route
│   │   │   └── layout.tsx                 # Shared survey shell layout
│   │   ├── globals.css                    # Tailwind CSS v4 theme tokens & dot/shadow utilities
│   │   ├── icon.png / apple-icon.png      # App Router favicon & Apple touch icons
│   │   ├── layout.tsx                     # Root layout, Google Fonts & SurveyProvider
│   │   └── page.tsx                       # Home route: SplashScreen + RegistrationForm
│   ├── components/
│   │   ├── questions/
│   │   │   ├── QuestionCard.tsx           # Interactive step card, Back/Edit & Step 10 submit
│   │   │   └── SurveyCompleteCard.tsx     # Confetti celebration & reset flow
│   │   ├── LearnSteerLogo.tsx             # Brand lockup pill
│   │   ├── PeekingCharacters.tsx          # Registration card character overlays
│   │   ├── RegistrationForm.tsx           # Student profile form with aspect lock
│   │   └── SplashScreen.tsx               # Animated startup splash overlay
│   ├── context/
│   │   └── SurveyContext.tsx              # useSyncExternalStore + sessionStorage state
│   ├── data/
│   │   └── questions.ts                   # 10 survey questions, choices & artwork paths
│   └── lib/
│       └── googleSheets.ts                # Dual Google Sheets writer (Webhook + JWT v4)
├── next.config.ts                         # Turbopack CSS, cacheComponents & partialPrefetching
└── package.json                           # Scripts & Next.js 16 / React 19 dependencies
```

---

## 🚀 Quick Start & Vercel Deploy

### 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure Google Sheets target in .env.local
# Set GOOGLE_SHEETS_WEBHOOK_URL (or Service Account vars)

# 3. Start Turbopack dev server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 🧪 Production Scripts

```bash
npm run lint     # Run ESLint (eslint-config-next 16.4.6)
npm run build    # Build static routes & serverless functions
npm run start    # Serve production build locally
```

### ▲ Deploy to Vercel

1. Push this repository to GitHub (keep `.env` / `.env.local` untracked).
2. Import the project on **[Vercel](https://vercel.com/new)** — framework preset **Next.js** is detected automatically.
3. Add `GOOGLE_SHEETS_WEBHOOK_URL` (or `GOOGLE_SPREADSHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`) under **Project Settings → Environment Variables**.
4. Deploy — static routes (`/` and `/questions/1`..`10`) serve from the global CDN while `POST /api/submit` executes serverless.

---

<div align="center">
  <sub>Built with 💙 by <strong>Sasnaka Sansada</strong> • <strong>Learn-Steer 2.0</strong></sub>
</div>
