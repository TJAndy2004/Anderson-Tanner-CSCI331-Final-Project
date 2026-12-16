import { GAMES } from "../data/questions.js";

// Start screen. The buttons are built from the GAMES list, so adding a game
// in questions.js adds a button here automatically.
// onStart(game) gets a game name, or null for a mixed round.
export default function Menu({ onStart, best }) {
  return (
    <>
      <h1>Shooter ball knowledge</h1>
      <p>10 questions, 15 seconds each. Faster answers score more.</p>
      {best > 0 && <p>Best score: {best}</p>}

      <div className="menu">
        {GAMES.map((game) => (
          <button key={game} onClick={() => onStart(game)}>{game}</button>
        ))}
        <button className="primary wide" onClick={() => onStart(null)}>
          Mixed: all games
        </button>
      </div>
    </>
  );
}
