# किराना मित्र

Mobile web app for a neighbourhood grocery shop. The shopkeeper speaks in Hindi, Hinglish, or English. The app turns that into a slip — udhaar, payment, stock, or a question. **Nothing is written to the database until they tap हाँ.**

## Run

```bash
docker compose up --build
```

Then open http://localhost:3000. Postgres is available on localhost:55432 if you want to inspect the DB. Generate Bill reads `GROQ_API_KEY` from `server/.env`.

Voice input uses the browser's speech recognition (Chrome on Android works best, including Hindi). Every browser can type, or tap an example phrase. Pick the speaking language on the signboard — मराठी, தமிழ், తెలుగు and the others are there for the microphone. The built-in parser understands Hindi, Hinglish, and English. For other languages and heavier accents, set `OPENAI_API_KEY` (see `.env.example`). Docker Compose passes it into the app.

## Try saying

- रमेश को 200 का उधार
- रमेश ने 100 दिए
- लक्ष्मी ने आधा दे दिया
- दस किलो चावल आया
- दो मैगी और एक दूध बेचा
- रमेश का कितना बाकी है

A question only answers. It does not open a save button.

## For demo please view YouTube video:
[KiranaMitra](https://youtu.be/n892jfQNoM8)
