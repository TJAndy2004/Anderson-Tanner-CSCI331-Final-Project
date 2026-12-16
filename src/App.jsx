import { useState } from "react";
import Menu from "./components/Menu.jsx";
import Quiz from "./components/Quiz.jsx";
import Results from "./components/Results.jsx";
import { buildRound } from "./utils/round.js";
import { BASE_POINTS, POINTS_PER_SECOND_LEFT } from "./config.js";

// Reads the saved best score. try/catch because storage can be blocked.
function loadBest() {
  try {
    return Number(localStorage.getItem("shooterTriviaBest")) || 0;
  } catch {
    return 0;
  }
}

export default function App() {
  const [screen, setScreen] = useState("menu"); // "menu" | "quiz" | "results"
  const [round, setRound] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [best, setBest] = useState(loadBest);

  const start = (game) => {
    setRound(buildRound(game));
    setIndex(0);
    setScore(0);
    setCorrect(0);
    setScreen("quiz");
  };

  // Called by Quiz once per question with the result and seconds left.
  const handleAnswer = (isCorrect, timeLeft) => {
    if (!isCorrect) return;
    setScore((s) => s + BASE_POINTS + timeLeft * POINTS_PER_SECOND_LEFT);
    setCorrect((c) => c + 1);
  };

  const handleNext = () => {
    if (index + 1 < round.length) {
      setIndex(index + 1);
      return;
    }
    // Round over: save the best score, then show results.
    if (score > best) {
      setBest(score);
      try { localStorage.setItem("shooterTriviaBest", String(score)); } catch {}
    }
    setScreen("results");
  };

  return (
    <main>
      {screen === "menu" && <Menu onStart={start} best={best} />}
      {screen === "quiz" && (
        <Quiz
          key={index}
          question={round[index]}
          index={index}
          total={round.length}
          score={score}
          onAnswer={handleAnswer}
          onNext={handleNext}
        />
      )}
      {screen === "results" && (
        <Results
          score={score}
          correct={correct}
          total={round.length}
          best={best}
          onRestart={() => setScreen("menu")}
        />
      )}
    </main>
  );
}
