import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

interface QuizResult {
  userId: string;
  department: string;
  category: string;
  score: number;
  incorrectQuestions: number[];
}

export async function generateQuizInsights(quizResults: QuizResult[]) {
  try {
    // Prepare the data for the AI model
    const resultsData = quizResults.map((result) => ({
      userId: result.userId,
      department: result.department,
      category: result.category,
      score: result.score,
      incorrectQuestions: result.incorrectQuestions,
    }))

    // Generate insights using the AI SDK
    const { text } = await generateText({
      model: openai("gpt-4o"),
      prompt: `Analyze the following quiz results and provide insights on knowledge gaps, trends by department, and recommendations for improvement:
      ${JSON.stringify(resultsData, null, 2)}`,
      system:
        "You are an AI assistant specialized in food safety and quality management. Provide concise, actionable insights based on quiz performance data.",
    })

    return {
      insights: text,
      timestamp: new Date().toISOString(),
    }
  } catch (error) {
    console.error("Error generating AI insights:", error)
    return {
      insights: "Unable to generate insights at this time.",
      timestamp: new Date().toISOString(),
    }
  }
}
