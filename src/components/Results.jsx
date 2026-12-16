// End-of-round screen.
export default function Results({ score, correct, total, best, onRestart }) {
  return (
    <>
      <h1>{score} points</h1>
      <p>{correct} of {total} correct. Best score: {best}</p>
      <button className="primary" onClick={onRestart}>Play again</button>
    </>
  );
}
