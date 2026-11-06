# kraytex-landing — Deployment

- **Hosting:** Vercel (free plan), linked to the GitHub repo via import.
- **Deploy trigger:** push to `main` → Vercel builds and deploys → kraytex.com updates in 1–2 minutes.
- **Domain:** `kraytex.com`, registered in Squarespace Domains. DNS is managed there, not in Vercel.
- **DNS:** `A @ → 76.76.21.21`; `CNAME www → cname.vercel-dns.com` (Squarespace Custom Records).
- **Nameservers:** stay at Squarespace (Third Party). Vercel DNS is not enabled.
- **Do not touch MX records.** Google Workspace email is configured on the domain and must stay independent of site changes.
