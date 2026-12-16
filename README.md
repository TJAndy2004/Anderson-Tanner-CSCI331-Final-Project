# Shooter Ball Knowledge

Trivia on Rainbow Six Siege and Call of Duty. React + Vite.

## Run locally
    npm install
    npm run dev

## Host it
    npm run build
Upload the contents of `dist/` to your web server.

## Structure
- `src/data/questions.js`  question bank (add questions here)
- `src/config.js`          timer, round length, scoring
- `src/utils/round.js`     shuffling and round building
- `src/components/`        Menu, Quiz, Results screens
- `src/App.jsx`            game state and screen switching
- `src/App.css`            all styling

## Adding a game
In `src/data/questions.js`: add a name constant, add it to `GAMES`, then add
`q(...)` lines. The menu updates by itself.
