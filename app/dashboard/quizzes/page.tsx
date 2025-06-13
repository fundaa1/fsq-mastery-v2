"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

const mockQuizzes = [
  {
    id: 1,
    title: "Food Safety Basics",
    description: "Test your knowledge of food safety fundamentals.",
    difficulty: "Easy",
  },
  {
    id: 2,
    title: "HACCP Principles",
    description: "Quiz on Hazard Analysis and Critical Control Points.",
    difficulty: "Medium",
  },
  {
    id: 3,
    title: "Allergen Management",
    description: "Assess your understanding of allergen controls.",
    difficulty: "Hard",
  },
];

export default function QuizzesPage() {
  const [startedQuiz, setStartedQuiz] = useState<number | null>(null);

  if (startedQuiz !== null) {
    const quiz = mockQuizzes.find((q) => q.id === startedQuiz);
    return (
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{quiz?.title}</h2>
          <p className="text-muted-foreground">Quiz in progress (mock)...</p>
        </div>
        <div className="flex flex-col items-center justify-center h-64">
          <p className="text-lg text-gray-500 mb-4">This is a placeholder for the quiz interface.</p>
          <Button onClick={() => setStartedQuiz(null)}>Back to Quizzes</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Quizzes</h2>
        <p className="text-muted-foreground">Browse and start available quizzes.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockQuizzes.map((quiz) => (
          <div key={quiz.id} className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 flex flex-col gap-2">
            <div className="text-xl font-semibold">{quiz.title}</div>
            <div className="text-gray-600 mb-2">{quiz.description}</div>
            <div className="text-xs text-muted-foreground mb-4">Difficulty: {quiz.difficulty}</div>
            <Button onClick={() => setStartedQuiz(quiz.id)}>Start</Button>
          </div>
        ))}
      </div>
    </div>
  );
} 