import { ClipboardCheck, Award, BarChart3, Shield, Users, FileText } from "lucide-react"

export function FeatureSection() {
  const features = [
    {
      icon: ClipboardCheck,
      title: "Quiz System",
      description: "Randomized multiple-choice questions with immediate feedback",
    },
    {
      icon: Award,
      title: "Certification",
      description: "Automated certificate generation and delivery upon passing",
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "AI-powered insights to identify knowledge gaps and improvement areas",
    },
    {
      icon: Shield,
      title: "Compliance",
      description: "Ensure adherence to FSSC 22000 standards and regulations",
    },
    {
      icon: Users,
      title: "Role-Based Access",
      description: "Separate interfaces for participants and administrators",
    },
    {
      icon: FileText,
      title: "Reporting",
      description: "Exportable reports on success rates and areas for improvement",
    },
  ]

  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-950">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">Key Features</h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
              FSQ Mastery provides a comprehensive platform for food safety and quality certification
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center space-y-2 rounded-lg border p-6 shadow-sm">
              <feature.icon className="h-12 w-12 text-primary" />
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-center text-gray-500 dark:text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

