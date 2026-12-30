# mySellos

Landing page for mySellos, Neza Startup’s digital loyalty cards for local businesses in Mexico.

## Scripts

```bash
npm install
npm run dev
npm test
npm run build
npm run lint
```

Local development serves the presale form at `POST /api/mysellos-lead`. Copy `.env.example` to `.env` and set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` so each valid lead is emailed to `contact@nezastartup.com`. `MYSELLOS_LEADS_WEBHOOK_URL` is optional: when set, the same lead is also forwarded there.

## Assets

Public files live under `public/mysellos/` so `/mysellos/...` URLs keep working.
