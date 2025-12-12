import { Action } from "../App";
import { Question } from "../interfaces";
import Options from "./Options";

interface Props {
  question: Question;
  dispatch: React.Dispatch<Action>;
  answer: number | null;
}

export default function QuestionComponent({
  question,
  dispatch,
  answer,
}: Props) {
  return (
    <div>
      <h4>{question.question}</h4>
      <Options question={question} dispatch={dispatch} answer={answer} />
    </div>
  );
}
