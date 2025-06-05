import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShieldCheck, Award, BarChart3 } from "lucide-react"

export function HeroSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary">
                Food Safety & Quality Certification
              </h1>
              <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                Test your knowledge, earn certifications, and ensure compliance with FSSC 22000 standards.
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
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-[500px] aspect-square">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-teal-500 rounded-full blur-3xl opacity-20"></div>
              <div className="relative bg-white dark:bg-gray-900 border rounded-xl shadow-lg p-6 h-full flex flex-col justify-center">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <ShieldCheck className="h-10 w-10 text-primary mb-2" />
                    <h3 className="text-lg font-medium">Certification</h3>
                    <p className="text-sm text-center text-gray-500 dark:text-gray-400">
                      Earn industry-recognized certificates
                    </p>
                  </div>
                  <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <Award className="h-10 w-10 text-primary mb-2" />
                    <h3 className="text-lg font-medium">Compliance</h3>
                    <p className="text-sm text-center text-gray-500 dark:text-gray-400">Meet FSSC 22000 standards</p>
                  </div>
                  <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg col-span-2">
                    <BarChart3 className="h-10 w-10 text-primary mb-2" />
                    <h3 className="text-lg font-medium">AI Analytics</h3>
                    <p className="text-sm text-center text-gray-500 dark:text-gray-400">
                      Identify knowledge gaps with AI-powered insights
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

