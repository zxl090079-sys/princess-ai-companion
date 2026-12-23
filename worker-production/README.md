# Princess AI Companion V1.0 — Production release package

This directory is the production deployment package. It is separate from `worker-staging` and targets only the existing Worker `princess-ai-backend`.

## Cloudflare configuration expected

- Existing encrypted secret: `CHAT_SECRET` (retain the current production value; never copy it into GitHub).
- Existing Workers AI binding: `AI`.
- Static asset binding added by this deployment: `ASSETS`, sourced from `./public`.
- The Worker serves the companion page and `/chat` from the same origin. CORS is restricted to the Worker's own origin.

## Deployment guardrails

- Workflow: `.github/workflows/deploy-production-worker.yml`.
- Manual dispatch only; job runs only when dispatched from `main`.
- Requires GitHub Actions secret `CLOUDFLARE_PRODUCTION_API_TOKEN`, scoped to the production Worker only.
- Does not use the staging deployment token.
- Do not run until the production release PR has been reviewed/merged and the production token secret has been configured.

## Rollback

Use Cloudflare Workers Deployments to roll back to the previously active production version. Keep the pre-release deployment available until post-deploy verification is complete.
