import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

export default function QuizzesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Quizzes</h2>
        <p className="text-muted-foreground">Browse and start available quizzes.</p>
      </div>
      <div className="flex flex-col items-center justify-center h-64">
        <BookOpen className="h-12 w-12 text-primary mb-4" />
        <p className="text-lg text-gray-500 mb-4">No quizzes available yet.</p>
        <Link href="/dashboard/quiz/start">
          <Button>Start New Quiz</Button>
        </Link>
      </div>
    </div>
  );
} 