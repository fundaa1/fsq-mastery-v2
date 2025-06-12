import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">Manage your account and application settings.</p>
      </div>
      <div className="flex flex-col items-center justify-center h-64">
        <Settings className="h-12 w-12 text-primary mb-4" />
        <p className="text-lg text-gray-500 mb-4">Settings options will appear here.</p>
        <Button disabled>Update Settings</Button>
      </div>
    </div>
  );
} 