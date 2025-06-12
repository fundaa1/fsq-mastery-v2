/**
 * TODO List for Profile Page:
 * 1. Implement user data fetching from backend
 * 2. Add form components for profile editing:
 *    - Name
 *    - Email
 *    - Profile picture upload
 *    - Password change
 *    - Preferences
 * 3. Add form validation and error handling
 * 4. Implement profile update API integration
 * 5. Add loading states during data fetching/updates
 * 6. Implement success/error notifications
 * 7. Add profile picture preview and cropping
 * 8. Add user activity history section
 * 9. Implement data persistence
 * 10. Add account deletion functionality
 */

import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
        <p className="text-muted-foreground">View and update your profile information.</p>
      </div>
      <div className="flex flex-col items-center justify-center h-64">
        <User className="h-12 w-12 text-primary mb-4" />
        <p className="text-lg text-gray-500 mb-4">Profile details will appear here.</p>
        <Button disabled>Edit Profile</Button>
      </div>
    </div>
  );
} 