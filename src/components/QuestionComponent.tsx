import { useQuizContext } from "../hooks/useQuizContext";
import Options from "./Options";

export default function QuestionComponent() {
  const { index, questions } = useQuizContext();

  const question = questions[index];
  return (
    <div>
      <h4>{question.question}</h4>
      <Options question={question} />
    </div>
  );
}
