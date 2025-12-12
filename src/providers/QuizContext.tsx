import { createContext, useEffect, useReducer } from "react";
import { Question } from "../interfaces";

interface QuizContextInterface {
  questions: Question[];
  status: Status;
  index: number;
  answer: null | number;
  points: number;
  highscore: number;
  secondsRemaining: number;
  numQuestions: number;
  maxPossiblePoints: number;
  dispatch: React.Dispatch<Action>;
}

export const QuizContext = createContext<QuizContextInterface | undefined>(
  undefined
);

type Status = "loading" | "ready" | "error" | "active" | "finished";

interface InitialState {
  questions: Question[];
  status: Status;
  index: number;
  answer: null | number;
  points: number;
  highscore: number;
  secondsRemaining: number;
}

const SECONDS_PER_QUESTION = 20;

const initialState: InitialState = {
  questions: [],
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
  highscore: 0,
  secondsRemaining: 0,
};

export type Action =
  | { type: "setQuestions"; payload: Question[] }
  | { type: "dataReceived"; payload: Question[] }
  | { type: "dataFailed" }
  | { type: "start" }
  | { type: "newAnswer"; payload: number }
  | { type: "nextQuestion" }
  | { type: "finish" }
  | { type: "restart" }
  | { type: "tick" };

function reducer(state: InitialState, action: Action): InitialState {
  switch (action.type) {
    case "dataReceived":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFailed":
      return { ...state, status: "error" };
    case "start":
      return {
        ...state,
        status: "active",
        secondsRemaining: state.questions.length * SECONDS_PER_QUESTION,
      };
    case "newAnswer": {
      const question = state.questions[state.index];
      const updatedPoints =
        action.payload === question.correctOption
          ? state.points + question.points
          : state.points;
      return {
        ...state,
        answer: action.payload,
        points: updatedPoints,
      };
    }
    case "nextQuestion":
      return {
        ...state,
        index: state.index + 1,
        answer: null,
      };
    case "finish":
      return {
        ...state,
        status: "finished",
        highscore:
          state.points > state.highscore ? state.points : state.highscore,
      };
    case "restart":
      return {
        ...initialState,
        questions: state.questions,
        status: "ready",
      };
    case "tick":
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? "finished" : state.status,
      };
    default:
      throw new Error("unknown action");
  }
}

export default function QuizProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [
    { questions, status, index, answer, points, highscore, secondsRemaining },
    dispatch,
  ] = useReducer(reducer, initialState);

  const numQuestions = questions.length;
  const maxPossiblePoints = questions.reduce(
    (prev, cur) => prev + cur.points,
    0
  );

  useEffect(() => {
    const getData = async () => {
      try {
        const url = `http://localhost:8000/questions`;
        const data: Question[] = await fetch(url)
          .then((res) => res.json())
          .then((data) => data as Question[]);
        dispatch({ type: "dataReceived", payload: data });
      } catch (e) {
        dispatch({ type: "dataFailed" });
      }
    };
    void getData();
  }, []);

  const contextValue: QuizContextInterface = {
    questions,
    status,
    index,
    answer,
    points,
    highscore,
    secondsRemaining,
    numQuestions,
    maxPossiblePoints,
    dispatch,
  };
  return (
    <QuizContext.Provider value={contextValue}>{children}</QuizContext.Provider>
  );
}
