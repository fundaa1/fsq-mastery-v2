import { NextResponse } from "next/server"
import { generateCertificatePdf } from "@/lib/certificate-generator"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const quizId = params.id

    // In a real app, we would fetch quiz and user data from the database
    const quizData = {
      id: quizId,
      userId: "user-123",
      userName: "John Doe",
      category: "FSSC 22000 Fundamentals",
      score: 85,
      completedAt: new Date().toISOString(),
    }

    // Generate PDF certificate
    const pdfBuffer = await generateCertificatePdf(quizData)

    // Set appropriate headers for PDF download
    const headers = new Headers()
    headers.set("Content-Type", "application/pdf")
    headers.set("Content-Disposition", `attachment; filename="certificate-${quizId}.pdf"`)

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers,
    })
  } catch (error) {
    console.error("Error generating certificate:", error)
    return NextResponse.json({ error: "Failed to generate certificate" }, { status: 500 })
  }
}

