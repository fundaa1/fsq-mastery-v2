"use client"
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Award } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";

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
  const [viewCert, setViewCert] = useState<typeof certificates[0] | null>(null);

  const handleDownload = (cert: typeof certificates[0]) => {
    toast.success(`Download started for ${cert.title}`);
    // TODO: Implement real download logic
  };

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
              <Button variant="outline" size="sm" onClick={() => handleDownload(cert)}>
                <FileText className="mr-2 h-4 w-4" />
                Download PDF
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setViewCert(cert)}>
                View
              </Button>
              <span className="ml-auto text-xs text-green-600 font-medium">{cert.status}</span>
            </CardContent>
          </Card>
        ))}
      </div>
      <Dialog open={!!viewCert} onOpenChange={() => setViewCert(null)}>
        <DialogContent>
          <DialogTitle>Certificate Details</DialogTitle>
          <DialogDescription>
            {viewCert && (
              <div className="space-y-2">
                <div className="font-semibold">{viewCert.title}</div>
                <div>Issued: {viewCert.issued}</div>
                <div>Valid until: {viewCert.valid}</div>
                <div>Status: {viewCert.status}</div>
                <div className="mt-4 text-muted-foreground text-sm">This is a placeholder for the certificate preview or details.</div>
              </div>
            )}
          </DialogDescription>
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewCert(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
} 