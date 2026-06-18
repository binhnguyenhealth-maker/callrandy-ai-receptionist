# CallRandy AI Receptionist

CallRandy is a live-ready Retell + n8n demo for inbound home-service calls. It shows how an AI receptionist can answer urgent HVAC, plumbing, and electrical calls, capture structured lead details, and alert dispatch without adding calendar or CRM complexity before a client provides specs.

This repo is sanitized for public review. It does not include API keys, live phone numbers, private webhook URLs, Gmail credentials, or real transcripts.

Live sanitized dashboard: <https://callrandy-ai-receptionist.vercel.app/>

Fallback dashboard mirror: <https://binhnguyenhealth-maker.github.io/callrandy-ai-receptionist/>

## Demo Screenshots

### Dispatch dashboard

![CallRandy sanitized dispatch dashboard](docs/assets/callrandy-dashboard.png)

### n8n lead-intake workflow

![CallRandy n8n workflow routing final Retell events to Google Sheets and Gmail](docs/assets/callrandy-n8n-workflow.png)

## Demo Flow

```mermaid
flowchart LR
  A["Caller phones CallRandy demo number"] --> B["Retell Conversation Flow"]
  B --> C["Collect lead fields"]
  C --> D["Final analyzed webhook"]
  D --> E["n8n Cloud workflow"]
  E --> F["Google Sheet lead row"]
  E --> G["Gmail dispatcher alert"]
  E --> H["Sample dispatch dashboard"]
```

## What It Proves

- Retell AI receptionist setup for local service businesses.
- n8n webhook automation with duplicate-safe final-event processing.
- Structured lead capture for urgent service calls.
- Google Sheet and Gmail handoff for dispatcher-ready follow-up.
- A clean dashboard and repo package that can be adapted once a client provides specs.

## Demo Scope

The v1 demo intentionally avoids scheduling, CRM sync, SMS, call transfer, and repair advice. Those are client-specific and should be added only after written specs are provided.

Handled services:

- HVAC
- Plumbing
- Electrical

Captured fields:

- Service type
- Issue summary
- Urgency
- Customer name
- Phone
- Address or ZIP
- Callback window
- Retell call id
- Summary

## Project Structure

```text
src/app/                         Next.js dispatch dashboard
src/lib/leads.ts                  Sanitized sample lead data and helpers
n8n/callrandy-lead-intake.json    Sanitized n8n workflow export
retell/callrandy-agent-config.json Retell Conversation Flow setup notes
retell/callrandy-agent-prompt.md  Agent behavior and extraction fields
samples/retell-call-analyzed.json Sample Retell final-event payload
docs/google-sheet-schema.md       Sheet column schema
docs/loom-script.md               Walkthrough recording script
docs/upwork-message-draft.md      Draft-only message for Randy
```

## Run The Dashboard Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Verify

```bash
npm test
npm run build
npm run build:pages
```

## Live Setup Checklist

1. Create a Retell account and add a U.S. local phone number.
2. Create the CallRandy agent using `retell/callrandy-agent-prompt.md`.
3. Set Retell post-call webhook to the n8n production webhook URL.
4. Import `n8n/callrandy-lead-intake.json` into n8n Cloud.
5. Connect Google Sheets and Gmail credentials in n8n.
6. Create a Google Sheet using `docs/google-sheet-schema.md`.
7. Test three calls: urgent HVAC, urgent plumbing, urgent electrical.
8. Confirm each call creates exactly one Sheet row and one Gmail alert.

## Attribution

This demo package adapts the home-service receptionist pattern from these public resources:

- [AmplifyAutomation/n8n-templates](https://github.com/AmplifyAutomation/n8n-templates)
- [AmplifyAutomation/retell-prompt-library](https://github.com/AmplifyAutomation/retell-prompt-library)

The implementation here is stripped down to lead intake and dispatch alerting for a low-risk $250 pilot.
