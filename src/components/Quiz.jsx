import { useState, useEffect } from "react";
import { SECONDS_PER_QUESTION } from "../config.js";

// Shows ONE question. App gives it a new `key` per question, so the timer
// and picked answer reset automatically.
export default function Quiz({ question, index, total, score, onAnswer, onNext }) {
  const [picked, setPicked] = useState(null); // null = not answered, "" = timed out
  const [time, setTime] = useState(SECONDS_PER_QUESTION);

  // Countdown: one tick per second until answered or time runs out.
  useEffect(() => {
    if (picked !== null) return;
    if (time === 0) {
      setPicked("");
      onAnswer(false, 0);
      return;
    }
    const tick = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(tick); // cleanup avoids stray timers
  }, [time, picked]);

  const choose = (choice) => {
    setPicked(choice);
    onAnswer(choice === question.answer, time);
  };

  // CSS class for each button after the player answers.
  const classFor = (choice) => {
    if (picked === null) return "";
    if (choice === question.answer) return "right";
    return choice === picked ? "wrong" : "";
  };

  const isLast = index + 1 === total;

  return (
    <>
      <p>Question {index + 1} of {total}, {score} points, {time}s left</p>
      <div className="bar">
        <div style={{ width: `${(time / SECONDS_PER_QUESTION) * 100}%` }} />
      </div>
      <h2>{question.text}</h2>

      {question.choices.map((choice) => (
        <button
          key={choice}
          disabled={picked !== null}
          className={classFor(choice)}
          onClick={() => choose(choice)}
        >
          {choice}
        </button>
      ))}

      {picked !== null && (
        <>
          <p aria-live="polite">
            {picked === question.answer
              ? "Correct."
              : `${picked === "" ? "Time’s up." : "Wrong."} The answer is ${question.answer}.`}
          </p>
          <button className="primary" onClick={onNext}>{isLast ? "See score" : "Next question"}</button>
        </>
      )}
    </>
  );
}
