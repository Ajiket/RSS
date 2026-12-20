# शारीरिक अभ्यासक्रम (Sharirik Abhyaskram) app

A small installable web app (PWA) for RSS Sharirik Abhyaskram. It works on Android and iPhone from the browser and can be added to the home screen. No build step and no dependencies.

## Run locally

```
cd sharirik-app
python -m http.server 8000
```

Open http://localhost:8000. To install on a phone, open the hosted link and use "Add to Home screen" (Chrome on Android, Share menu in Safari on iPhone).

## Content

Each subject is one JSON file in `content/` (Niyuddha first: `content/niyuddha.json`). A subject has `parts`, each part has `prayog`, and each prayog has:

- `id`, `name`, `short`: id, title and one-line summary
- `steps`: numbered steps in simple Hindi
- `tips`, `mistakes`: optional lists
- `image`, `audio`: optional paths to a picture or an audio file

Practice progress is saved on the phone (localStorage).

## Secrets

The Sarvam AI key (for audio later) goes in a `.env` file as `SARVAM_API_KEY=...`. `.env` is in `.gitignore` and must never be committed.
