"use client"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";

const mockReports = [
  {
    id: "report-1",
    title: "Quiz Results: Food Safety Basics",
    date: "2024-06-01",
    type: "Quiz",
    summary: "Score: 85% | Passed",
  },
  {
    id: "report-2",
    title: "Certificate Download: FSSC 22000 Fundamentals",
    date: "2024-05-30",
    type: "Certificate",
    summary: "Certificate downloaded successfully.",
  },
  {
    id: "report-3",
    title: "Quiz Results: HACCP Principles",
    date: "2024-05-28",
    type: "Quiz",
    summary: "Score: 92% | Passed",
  },
];

export default function ReportsPage() {
  const [viewReport, setViewReport] = useState<typeof mockReports[0] | null>(null);

  const handleDownload = (report: typeof mockReports[0]) => {
    toast.success(`Download started for ${report.title}`);
    // TODO: Implement real download logic
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Reports</h2>
        <p className="text-muted-foreground">View and download your quiz and certificate reports.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockReports.map((report) => (
          <div key={report.id} className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 flex flex-col gap-2">
            <div className="text-lg font-semibold">{report.title}</div>
            <div className="text-xs text-muted-foreground mb-2">{report.date} | {report.type}</div>
            <div className="mb-4 text-gray-600">{report.summary}</div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => handleDownload(report)}>
                <FileText className="mr-2 h-4 w-4" />
                Download
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setViewReport(report)}>
                View
              </Button>
            </div>
          </div>
        ))}
      </div>
      <Dialog open={!!viewReport} onOpenChange={() => setViewReport(null)}>
        <DialogContent>
          <DialogTitle>Report Details</DialogTitle>
          <DialogDescription>
            {viewReport && (
              <div className="space-y-2">
                <div className="font-semibold">{viewReport.title}</div>
                <div>Date: {viewReport.date}</div>
                <div>Type: {viewReport.type}</div>
                <div>Summary: {viewReport.summary}</div>
                <div className="mt-4 text-muted-foreground text-sm">This is a placeholder for the full report preview or details.</div>
              </div>
            )}
          </DialogDescription>
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewReport(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
} 