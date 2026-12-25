# Study OS – local desktop app

Fully offline (JSZip, Tone, marked, highlight.js and fonts are bundled).

## Run it
1. Install Node.js (LTS) from https://nodejs.org
2. In this folder:
   npm install
   npm start

## Build an installer / .exe
   npm run dist:win     (Windows installer + portable .exe)
   npm run dist:mac     (macOS .dmg, build on a Mac)
   npm run dist:linux   (AppImage)
Output goes to the `dist/` folder.

## Notes
- Your data (localStorage) is stored in the app's own profile, so it persists between launches.
  It is separate from data saved when you opened study_os.html in a browser.
- F11 = fullscreen, F12 = dev tools.
- Spotify / YouTube embeds and the AI features still need internet.
