import { QUESTIONS } from "../data/questions.js";
import { QUESTIONS_PER_ROUND } from "../config.js";

// Fisher-Yates shuffle: returns a new shuffled array, leaves the input alone.
export function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Builds one round. Pass a game name to filter, or null for a mixed round.
// The correct answer is saved as `answer` BEFORE the choices are shuffled.
export function buildRound(game) {
  const pool = QUESTIONS.filter((item) => !game || item.game === game);
  return shuffle(pool)
    .slice(0, QUESTIONS_PER_ROUND)
    .map((item) => ({
      ...item,
      answer: item.choices[0],
      choices: shuffle(item.choices),
    }));
}
