# Princess AI Companion backend prototype

This folder contains a small Cloudflare Worker. It is separate from the existing
V0.15 website and does not connect to an AI provider, read chat data, or use
secrets.

## Deploy from an Android tablet

1. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com/) or create
   a free account.
2. Open **Workers & Pages**, create a Worker, and give it the name
   `princess-ai-companion-backend`. If that name is unavailable, choose a
   different one and use it in the URL below.
3. Open the Worker code editor. Replace its example code with all the contents
   of [`src/index.js`](src/index.js), then choose **Save and Deploy** (the exact
   button label may change).
4. Cloudflare will show the Worker URL, usually in the form
   `https://<worker-name>.<account-subdomain>.workers.dev`.
5. On the tablet, open that URL with `/health` at the end. For example:
   `https://princess-ai-companion-backend.<account-subdomain>.workers.dev/health`

The browser should display JSON similar to:

```json
{
  "success": true,
  "service": "princess-ai-companion-backend",
  "status": "ok"
}
```

The `/health` route accepts `GET` requests. Other paths return a JSON 404. This
prototype does not yet have a chat endpoint and is not connected to the website.

## Optional command-line deployment

The `wrangler.toml` file configures Wrangler, Cloudflare's deployment tool. If
you later use a computer or browser-based development environment with Node.js
and Wrangler available, run `npx wrangler deploy` from this folder after signing
in with Wrangler. The dashboard steps above do not require a command line.

## Files

- `src/index.js` handles requests and returns the health-check JSON.
- `wrangler.toml` tells Wrangler the Worker name, entry file, and compatibility
  date.
- `README.md` contains tablet-friendly deployment and testing instructions.
