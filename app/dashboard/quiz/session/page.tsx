"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { AlertCircle, CheckCircle, XCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// Mock quiz data
const mockQuizData = [
  {
    id: 1,
    question: "Which of the following is a key component of FSSC 22000?",
    options: ["ISO 9001 only", "ISO 22000 plus sector-specific PRPs", "HACCP only", "GMP only"],
    correctAnswer: 1,
    explanation: "FSSC 22000 is based on ISO 22000 plus sector-specific prerequisite programs (PRPs).",
  },
  {
    id: 2,
    question: "What does HACCP stand for?",
    options: [
      "Hazard Analysis and Critical Control Points",
      "Health Analysis and Contamination Control Process",
      "Hygiene Assessment and Cleanliness Control Program",
      "Hazard Assessment and Contamination Control Protocol",
    ],
    correctAnswer: 0,
    explanation: "HACCP stands for Hazard Analysis and Critical Control Points, a systematic approach to food safety.",
  },
  {
    id: 3,
    question: "Which of the following is NOT one of the 7 HACCP principles?",
    options: [
      "Conduct a hazard analysis",
      "Determine critical control points",
      "Implement quality management systems",
      "Establish monitoring procedures",
    ],
    correctAnswer: 2,
    explanation:
      "Implementing quality management systems is not one of the 7 HACCP principles. The 7 principles include: conduct a hazard analysis, determine CCPs, establish critical limits, establish monitoring procedures, establish corrective actions, establish verification procedures, and establish record-keeping procedures.",
  },
  {
    id: 4,
    question: "What is the purpose of a food safety management system?",
    options: [
      "To increase production efficiency",
      "To ensure food is safe for consumption",
      "To reduce food waste",
      "To improve food taste and quality",
    ],
    correctAnswer: 1,
    explanation:
      "The primary purpose of a food safety management system is to ensure that food is safe for consumption by preventing, reducing, or eliminating food safety hazards.",
  },
  {
    id: 5,
    question: "What is a prerequisite program (PRP) in food safety?",
    options: [
      "A program that must be completed before HACCP implementation",
      "Basic conditions and activities necessary to maintain a hygienic environment",
      "A program that focuses only on equipment maintenance",
      "A program that only applies to food processing facilities",
    ],
    correctAnswer: 1,
    explanation:
      "Prerequisite programs (PRPs) are the basic conditions and activities necessary to maintain a hygienic environment throughout the food chain suitable for the production, handling, and provision of safe end products.",
  },
  {
    id: 6,
    question: "What is the purpose of a traceability system in food safety?",
    options: [
      "To track employee attendance",
      "To follow the movement of food through production, processing, and distribution",
      "To monitor temperature only",
      "To track financial transactions",
    ],
    correctAnswer: 1,
    explanation:
      "A traceability system in food safety is designed to follow the movement of food through specified stages of production, processing, and distribution, allowing for rapid response in case of food safety incidents.",
  },
  {
    id: 7,
    question: "What is the temperature danger zone for food safety?",
    options: [
      "0°F to 32°F (-18°C to 0°C)",
      "32°F to 70°F (0°C to 21°C)",
      "41°F to 135°F (5°C to 57°C)",
      "135°F to 165°F (57°C to 74°C)",
    ],
    correctAnswer: 2,
    explanation:
      "The temperature danger zone is between 41°F and 135°F (5°C to 57°C), where bacteria multiply rapidly. Food should be kept out of this temperature range to prevent foodborne illness.",
  },
  {
    id: 8,
    question: "What is cross-contamination in food safety?",
    options: [
      "The transfer of harmful bacteria from one food to another",
      "The process of cooking food at high temperatures",
      "The process of freezing food to preserve it",
      "The process of cleaning food preparation surfaces",
    ],
    correctAnswer: 0,
    explanation:
      "Cross-contamination is the transfer of harmful bacteria or other microorganisms from one food to another via a non-food surface (cutting boards, utensils, countertops), or from raw food to cooked food.",
  },
  {
    id: 9,
    question: "Which of the following is an example of a chemical hazard in food safety?",
    options: ["Bacteria", "Pesticides", "Metal fragments", "Hair"],
    correctAnswer: 1,
    explanation:
      "Pesticides are an example of a chemical hazard in food safety. Chemical hazards include cleaning agents, pesticides, allergens, toxic metals, and chemicals that may be introduced during processing.",
  },
  {
    id: 10,
    question: "What is the purpose of an internal audit in a food safety management system?",
    options: [
      "To increase sales",
      "To verify compliance with the system's requirements",
      "To train new employees",
      "To develop new products",
    ],
    correctAnswer: 1,
    explanation:
      "The purpose of an internal audit in a food safety management system is to verify compliance with the system's requirements, identify areas for improvement, and ensure the system is effectively implemented and maintained.",
  },
]

