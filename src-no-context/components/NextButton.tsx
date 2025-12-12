import { Action } from "../App";

interface Props {
  dispatch: React.Dispatch<Action>;
  answer: number | null;
  numQuestions: number;
  index: number;
}
export default function NextButton({
  dispatch,
  answer,
  index,
  numQuestions,
}: Props) {
  if (answer === null) return null;
  if (index < numQuestions - 1)
    return (
      <div>
        <button
          className="btn btn-ui"
          onClick={() => dispatch({ type: "nextQuestion" })}
        >
          Next
        </button>
      </div>
    );
  if (index === numQuestions - 1)
    return (
      <div>
        <button
          className="btn btn-ui"
          onClick={() => dispatch({ type: "finish" })}
        >
          Finish
        </button>
      </div>
    );
}
