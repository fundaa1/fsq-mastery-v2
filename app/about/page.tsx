import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Footer } from "@/components/footer"
import { Shield, Users, Award, BookOpen, Globe, Building } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Food Safety Director",
      bio: "With over 15 years of experience in food safety management, Dr. Johnson leads our certification program development.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Michael Chen",
      role: "Technical Lead",
      bio: "Michael brings 10+ years of software development expertise, specializing in educational technology platforms.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Elena Rodriguez",
      role: "FSSC 22000 Specialist",
      bio: "A certified FSSC 22000 auditor with extensive industry experience across food manufacturing sectors.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "James Wilson",
      role: "Learning Experience Designer",
      bio: "James specializes in creating engaging educational content that maximizes knowledge retention and application.",
      image: "/placeholder.svg?height=200&width=200",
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
            <Link href="/features" className="text-sm font-medium">
              Features
            </Link>
            <Link href="/about" className="text-sm font-medium text-primary">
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
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">About FSQ Mastery</h1>
                  <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                    Our mission is to elevate food safety standards through accessible, engaging certification.
                  </p>
                </div>
                <div className="space-y-4 text-gray-500 dark:text-gray-400">
                  <p>
                    FSQ Mastery was founded in 2023 by a team of food safety experts and technology specialists with a
                    shared vision: to make food safety certification more accessible, engaging, and effective.
                  </p>
                  <p>
                    We recognized that traditional certification methods often fail to engage learners and don't
                    effectively identify knowledge gaps. Our platform addresses these challenges through interactive
                    quizzes, immediate feedback, and AI-powered analytics.
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-primary/10 p-6 flex flex-col items-center text-center">
                    <Shield className="h-10 w-10 text-primary mb-2" />
                    <h3 className="font-medium">FSSC 22000 Compliant</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Fully aligned with international standards
                    </p>
                  </Card>
                  <Card className="bg-primary/10 p-6 flex flex-col items-center text-center">
                    <Users className="h-10 w-10 text-primary mb-2" />
                    <h3 className="font-medium">5,000+ Users</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Food safety professionals worldwide</p>
                  </Card>
                  <Card className="bg-primary/10 p-6 flex flex-col items-center text-center">
                    <Award className="h-10 w-10 text-primary mb-2" />
                    <h3 className="font-medium">10,000+ Certifications</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Issued to industry professionals</p>
                  </Card>
                  <Card className="bg-primary/10 p-6 flex flex-col items-center text-center">
                    <BookOpen className="h-10 w-10 text-primary mb-2" />
                    <h3 className="font-medium">500+ Questions</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Covering all aspects of food safety</p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-950">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-primary">Our Values</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  The principles that guide our platform and approach
                </p>
              </div>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="p-6">
                <CardContent className="p-0 space-y-4">
                  <div className="bg-primary/10 p-3 rounded-full w-fit">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Excellence</h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    We are committed to the highest standards in both food safety education and platform development,
                    continuously improving our offerings based on industry feedback and technological advancements.
                  </p>
                </CardContent>
              </Card>
              <Card className="p-6">
                <CardContent className="p-0 space-y-4">
                  <div className="bg-primary/10 p-3 rounded-full w-fit">
                    <Globe className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Accessibility</h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    We believe food safety education should be accessible to all food industry professionals, regardless
                    of location or resources, which is why we&apos;ve designed our platform to be intuitive and
                    user-friendly.
                  </p>
                </CardContent>
              </Card>
              <Card className="p-6">
                <CardContent className="p-0 space-y-4">
                  <div className="bg-primary/10 p-3 rounded-full w-fit">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Integrity</h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    We maintain the highest level of integrity in our certification process, ensuring that our
                    assessments accurately measure knowledge and competence in food safety and quality management.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-primary">Our Team</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  The experts behind FSQ Mastery
                </p>
              </div>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member, index) => (
                <Card key={index} className="overflow-hidden">
                  <div className="aspect-square w-full">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="object-cover w-full h-full"
                      width={200}
                      height={200}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg">{member.name}</h3>
                    <p className="text-primary font-medium">{member.role}</p>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-950">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
                  Join Our Community
                </h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Become part of a growing network of food safety professionals
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/register">
                  <Button size="lg" className="px-8">
                    Get Started
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="px-8">
                    Contact Us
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