export default function QuizSessionPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [timeRemaining, setTimeRemaining] = useState(1200) // 20 minutes in seconds
  const [isPaused, setIsPaused] = useState(false)

  const currentQuestion = mockQuizData[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / mockQuizData.length) * 100

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (!isPaused && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [isPaused, timeRemaining])

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`
  }

  const handleOptionSelect = (optionIndex: number) => {
    if (!isAnswered) {
      setSelectedOption(optionIndex)
    }
  }

  const handleSubmitAnswer = () => {
    if (selectedOption === null) {
      toast({
        variant: "destructive",
        title: "Selection required",
        description: "Please select an answer before submitting.",
      })
      return
    }

    setIsAnswered(true)
    const isCorrect = selectedOption === currentQuestion.correctAnswer
    if (isCorrect) {
      setScore((prev) => prev + 1)
    }

    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = selectedOption
    setAnswers(newAnswers)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < mockQuizData.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedOption(null)
      setIsAnswered(false)
    } else {
      // Quiz completed
      const finalScore = (score / mockQuizData.length) * 100
      const passed = finalScore >= 60

      // In a real app, we would save the quiz results here
      router.push(`/dashboard/quiz/results?score=${finalScore}&passed=${passed}`)
    }
  }

  const togglePause = () => {
    setIsPaused((prev) => !prev)
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-2xl font-bold">Quiz Session</h1>
        <div className="flex items-center gap-4 mt-2 md:mt-0">
          <Button variant="outline" onClick={togglePause}>
            {isPaused ? "Resume" : "Pause"}
          </Button>
          <div className="text-sm font-medium">Time: {formatTime(timeRemaining)}</div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">
            Question {currentQuestionIndex + 1} of {mockQuizData.length}
          </span>
          <span className="text-sm font-medium">
            Score: {score}/{currentQuestionIndex + (isAnswered ? 1 : 0)}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Question {currentQuestionIndex + 1}</CardTitle>
          <CardDescription>Select the best answer for the question below</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="text-lg font-medium">{currentQuestion.question}</div>
            <RadioGroup
              value={selectedOption?.toString()}
              onValueChange={(value) => handleOptionSelect(Number.parseInt(value))}
              className="space-y-3"
              disabled={isAnswered}
            >
              {currentQuestion.options.map((option, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-2 rounded-md border p-3 ${
                    isAnswered
                      ? index === currentQuestion.correctAnswer
                        ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                        : selectedOption === index
                          ? "border-red-500 bg-red-50 dark:bg-red-950/20"
                          : ""
                      : ""
                  }`}
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                  {isAnswered && index === currentQuestion.correctAnswer && (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  )}
                  {isAnswered && selectedOption === index && index !== currentQuestion.correctAnswer && (
                    <XCircle className="h-5 w-5 text-red-500" />
                  )}
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-stretch gap-4">
          {isAnswered ? (
            <>
              <Alert variant={selectedOption === currentQuestion.correctAnswer ? "default" : "destructive"}>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{selectedOption === currentQuestion.correctAnswer ? "Correct!" : "Incorrect"}</AlertTitle>
                <AlertDescription>{currentQuestion.explanation}</AlertDescription>
              </Alert>
              <Button onClick={handleNextQuestion}>
                {currentQuestionIndex < mockQuizData.length - 1 ? "Next Question" : "Finish Quiz"}
              </Button>
            </>
          ) : (
            <Button onClick={handleSubmitAnswer}>Submit Answer</Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}

