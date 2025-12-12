export interface Data {
  questions: Question[];
}

export interface Question {
  question: string;
  options: string[];
  correctOption: number;
  points: number;
}
