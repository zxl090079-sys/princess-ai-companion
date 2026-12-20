# Princess AI Companion — isolated staging Worker

This Worker is a separately named staging reconstruction. It does not replace or deploy the production Worker.

## Required Cloudflare setup

1. Create a new Worker named `princess-ai-backend-staging`.
2. Add a Workers AI binding named `AI`.
3. Add a secret named `CHAT_SECRET` with a new random value (do not reuse the production secret).
4. Add a plain-text variable named `ALLOWED_ORIGIN` containing the exact staging Pages origin, for example `https://your-staging-project.pages.dev`. Do not include a path or trailing slash.
5. Deploy this Worker only after reviewing the settings above.

## Endpoints

- `GET /health` — health check.
- `POST /chat` — requires `Authorization: Bearer <CHAT_SECRET>` and JSON containing `messages`; optional `mode` is one of `auto`, `simple`, `natural`, or `challenge`.

The Worker limits requests to 20,000 UTF-8 bytes, 12 messages, and 4,000 characters per message. CORS is restricted to the exact configured staging origin. Requests without an Origin header are accepted for direct API testing, but still require the secret.

## Important prototype limitation

A browser-delivered shared secret is not strong authentication for a public multi-user service. This staging setup is for controlled personal testing only. Do not publish the staging URL as a public service or reuse the secret elsewhere.
