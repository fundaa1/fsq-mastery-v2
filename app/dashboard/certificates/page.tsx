import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Award } from "lucide-react";

const certificates = [
  {
    id: "cert-1",
    title: "FSSC 22000 Fundamentals",
    issued: "March 15, 2025",
    valid: "March 15, 2026",
    status: "Active",
  },
  {
    id: "cert-2",
    title: "Food Safety Management",
    issued: "February 28, 2025",
    valid: "February 28, 2026",
    status: "Active",
  },
  {
    id: "cert-3",
    title: "GMP Certification",
    issued: "January 10, 2025",
    valid: "January 10, 2026",
    status: "Active",
  },
];

export default function CertificatesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Certificates</h2>
        <p className="text-muted-foreground">View and download your earned certificates.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert) => (
          <Card key={cert.id}>
            <CardHeader className="flex flex-row items-center gap-4">
              <Award className="h-10 w-10 text-primary" />
              <div>
                <CardTitle>{cert.title}</CardTitle>
                <CardDescription>
                  Issued: {cert.issued} <br />
                  Valid until: {cert.valid}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <FileText className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
              <span className="ml-auto text-xs text-green-600 font-medium">{cert.status}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
} 