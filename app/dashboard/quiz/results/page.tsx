"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Award, Download, Home, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/components/ui/use-toast"

export default function QuizResultsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const [isGeneratingCertificate, setIsGeneratingCertificate] = useState(false)
  const [certificateUrl, setCertificateUrl] = useState<string | null>(null)

  const score = Number.parseFloat(searchParams.get("score") || "0")
  const passed = searchParams.get("passed") === "true"

  useEffect(() => {
    if (passed && !certificateUrl) {
      // In a real app, we would generate the certificate here
      // For now, we'll just simulate it
      setTimeout(() => {
        setCertificateUrl("/certificate.pdf")
      }, 1000)
    }
  }, [passed, certificateUrl])

  const handleDownloadCertificate = () => {
    setIsGeneratingCertificate(true)
    // In a real app, we would download the certificate here
    // For now, we'll just simulate it
    setTimeout(() => {
      toast({
        title: "Certificate downloaded",
        description: "Your certificate has been downloaded successfully.",
      })
      setIsGeneratingCertificate(false)
    }, 2000)
  }

  const handleRetakeQuiz = () => {
    router.push("/dashboard/quiz/start")
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Quiz Results</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Score</CardTitle>
            <CardDescription>
              {passed ? "Congratulations! You passed the quiz." : "You did not pass the quiz. Try again."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="text-5xl font-bold">{Math.round(score)}%</div>
              <Progress
                value={score}
                className="h-3 w-full"
                indicatorClassName={passed ? "bg-green-500" : "bg-red-500"}
              />
              <div className="text-sm text-muted-foreground">Passing score: 60%</div>
            </div>

            <div className="rounded-lg border bg-card p-4">
              <div className="text-sm font-medium">Performance Summary</div>
              <div className="mt-2 grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">Questions</span>
                  <span className="font-medium">10</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">Correct Answers</span>
                  <span className="font-medium">{Math.round(score / 10)}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">Incorrect Answers</span>
                  <span className="font-medium">{10 - Math.round(score / 10)}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">Completion Time</span>
                  <span className="font-medium">12:45</span>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            {passed ? (
              <Button
                onClick={handleDownloadCertificate}
                disabled={isGeneratingCertificate || !certificateUrl}
                className="w-full"
              >
                {isGeneratingCertificate ? (
                  "Generating Certificate..."
                ) : (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    Download Certificate
                  </>
                )}
              </Button>
            ) : (
              <Button onClick={handleRetakeQuiz} className="w-full">
                <RefreshCw className="mr-2 h-4 w-4" />
                Retake Quiz
              </Button>
            )}
            <Button variant="outline" asChild className="w-full">
              <Link href="/dashboard">
                <Home className="mr-2 h-4 w-4" />
                Return to Dashboard
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          {passed && (
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <Award className="h-10 w-10 text-primary" />
                <div>
                  <CardTitle>Certificate Earned</CardTitle>
                  <CardDescription>Your achievement has been recognized</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border bg-card p-6 flex flex-col items-center justify-center space-y-4">
                  <div className="text-center space-y-2">
                    <div className="text-lg font-bold">FSSC 22000 Fundamentals</div>
                    <div className="text-sm text-muted-foreground">Issued on April 4, 2025 • Valid for 1 year</div>
                  </div>
                  <div className="w-full h-40 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                    <Award className="h-20 w-20 text-primary opacity-50" />
                  </div>
                  <div className="text-sm text-muted-foreground text-center">
                    This certificate verifies that you have successfully completed the FSSC 22000 Fundamentals quiz with
                    a score of {Math.round(score)}%.
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Improvement Areas</CardTitle>
              <CardDescription>Focus on these topics to improve your knowledge</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">HACCP Principles</span>
                    <span className="text-sm font-medium">Needs Review</span>
                  </div>
                  <Progress value={40} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Food Safety Management</span>
                    <span className="text-sm font-medium">Good</span>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Prerequisite Programs</span>
                    <span className="text-sm font-medium">Excellent</span>
                  </div>
                  <Progress value={90} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

