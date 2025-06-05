"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import { BookOpen, Clock, HelpCircle } from "lucide-react"

export default function QuizStartPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [category, setCategory] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleStartQuiz = async () => {
    if (!category) {
      toast({
        variant: "destructive",
        title: "Category required",
        description: "Please select a quiz category to continue.",
      })
      return
    }

    setIsLoading(true)
    try {
      // In a real app, we would create a quiz session here
      // For now, we'll just navigate to the quiz page
      setTimeout(() => {
        router.push(`/dashboard/quiz/session`)
      }, 1000)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to start quiz",
        description: "There was an error starting the quiz. Please try again.",
      })
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Start a New Quiz</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quiz Settings</CardTitle>
            <CardDescription>Configure your quiz settings before starting</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Quiz Category</label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fssc-fundamentals">FSSC 22000 Fundamentals</SelectItem>
                  <SelectItem value="haccp">HACCP Principles</SelectItem>
                  <SelectItem value="food-safety">Food Safety Management</SelectItem>
                  <SelectItem value="food-defense">Food Defense</SelectItem>
                  <SelectItem value="gmp">Good Manufacturing Practices</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleStartQuiz} disabled={isLoading} className="w-full">
              {isLoading ? "Preparing Quiz..." : "Start Quiz"}
            </Button>
          </CardFooter>
        </Card>
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Quiz Format</CardTitle>
                <CardDescription>What to expect</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <HelpCircle className="h-4 w-4 text-primary mt-0.5" />
                  <span>10 multiple-choice questions</span>
                </li>
                <li className="flex items-start gap-2">
                  <HelpCircle className="h-4 w-4 text-primary mt-0.5" />
                  <span>Questions are randomly selected from our database</span>
                </li>
                <li className="flex items-start gap-2">
                  <HelpCircle className="h-4 w-4 text-primary mt-0.5" />
                  <span>60% passing score required for certification</span>
                </li>
                <li className="flex items-start gap-2">
                  <HelpCircle className="h-4 w-4 text-primary mt-0.5" />
                  <span>Immediate feedback after each question</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Clock className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Time Limit</CardTitle>
                <CardDescription>Complete at your own pace</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm">
                There is no strict time limit for completing the quiz, but we recommend taking no more than 20 minutes.
                You can pause and resume the quiz if needed.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

