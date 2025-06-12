import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Award, BarChart3, BookOpen, Clock, FileText } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-muted-foreground">Welcome back! Here&apos;s an overview of your certification progress.</p>
        </div>
        <Link href="/dashboard/quiz/start">
          <Button>
            <BookOpen className="mr-2 h-4 w-4" />
            Start New Quiz
          </Button>
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quizzes Completed</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Certificates Earned</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">+1 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-muted-foreground">+5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Renewal</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45 days</div>
            <p className="text-xs text-muted-foreground">FSSC 22000 Certification</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 min-w-0">
          <CardHeader>
            <CardTitle>Certification Progress</CardTitle>
            <CardDescription>Your progress towards completing all required certifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium">FSSC 22000 Fundamentals</span>
                </div>
                <span className="text-sm font-medium">Completed</span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium">Food Safety Management</span>
                </div>
                <span className="text-sm font-medium">Completed</span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                  <span className="text-sm font-medium">HACCP Principles</span>
                </div>
                <span className="text-sm font-medium">In Progress (75%)</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-gray-300"></div>
                  <span className="text-sm font-medium">Food Defense</span>
                </div>
                <span className="text-sm font-medium">Not Started</span>
              </div>
              <Progress value={0} className="h-2" />
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3 min-w-0">
          <CardHeader>
            <CardTitle>Recent Certifications</CardTitle>
            <CardDescription>Your recently earned certificates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Award className="h-10 w-10 text-primary" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">FSSC 22000 Fundamentals</p>
                  <p className="text-xs text-muted-foreground">Issued on March 15, 2025 • Valid for 1 year</p>
                </div>
                <Button variant="outline" size="sm" className="ml-auto">
                  <FileText className="mr-2 h-4 w-4" />
                  View
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <Award className="h-10 w-10 text-primary" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Food Safety Management</p>
                  <p className="text-xs text-muted-foreground">Issued on February 28, 2025 • Valid for 1 year</p>
                </div>
                <Button variant="outline" size="sm" className="ml-auto">
                  <FileText className="mr-2 h-4 w-4" />
                  View
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <Award className="h-10 w-10 text-primary" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">GMP Certification</p>
                  <p className="text-xs text-muted-foreground">Issued on January 10, 2025 • Valid for 1 year</p>
                </div>
                <Button variant="outline" size="sm" className="ml-auto">
                  <FileText className="mr-2 h-4 w-4" />
                  View
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
