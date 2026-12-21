# Black Phillip Productions — Vercel-ready Next.js website

This project fixes the deployment error by including the required Next.js App Router files:
- `app/page.js`
- `app/layout.js`
- `app/globals.css`
- `package.json`

## Deploy through GitHub + Vercel (phone-friendly)

1. Download and extract this ZIP on your phone or computer.
2. Open your GitHub repository for Black Phillip Productions.
3. Upload the contents of this folder (not the ZIP file itself). Make sure `package.json` and the `app` folder are at the repository root.
4. Commit the upload to the `main` branch.
5. In Vercel, open your project → Deployments. Vercel should start a fresh build automatically. If not, open the latest deployment menu and choose Redeploy.
6. Wait for the deployment to show **Ready**, then open the assigned domain.

## Before launch
- Replace the placeholder contact email in `app/page.js` with your real business email.
- The voting area is front-end demo state only; votes reset on reload and are not stored centrally.
- Shop items are a preview, not checkout.
- This starter does not include accounts, subscriptions, payment processing, protected streaming, or a database. Those require backend setup and security review.

## Local run
Install Node.js, then run:
`npm install`
`npm run dev`
