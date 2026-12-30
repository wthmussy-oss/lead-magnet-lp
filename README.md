# Lead Magnet Landing Page (Netlify Ready)

A clean, high-converting static landing page modeled after the Side Hustle Nation `$500 Challenge` structure, ready to deploy on Netlify with built-in **Netlify Forms** capture and a custom `/thank-you` page.

## Files

- `index.html` — Main landing page (Hero, 4-bullet benefit list, primary CTA, About Your Guide bio, secondary CTA, footer, and opt-in modal).
- `styles.css` — Responsive styling with easy-to-edit brand color variables at the top of `:root`.
- `script.js` — Accessible modal open/close controls and Netlify Forms AJAX submission handler.
- `thank-you.html` — Confirmation page served at `/thank-you` after signup.
- `privacy.html` — Minimal privacy policy page served at `/privacy`.
- `assets/guide-portrait.jpg` — Swap this with your own headshot.
- `netlify.toml` — Publish config and security headers.

## Customizing Your Copy

Search for `EDIT:` in `index.html`, `thank-you.html`, and `privacy.html`, and adjust the CSS variables (`--bg-hero`, `--accent`) at the top of `styles.css`.

## Deploying to Netlify

1. Push this folder to a GitHub repo and connect it in Netlify, **or** drag-and-drop the folder at https://app.netlify.com/drop, **or** run `netlify deploy --prod` with the Netlify CLI.
2. In your Netlify site dashboard, go to **Forms > Enable form detection** and trigger a redeploy so Netlify activates the `lead-magnet-signup` form.
3. Optional: under **Forms > Submission notifications**, connect email, Slack, webhook, Zapier, or n8n to send Day 1 automatically.
