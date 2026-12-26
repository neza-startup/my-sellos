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

Local development serves the presale form at `POST /api/mysellos-lead`. Copy `.env.example` to `.env` and set `MYSELLOS_LEADS_WEBHOOK_URL` to forward leads.

## Assets

Public files live under `public/mysellos/` so `/mysellos/...` URLs keep working.
