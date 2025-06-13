"use client"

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

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { User as UserIcon, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";

interface MockUser {
  name: string;
  email: string;
  profilePicture: string;
}

type Preferences = { notifications: boolean; theme: string };

// API abstraction for profile actions
async function fetchUserProfile() {
  // TODO: Replace with real API call
  return new Promise<MockUser>((resolve) => {
    setTimeout(() => {
      resolve({
        name: "Jane Doe",
        email: "jane.doe@example.com",
        profilePicture: "https://randomuser.me/api/portraits/women/44.jpg",
      });
    }, 800);
  });
}
async function saveUserProfile(data: MockUser, preferences: Preferences) {
  // TODO: Replace with real API call
  return new Promise<void>((resolve) => setTimeout(resolve, 1000));
}
async function changeUserPassword(current: string, newPassword: string) {
  // TODO: Replace with real API call
  return new Promise<void>((resolve) => setTimeout(resolve, 1000));
}
async function deleteUserAccount() {
  // TODO: Replace with real API call
  return new Promise<void>((resolve) => setTimeout(resolve, 1000));
}

export default function ProfilePage() {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", profilePicture: "" });
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>({ notifications: true, theme: "system" });
  const [saving, setSaving] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const mockActivity = [
    { id: 1, action: "Logged in", date: "2024-06-01 09:00" },
    { id: 2, action: "Completed quiz: Food Safety Basics", date: "2024-05-30 15:22" },
    { id: 3, action: "Updated profile", date: "2024-05-28 18:10" },
  ];

  useEffect(() => {
    fetchUserProfile().then((mock) => {
      setUser(mock);
      setForm({ name: mock.name, email: mock.email, profilePicture: mock.profilePicture });
      setPreview(null);
      setPreferences({ notifications: true, theme: "system" });
      setLoading(false);
    });
  }, []);

  const handleEdit = () => setEditing(true);
  const handleCancel = () => {
    if (user) setForm({ name: user.name, email: user.email, profilePicture: user.profilePicture });
    setPreview(null);
    setEditing(false);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };
  const validateProfile = () => {
    if (!form.name.trim()) return 'Name is required.';
    if (!form.email.trim()) return 'Email is required.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return 'Invalid email address.';
    return null;
  };
  const handlePrefChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, type } = e.target;
    if (type === "checkbox") {
      setPreferences((p) => ({ ...p, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setPreferences((p) => ({ ...p, [name]: (e.target as HTMLSelectElement).value }));
    }
  };
  const handleSave = async () => {
    const error = validateProfile();
    if (error) {
      setFormError(error);
      toast.error(error);
      return;
    }
    setFormError(null);
    setSaving(true);
    await saveUserProfile({ ...form, profilePicture: preview || form.profilePicture }, preferences);
    if (user) setUser({ ...user, ...form, profilePicture: preview || form.profilePicture });
    setEditing(false);
    setPreview(null);
    setSaving(false);
    toast.success("Profile updated successfully!");
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setForm((f) => ({ ...f, profilePicture: file.name }));
      };
      reader.readAsDataURL(file);
    }
  };
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };
  const validatePassword = () => {
    if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) return 'All password fields are required.';
    if (passwordForm.new !== passwordForm.confirm) return 'New passwords do not match.';
    if (passwordForm.new.length < 6) return 'New password must be at least 6 characters.';
    return null;
  };
  const handlePasswordSave = async () => {
    const error = validatePassword();
    if (error) {
      setPasswordError(error);
      toast.error(error);
      return;
    }
    setPasswordError(null);
    setPasswordSaving(true);
    await changeUserPassword(passwordForm.current, passwordForm.new);
    setPasswordForm({ current: '', new: '', confirm: '' });
    setShowPasswordFields(false);
    setPasswordSaving(false);
    toast.success("Password changed successfully!");
  };
  const handlePasswordCancel = () => {
    setPasswordForm({ current: '', new: '', confirm: '' });
    setShowPasswordFields(false);
  };
  const handleDeleteAccount = async () => {
    setDeleting(true);
    await deleteUserAccount();
    setUser(null);
    setShowDeleteDialog(false);
    setEditing(false);
    setDeleting(false);
    toast.success("Account deleted successfully.");
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
        <p className="text-muted-foreground">View and update your profile information.</p>
      </div>
      <div className="flex flex-col items-center justify-center h-64">
        {loading ? (
          <p className="text-lg text-gray-500 mb-4">Loading profile...</p>
        ) : user ? (
          <>
            <div className="relative mb-4">
              <img
                src={preview || form.profilePicture || user.profilePicture}
                alt="Profile"
                className="rounded-full h-20 w-20 object-cover border"
              />
              {editing && (
                <>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                    data-testid="profile-picture-input"
                  />
                  <Button
                    type="button"
                    size="sm"
                    className="absolute bottom-0 right-0 text-xs px-2 py-1"
                    onClick={triggerFileInput}
                  >
                    Change
                  </Button>
                </>
              )}
            </div>
            {editing ? (
              <>
                {formError && <div className="text-red-600 mb-2">{formError}</div>}
                <input
                  className="mb-2 px-3 py-2 border rounded w-64"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Name"
                  aria-label="Name"
                />
                <input
                  className="mb-4 px-3 py-2 border rounded w-64"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  aria-label="Email"
                />
                <Button
                  type="button"
                  variant="outline"
                  className="mb-4"
                  onClick={() => setShowPasswordFields((v) => !v)}
                >
                  {showPasswordFields ? 'Cancel Password Change' : 'Change Password'}
                </Button>
                {showPasswordFields && (
                  <div className="mb-4 w-64 flex flex-col gap-2">
                    {passwordError && <div className="text-red-600 mb-2">{passwordError}</div>}
                    <input
                      type="password"
                      name="current"
                      value={passwordForm.current}
                      onChange={handlePasswordChange}
                      placeholder="Current Password"
                      aria-label="Current Password"
                      className="px-3 py-2 border rounded"
                    />
                    <input
                      type="password"
                      name="new"
                      value={passwordForm.new}
                      onChange={handlePasswordChange}
                      placeholder="New Password"
                      aria-label="New Password"
                      className="px-3 py-2 border rounded"
                    />
                    <input
                      type="password"
                      name="confirm"
                      value={passwordForm.confirm}
                      onChange={handlePasswordChange}
                      placeholder="Confirm New Password"
                      aria-label="Confirm New Password"
                      className="px-3 py-2 border rounded"
                    />
                    <div className="flex gap-2 mt-2">
                      <Button type="button" onClick={handlePasswordSave} disabled={passwordSaving}>
                        {passwordSaving ? <Loader2 className="animate-spin h-4 w-4 mr-2 inline" /> : null}
                        Save Password
                      </Button>
                      <Button type="button" variant="outline" onClick={handlePasswordCancel}>Cancel</Button>
                    </div>
                  </div>
                )}
                <div className="mb-4 w-64 flex flex-col gap-2 p-4 border rounded bg-muted/20">
                  <div className="font-semibold mb-2">Preferences</div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="notifications"
                      checked={preferences.notifications}
                      onChange={handlePrefChange}
                    />
                    Enable notifications
                  </label>
                  <label className="flex items-center gap-2">
                    Theme:
                    <select
                      name="theme"
                      value={preferences.theme}
                      onChange={handlePrefChange}
                      className="border rounded px-2 py-1"
                    >
                      <option value="system">System</option>
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                    </select>
                  </label>
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  className="mt-8"
                  onClick={() => setShowDeleteDialog(true)}
                >
                  Delete Account
                </Button>
                <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                  <DialogContent>
                    <DialogTitle>Delete Account</DialogTitle>
                    <DialogDescription>
                      Are you sure you want to delete your account? This action cannot be undone.
                    </DialogDescription>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
                      <Button variant="destructive" onClick={handleDeleteAccount} disabled={deleting}>
                        {deleting ? <Loader2 className="animate-spin h-4 w-4 mr-2 inline" /> : null}
                        Delete
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <div className="flex gap-2">
                  <Button onClick={handleSave} disabled={saving}>
                    {saving ? <Loader2 className="animate-spin h-4 w-4 mr-2 inline" /> : null}
                    Save
                  </Button>
                  <Button variant="outline" onClick={handleCancel}>Cancel</Button>
                </div>
              </>
            ) : (
              <>
                <div className="mb-2 text-xl font-semibold">{user.name}</div>
                <div className="mb-4 text-gray-600">{user.email}</div>
                <Button onClick={handleEdit}>Edit Profile</Button>
              </>
            )}
          </>
        ) : (
          <UserIcon className="h-12 w-12 text-primary mb-4" />
        )}
      </div>
      {!editing && user && (
        <div className="mt-10 w-full max-w-xl mx-auto">
          <div className="font-semibold mb-2">Recent Activity</div>
          <ul className="divide-y divide-border bg-muted/20 rounded border">
            {mockActivity.map((item) => (
              <li key={item.id} className="flex justify-between px-4 py-2 text-sm">
                <span>{item.action}</span>
                <span className="text-muted-foreground">{item.date}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
} 