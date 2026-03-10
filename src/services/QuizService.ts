export interface MCQ {
  question: string;
  options: string[];
  correctAnswer: number; // index
}

export interface TruthTableTask {
  expression: string;
  variables: string[];
  expectedTable: {
    headers: string[];
    rows: string[][];
  };
}

export interface QuizData {
  mcqs: MCQ[];
  truthTableTask: TruthTableTask;
}

export async function generateQuiz(lectureContent: string): Promise<QuizData> {
  const response = await fetch("/api/generate-quiz", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ lectureContent }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate quiz");
  }

  return response.json();
}
