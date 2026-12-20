# Sharirik Abhyaskram app: project rules

Standing instructions from Ajiket for anyone (human or AI) working in this repo.

## What we are building
- An app for RSS Sharirik Abhyaskram (schedules, exercises, guidelines, progress, reminders), starting with Niyuddha.
- Content is rewritten from the source booklets into **very simple Hindi**: short sentences, numbered steps, tips and common mistakes.
- Source PDFs stay on Ajiket's PC (`E:\Mechatronics\RSS\Sharirik App`). Never commit them: the booklets are marked "केवल व्यक्तिगत उपयोग हेतु".

## Platform
- Cross-platform installable web app (PWA) in `sharirik-app/`: Android, iOS and desktop from one codebase, no app store needed.
- Plain HTML/CSS/JS, no build step, no npm dependencies unless clearly needed.
- If store apps are needed later, wrap the same PWA (Trusted Web Activity / Capacitor) rather than rewriting in Flutter.

## No cloud (decided 20 Dec 2026)
- Do not use cloud infrastructure: no cloud databases, servers, functions, analytics or hosted APIs in the app.
- Develop and test on Ajiket's PC. Any hosting choice needs Ajiket's explicit go-ahead.

## Test locally first
1. `node tools/check-content.mjs` must pass (validates every `content/*.json`).
2. `cd sharirik-app && python -m http.server 8000`, open http://localhost:8000 and check on a phone-sized window.
3. Only then push to GitHub (code storage only).

## Hosting
- Decided 20 Dec 2026: runs only on Ajiket's PC for now (localhost). A free GitHub Pages workflow exists (`.github/workflows/deploy.yml`) but runs only if started by hand, and only after Ajiket approves.
- Local option: serve from the PC on home/shakha Wi-Fi.

## Privacy (DPDP Act 2023 and DPDP Rules 2025)
- **Collect no personal data.** No sign-up, no names, phone numbers, emails, location, analytics, ads, trackers, cookies or third-party scripts/fonts.
- Practice progress stays only on the user's device (localStorage) and the user can erase it from the privacy page.
- Any future feature that collects personal data (accounts, attendance, reminders via phone/email) must first add: a clear notice in simple Hindi and English, explicit opt-in consent, a way to withdraw consent and delete data, a contact for grievances, data kept only as long as needed, and verifiable parental consent for anyone under 18. Discuss with Ajiket before building it.
- Keep `PRIVACY.md` and the in-app privacy page in sync.

## Secrets
- API keys (e.g. `SARVAM_API_KEY`) live only in `.env`, which is gitignored. Never hardcode, print or commit keys. The web app must never contain a key; call keyed APIs only from local scripts.

## Workflow
- Push changes to GitHub as work progresses, and keep the E: drive folder in sync.
