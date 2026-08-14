<div align="center">

![Finora — animated project overview](./docs/assets/readme/finshot-hero.svg)

</div>

[![MongoDB](https://img.shields.io/badge/data-MongoDB-47a248?logo=mongodb&logoColor=white)](./backend)
[![Express](https://img.shields.io/badge/API-Express_5-111827?logo=express)](./backend)
[![React](https://img.shields.io/badge/UI-React_%2B_TypeScript-149eca?logo=react&logoColor=white)](./client)
[![Gemini](https://img.shields.io/badge/AI-receipt_extraction-4d8dff)](./backend/src/utils/prompt.ts)

**A full-stack personal finance workspace that turns transactions and receipts into an explainable monthly picture.**

Finora combines a React analytics experience with an Express/MongoDB API. Users can record or import transactions, extract structured fields from receipt images, track recurring entries, and receive generated reports—without mixing another user’s financial data into their own.

## Product surface

| Workflow | What ships |
|---|---|
| Account | Email/password authentication, JWT strategy, profile settings, avatar upload |
| Transactions | Create, edit, duplicate, search, filter, paginate, bulk delete, and CSV import |
| Receipts | Cloudinary upload plus Gemini-assisted field extraction |
| Recurring money | Scheduled processing for recurring income and expenses |
| Analytics | Aggregated income/expense totals, category breakdowns, and time-series charts |
| Reports | Report preferences, stored monthly reports, AI-assisted insight generation, and email delivery |

## Architecture

```mermaid
flowchart LR
  UI["React + Vite client"] --> API["Express API"]
  API --> AUTH["Passport JWT + validation"]
  API --> MONGO[("MongoDB")]
  API --> CLOUD["Cloudinary receipts"]
  CLOUD --> GEMINI["Gemini extraction"]
  CRON["node-cron jobs"] --> API
  API --> MAIL["Resend reports"]
```

## Run locally

Prerequisites: Node.js 20+, npm, and a MongoDB database.

```bash
git clone https://github.com/ReaperXD67/FinShot.git
cd FinShot

cd backend
npm install
# configure backend environment variables
npm run dev
```

In a second terminal:

```bash
cd FinShot/client
npm install
# configure the API origin used by the client
npm run dev
```

Use the repository’s [environment setup](./ENVIRONMENT_SETUP.md), [setup instructions](./SETUP_INSTRUCTIONS.md), and [deployment guide](./DEPLOYMENT_GUIDE.md) for the complete configuration contract.

## Security notes

- Secrets belong in local/deployment environment variables, never source control.
- Every transaction, report, and analytics query must remain scoped to the authenticated user.
- Receipt files and AI-extracted fields should be treated as sensitive financial data.
- Generated insights are informational; this project is not financial advice.

## Repository map

```text
backend/src/controllers  HTTP boundary
backend/src/services     transaction, analytics, report, auth, and user logic
backend/src/cron         recurring-transaction and report schedules
client/src               React product surface and state
DEPLOYMENT_GUIDE.md      deployment checklist
ENVIRONMENT_SETUP.md     configuration reference
```

## Project status

This repository is a portfolio implementation, not a regulated finance product. Payment-plan copy from the original starter has intentionally been removed from this README; the documentation now describes only code present in this repository.
