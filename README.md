# AI Smart Text Assistant

A beginner-friendly project for the task **“Integrate an AI-powered feature, perform testing and prepare a production release build.”**

## Features
- AI-powered text summarization using the Google Gemini API.
- Input validation and user-friendly error messages.
- Automated unit tests with Vitest (API calls are mocked in tests).
- Vite production build.

## Requirements
- Node.js 18 or newer
- npm
- A Gemini API key from Google AI Studio

## Run locally
1. Download or clone this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env.local`.
4. Put your API key in `.env.local`:
   ```env
   VITE_GEMINI_API_KEY=your_actual_key
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## Perform testing
```bash
npm test
```
The tests cover empty input, missing API key, successful responses, API errors, and empty AI responses. Network requests are mocked, so tests do not need a real API key.

## Prepare production release build
```bash
npm run build
```
Vite creates the optimized production files in the `dist/` folder. Preview the build with:
```bash
npm run preview
```

## Important security note
This is an educational frontend integration. A `VITE_` environment variable is included in the browser bundle and is **not secret**. Do not deploy this exact API-key approach for a public production service. For a real production release, call Gemini from a backend server, store the key in the server's environment, add rate limiting and authentication, and never commit secrets to GitHub.

## Suggested GitHub upload
```bash
git init
git add .
git commit -m "Add AI feature with tests and production build"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Task completion checklist
- [ ] AI feature integrated
- [ ] Input validation and error handling implemented
- [ ] Automated tests executed successfully
- [ ] Production build generated
- [ ] API key excluded from Git
- [ ] README and setup instructions added
