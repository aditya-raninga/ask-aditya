# Hosted chat

The public GitHub Pages website calls this Worker at /chat. The Worker supplies the verified resume context and four recent turns to Workers AI.

Deploy this project only to a Workers Free account. Free allowance exhaustion returns a temporary-unavailable message. Check the account plan before deployment. The configuration creates no paid storage or other billable services.

Deploy with Wrangler from this folder, then set chatEndpoint in ../chat-engine.js to the resulting workers.dev URL before publishing the website. Never put Cloudflare credentials in the website.

The Worker uses Llama 3.3 70B, caps answers at 400 tokens, limits each client to eight requests per minute, and bounds request and conversation size. Origin filtering is a browser access control, while the account free-tier quota bounds total AI use. The model reads cloudflare/profile.mjs.

Visitors need no account or download. Their messages and recent conversation are sent to Cloudflare for inference. Chat history lives only in the current page session.
