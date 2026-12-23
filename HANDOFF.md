# Turtle House site: handoff notes

Live: https://turtlehouseproductions.com (GitHub Pages; push to `main` = Actions build + deploy, about 2 minutes).
Wix is only the registrar/DNS. Never touch Zoho MX/SPF/DKIM. Netlify is no longer used.

- `python3 build.py` writes `dist/` (needs Pillow). Content: `content/*.json`, `content/blog/*.md`. Media in `media/`.
- Projects: `content/cases.json` -> `/work/<slug>.html`, and the frame runs on home, work, service and area pages (`projects_html`). Case media: `media/case/<stem>.jpg` or `<stem>.mp4` + `<stem>-poster.jpg`.
- Blog URLs are extensionless everywhere (canonical, sitemap, links).
- Contact form: own Cloudflare Worker -> Telegram + hi@.
- `urls.txt` + `<key>.txt` are for IndexNow (Bing), pinged after each deploy.
- Rollback of the 23 Dec 2026 redesign: `git revert` back to tag `pre-overnight-2026-12-23`.

Rules: no prices, no invented clients/numbers/quotes, phone 407 470 9303, mobile first, no long dashes, plain wording. Client work public only when it has already been published or approved.
