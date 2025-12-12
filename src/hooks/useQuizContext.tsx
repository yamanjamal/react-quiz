import { useContext } from "react";
import { QuizContext } from "../providers/QuizContext";

export function useQuizContext() {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error("useCitiesContext was used outside of the CitiesProvider");
  }
  return context;
}
