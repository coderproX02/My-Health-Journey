# English Learner (no-build SPA)

A lightweight browser-based English learning app with:

- Flashcards with Leitner Spaced Repetition and persistence
- Quiz engine (multiple choice and type-in)
- Listening practice (Web Speech Synthesis)
- Speaking practice (Web Speech Recognition fallback to typing)
- Reading passages with comprehension questions
- Daily XP, streaks, and theme settings with import/export

## Run locally

Using Python (recommended):

```bash
cd /workspace/english-app
python3 -m http.server 5173
```

Then open `http://localhost:5173` in your browser.

Alternatively, using Node:

```bash
npx http-server -p 5173 -c-1 .
```

## Project structure

```
english-app/
├── index.html
├── styles.css
├── app.js
├── data/
│   ├── words.json
│   └── passages.json
└── assets/
```

## Notes

- Data files are optional; the app has embedded fallbacks.
- Progress is stored in LocalStorage under `englishLearner.progress.v1`.
- Speech Recognition availability varies by browser; Chrome has the widest support.