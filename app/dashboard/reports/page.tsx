import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Reports</h2>
        <p className="text-muted-foreground">View and download your quiz and certificate reports.</p>
      </div>
      <div className="flex flex-col items-center justify-center h-64">
        <FileText className="h-12 w-12 text-primary mb-4" />
        <p className="text-lg text-gray-500 mb-4">No reports available yet.</p>
        <Button disabled>Download Sample Report</Button>
      </div>
    </div>
  );
} 