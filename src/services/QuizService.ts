import Groq from "groq-sdk";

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
  const apiKey = import.meta.env.VITE_GROQ_API_KEY || process.env.GROQ_API_KEY;
  
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing. Please set VITE_GROQ_API_KEY in your environment variables.");
  }

  const groq = new Groq({ 
    apiKey,
    dangerouslyAllowBrowser: true // Required for frontend usage
  });
  
  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "Generate a logic quiz (10 MCQs, 1 Truth Table) from the provided lecture content. Output JSON only. Ensure the JSON is valid and follows the schema exactly."
        },
        {
          role: "user",
          content: `Lecture Content:
          ${lectureContent}
          
          JSON Schema:
          {
            "mcqs": [{"question": "string", "options": ["string"], "correctAnswer": number}],
            "truthTableTask": {
              "expression": "string",
              "variables": ["string"],
              "expectedTable": {"headers": ["string"], "rows": [["string"]]}
            }
          }`
        }
      ],
      model: "llama-3.3-70b-versatile", // Using a more powerful model for better JSON adherence
      temperature: 0.1,
      response_format: { type: "json_object" }
    });

    const responseText = completion.choices[0]?.message?.content || "{}";
    return JSON.parse(responseText);
  } catch (error) {
    console.error("Groq API Error:", error);
    throw new Error("Failed to generate quiz with Groq. Please check your API key and connection.");
  }
}
