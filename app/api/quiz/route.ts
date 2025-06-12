import { NextResponse } from "next/server"

// Mock database for questions
const questions = [
  {
    id: 1,
    question: "Which of the following is a key component of FSSC 22000?",
    options: ["ISO 9001 only", "ISO 22000 plus sector-specific PRPs", "HACCP only", "GMP only"],
    correctAnswer: 1,
    category: "fssc-fundamentals",
    difficulty: "medium",
  },
  // More questions would be here in a real application
]

// Define a type for quiz answers
interface QuizAnswer {
  questionId: number;
  selectedOption: number;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")

  // Filter questions by category if provided
  let filteredQuestions = questions
  if (category) {
    filteredQuestions = questions.filter((q) => q.category === category)
  }

  // Randomly select 10 questions
  const selectedQuestions = getRandomQuestions(filteredQuestions, 10)

  // Remove correct answers before sending to client
  const clientQuestions = selectedQuestions.map(({ correctAnswer, ...rest }) => rest)

  return NextResponse.json({ questions: clientQuestions })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { quizId, answers, userId } = body

    if (!quizId || !answers || !userId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Calculate score (in a real app, we would validate against stored questions)
    const score = calculateScore(answers)
    const passed = score >= 60

    // In a real app, we would store the quiz results in a database

    // Generate certificate if passed
    let certificateUrl = null
    if (passed) {
      certificateUrl = `/api/certificates/${quizId}`
    }

    return NextResponse.json({
      success: true,
      score,
      passed,
      certificateUrl,
    })
  } catch (error) {
    console.error("Error processing quiz submission:", error)
    return NextResponse.json({ error: "Failed to process quiz submission" }, { status: 500 })
  }
}

// Helper functions
function getRandomQuestions<T>(questions: T[], count: number): T[] {
  const shuffled = [...questions].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, Math.min(count, shuffled.length))
}

function calculateScore(answers: QuizAnswer[]): number {
  // In a real app, we would compare answers with correct answers
  // For this mock, we'll return a random score between 60 and 100
  return Math.floor(Math.random() * 41) + 60
}
