import { useQuizContext } from "../hooks/useQuizContext";

export default function Progress() {
  const { numQuestions, maxPossiblePoints, points, index, answer } =
    useQuizContext();

  return (
    <header className="progress">
      <progress max={numQuestions} value={index + Number(answer !== null)} />
      <p>
        Question <strong>{index + 1}</strong> / {numQuestions}
      </p>
      <p>
        <strong>{points}</strong> / {maxPossiblePoints}
      </p>
    </header>
  );
}
