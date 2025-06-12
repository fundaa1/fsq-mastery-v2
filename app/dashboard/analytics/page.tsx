import { Button } from "@/components/ui/button";
import { BarChart3 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Analytics</h2>
        <p className="text-muted-foreground">View analytics and insights from your quiz performance.</p>
      </div>
      <div className="flex flex-col items-center justify-center h-64">
        <BarChart3 className="h-12 w-12 text-primary mb-4" />
        <p className="text-lg text-gray-500 mb-4">No analytics data available yet.</p>
        <Button disabled>View Sample Analytics</Button>
      </div>
    </div>
  );
} 