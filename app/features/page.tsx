import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Footer } from "@/components/footer"
import { ClipboardCheck, Award, BarChart3, Shield, Users, FileText, CheckCircle } from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      icon: ClipboardCheck,
      title: "Quiz System",
      description:
        "Randomized multiple-choice questions with immediate feedback to test knowledge of food safety and quality standards.",
      details: [
        "10 questions per quiz session",
        "Randomized question selection",
        "Immediate feedback after each answer",
        "Detailed explanations for correct answers",
        "60% passing threshold",
      ],
    },
    {
      icon: Award,
      title: "Certification",
      description:
        "Automated certificate generation and delivery upon passing quizzes, providing official recognition of food safety knowledge.",
      details: [
        "PDF certificates generated instantly",
        "Email delivery of certificates",
        "Verification QR codes on certificates",
        "Certificate expiry tracking",
        "Renewal reminders",
      ],
    },
    {
      icon: BarChart3,
      title: "AI-Powered Analytics",
      description: "Advanced insights to identify knowledge gaps and improvement areas using artificial intelligence.",
      details: [
        "Department-specific performance analysis",
        "Knowledge gap identification",
        "Trend analysis over time",
        "Personalized improvement recommendations",
        "Comparative benchmarking",
      ],
    },
    {
      icon: Shield,
      title: "FSSC 22000 Compliance",
      description: "Ensure adherence to FSSC 22000 standards and regulations with comprehensive assessment tools.",
      details: [
        "Aligned with latest FSSC 22000 requirements",
        "Coverage of all key food safety domains",
        "Regular updates to match standard revisions",
        "Compliance tracking dashboard",
        "Gap analysis reporting",
      ],
    },
    {
      icon: Users,
      title: "Role-Based Access",
      description: "Separate interfaces for participants and administrators with appropriate permissions and views.",
      details: [
        "User role management",
        "Customizable permission sets",
        "Department-based grouping",
        "Organization hierarchy support",
        "Activity logging and audit trails",
      ],
    },
    {
      icon: FileText,
      title: "Comprehensive Reporting",
      description: "Exportable reports on success rates and areas for improvement to track progress over time.",
      details: [
        "PDF and Excel export options",
        "Scheduled report generation",
        "Custom report templates",
        "Visual data representation",
        "Filtering and sorting capabilities",
      ],
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/">
              <div className="flex items-center gap-2">
                <Image src="/logo.png" alt="FSQ Mastery Logo" className="h-8 w-8" width={32} height={32} />
                <span className="text-xl font-bold">FSQ Mastery</span>
              </div>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium">
              Home
            </Link>
            <Link href="/features" className="text-sm font-medium text-primary">
              Features
            </Link>
            <Link href="/about" className="text-sm font-medium">
              About
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/register">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Platform Features</h1>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Discover how FSQ Mastery helps food industry professionals ensure compliance with FSSC 22000 standards
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-950">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <CardTitle>{feature.title}</CardTitle>
                      <CardDescription className="mt-1.5">{feature.description}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {feature.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
                  Ready to Get Started?
                </h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Join FSQ Mastery today and elevate your food safety and quality management skills
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/register">
                  <Button size="lg" className="px-8">
                    Get Started
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="px-8">
                    Login
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
