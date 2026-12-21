# UIForge

UI/UX design for startups and developers. Research-driven UI/UX design for web and mobile products — from first wireframe to a developer-ready design system your team will enjoy building with.

A static website built with pure HTML, CSS and JavaScript — no build step, no external dependencies.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy on Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare Dashboard go to **Workers & Pages → Create → Pages → Connect to Git** and select the repository.
3. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty / none)*
   - **Build output directory:** `/`
4. Deploy. Every future push to the repository redeploys automatically.

Alternatively, use **Direct Upload** in Cloudflare Pages and upload this folder as-is.

## Where to edit

- **Contact details:** Email fwork773@gmail.com · WhatsApp +14509549009 (https://wa.me/14509549009) · Telegram @usasmmitpro (https://t.me/usasmmitpro). The contact form is a demo only — enquiries should go through those links.
- **Pricing:** in `index.html`, edit the three cards in the Pricing section (search for `price-card`).
- **Services, process and FAQ:** edit the matching sections in `index.html`.
- **Colours/branding:** change `--accent`, `--accent2` and `--dark` at the top of `style.css`.
