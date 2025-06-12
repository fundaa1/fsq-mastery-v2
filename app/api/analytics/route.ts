import { NextResponse } from "next/server"
import { generateQuizInsights } from "@/lib/ai-analytics"

// Define a type for quiz results
interface QuizResult {
  userId: string;
  department: string;
  category: string;
  score: number;
  incorrectQuestions: number[];
}

// Mock quiz results data
const mockQuizResults: QuizResult[] = [
  {
    userId: "user-1",
    department: "Production",
    category: "FSSC Fundamentals",
    score: 75,
    incorrectQuestions: [3, 7],
  },
  {
    userId: "user-2",
    department: "Quality",
    category: "FSSC Fundamentals",
    score: 90,
    incorrectQuestions: [9],
  },
  {
    userId: "user-3",
    department: "Management",
    category: "FSSC Fundamentals",
    score: 85,
    incorrectQuestions: [2, 8],
  },
  // More results would be here in a real application
]

export async function GET() {
  try {
    // In a real app, we would fetch quiz results from the database
    const quizResults = mockQuizResults

    // Generate insights using AI
    const insights = await generateQuizInsights(quizResults)

    // Calculate department averages
    const departmentAverages = calculateDepartmentAverages(quizResults)

    // Calculate category performance
    const categoryPerformance = calculateCategoryPerformance(quizResults)

    return NextResponse.json({
      insights,
      departmentAverages,
      categoryPerformance,
      totalQuizzes: quizResults.length,
    })
  } catch (error) {
    console.error("Error generating analytics:", error)
    return NextResponse.json({ error: "Failed to generate analytics" }, { status: 500 })
  }
}

// Helper functions
function calculateDepartmentAverages(results: QuizResult[]) {
  const departments: Record<string, { total: number; count: number }> = {}

  results.forEach((result) => {
    if (!departments[result.department]) {
      departments[result.department] = { total: 0, count: 0 }
    }
    departments[result.department].total += result.score
    departments[result.department].count += 1
  })

  return Object.entries(departments).map(([department, data]) => ({
    department,
    averageScore: data.total / data.count,
  }))
}

function calculateCategoryPerformance(results: QuizResult[]) {
  const categories: Record<string, { pass: number; fail: number }> = {}

  results.forEach((result) => {
    if (!categories[result.category]) {
      categories[result.category] = { pass: 0, fail: 0 }
    }
    if (result.score >= 60) {
      categories[result.category].pass += 1
    } else {
      categories[result.category].fail += 1
    }
  })

  return Object.entries(categories).map(([category, data]) => ({
    category,
    passRate: (data.pass / (data.pass + data.fail)) * 100,
    totalAttempts: data.pass + data.fail,
  }))
}
