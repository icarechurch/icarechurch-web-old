import { Eye, EyeOff, Loader2, Lock, User, UserCog } from "lucide-react";
import { useEffect, useState } from "react";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { profileService } from "@/domains/auth/api/profile.api";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { useProfileUpdater } from "@/domains/auth/hooks/useProfileUpdater";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

export function AdminProfile() {
  const { user, role } = useAuth();
  const [fullName, setFullName] = useState("");
  const { updateProfile, updatePassword, updatingProfile, updatingPassword } =
    useProfileUpdater(user?.id);

  // Password state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!user?.id) return;

    const loadProfile = async () => {
      try {
        const data = await profileService.getProfile(user.id);
        if (data.full_name) {
          setFullName(data.full_name);
        }
      } catch {
        // Profile fetch failed silently
      }
    };

    loadProfile();
  }, [user?.id]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile(fullName);
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePassword(newPassword, confirmPassword, () => {
      setNewPassword("");
      setConfirmPassword("");
    });
  };

  const initials = (fullName.trim() || user?.email?.split("@")[0] || "IC")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-full space-y-6 pb-6">
      <AdminPageHeader
        description="Manage your staff account details and security credentials."
        icon={UserCog}
        title="My Profile"
      />

      {/* Profile Summary Banner */}
      <Card className="border-border/70 shadow-xs">
        <CardContent className="flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center">
          <Avatar className="h-14 w-14 border-2 border-primary/20">
            <AvatarFallback className="bg-primary/10 font-bold font-display text-lg text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate font-display font-semibold text-lg">
                {fullName || "Church Staff"}
              </h3>
              {role && (
                <Badge
                  className="rounded-full border-primary/20 bg-primary/10 capitalize text-primary"
                  variant="outline"
                >
                  {role}
                </Badge>
              )}
            </div>
            <p className="truncate text-muted-foreground text-sm">
              {user?.email || ""}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border/70 shadow-xs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <User className="h-4 w-4 text-primary" />
              Profile Information
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Update your public display name.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleUpdateProfile}>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  className="bg-muted"
                  disabled
                  id="email"
                  value={user?.email || ""}
                />
                <p className="text-muted-foreground text-xs">
                  Email cannot be changed.
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your Name"
                  value={fullName}
                />
              </div>
              <Button
                className="w-full sm:w-auto"
                disabled={updatingProfile}
                type="submit"
              >
                {updatingProfile && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-border/70 shadow-xs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <Lock className="h-4 w-4 text-primary" />
              Security
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Update your password to keep your account secure.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleUpdatePassword}>
              <div className="space-y-1.5">
                <Label htmlFor="newPassword">New Password</Label>
                <div className="relative">
                  <Input
                    className="pr-10"
                    id="newPassword"
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                  />
                  <button
                    aria-label={
                      showNewPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    type="button"
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <div className="relative">
                  <Input
                    className="pr-10"
                    id="confirmPassword"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                  />
                  <button
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    type="button"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
              <Button
                className="w-full sm:w-auto"
                disabled={updatingPassword}
                type="submit"
              >
                {updatingPassword && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Update Password
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
