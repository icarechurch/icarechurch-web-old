import { Eye, EyeOff, Loader2, Lock, LogOut, User } from "lucide-react";
import { type FormEvent, useCallback, useEffect, useState } from "react";
import { useNavigate } from "@/shared/navigation";
import { toast } from "sonner";
import { profileService } from "@/domains/auth/api/profile.api";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { useProfileUpdater } from "@/domains/auth/hooks/useProfileUpdater";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Skeleton } from "@/shared/components/ui/skeleton";

export default function Profile() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { updateProfile, updatePassword, updatingProfile, updatingPassword } =
    useProfileUpdater(user?.id);

  const [fullName, setFullName] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const loadProfile = useCallback(async (userId: string) => {
    try {
      setLoadingProfile(true);
      const data = await profileService.getProfile(userId);
      if (data.full_name) {
        setFullName(data.full_name);
      }
    } catch {
      toast.error("Error loading user profile");
    } finally {
      setLoadingProfile(false);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }
    void loadProfile(user.id);
  }, [user, navigate, loadProfile]);

  const handleUpdateProfile = async (e: FormEvent) => {
    e.preventDefault();
    await updateProfile(fullName);
  };

  const handleUpdatePassword = async (e: FormEvent) => {
    e.preventDefault();
    await updatePassword(newPassword, confirmPassword, () => {
      setNewPassword("");
      setConfirmPassword("");
    });
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/");
      toast.success("Signed out successfully");
    } catch {
      toast.error("Error signing out");
    }
  };

  return (
    <Layout>
      <section className="border-border/70 border-b bg-church-cream py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
            Member Area
          </p>
          <h1 className="font-bold font-display text-3xl text-church-navy tracking-tight md:text-4xl">
            Account Settings
          </h1>
          <p className="mt-2 text-muted-foreground text-sm md:text-base">
            Manage your profile details, password, and active session.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {loadingProfile ? (
            <div className="space-y-6">
              <Skeleton className="h-64 w-full rounded-lg" />
              <Skeleton className="h-64 w-full rounded-lg" />
            </div>
          ) : (
            <div className="space-y-8">
              {/* Profile Information */}
              <div className="rounded-lg border border-border/80 bg-white p-7">
                <div className="mb-6 flex items-start justify-between gap-4 border-border/60 border-b pb-4">
                  <div>
                    <h2 className="font-bold font-display text-church-navy text-xl">
                      Profile Information
                    </h2>
                    <p className="mt-1 text-muted-foreground text-sm">
                      Update your personal information.
                    </p>
                  </div>
                  <User
                    aria-hidden="true"
                    className="h-5 w-5 text-church-orange"
                  />
                </div>

                <form className="space-y-5" onSubmit={handleUpdateProfile}>
                  <div className="space-y-1.5">
                    <Label
                      className="font-medium text-church-navy text-sm"
                      htmlFor="email"
                    >
                      Email
                    </Label>
                    <Input
                      className="bg-muted/60"
                      disabled
                      id="email"
                      value={user?.email || ""}
                    />
                    <p className="text-muted-foreground text-xs">
                      Email cannot be changed.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      className="font-medium text-church-navy text-sm"
                      htmlFor="fullName"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="fullName"
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      value={fullName}
                    />
                  </div>

                  <Button
                    className="h-10 rounded-md bg-church-navy px-6 font-medium text-white shadow-none hover:bg-church-navy/90"
                    disabled={updatingProfile}
                    type="submit"
                  >
                    {updatingProfile && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    <span>Update Profile</span>
                  </Button>
                </form>
              </div>

              {/* Password Update */}
              <div className="rounded-lg border border-border/80 bg-white p-7">
                <div className="mb-6 flex items-start justify-between gap-4 border-border/60 border-b pb-4">
                  <div>
                    <h2 className="font-bold font-display text-church-navy text-xl">
                      Security
                    </h2>
                    <p className="mt-1 text-muted-foreground text-sm">
                      Update your password to keep your account secure.
                    </p>
                  </div>
                  <Lock
                    aria-hidden="true"
                    className="h-5 w-5 text-church-orange"
                  />
                </div>

                <form className="space-y-5" onSubmit={handleUpdatePassword}>
                  <div className="space-y-1.5">
                    <Label
                      className="font-medium text-church-navy text-sm"
                      htmlFor="newPassword"
                    >
                      New Password
                    </Label>
                    <div className="relative">
                      <Input
                        className="pr-10"
                        id="newPassword"
                        minLength={6}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        type={showNewPassword ? "text" : "password"}
                        value={newPassword}
                      />
                      <button
                        aria-label={
                          showNewPassword
                            ? "Hide new password"
                            : "Show new password"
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
                    <Label
                      className="font-medium text-church-navy text-sm"
                      htmlFor="confirmPassword"
                    >
                      Confirm New Password
                    </Label>
                    <div className="relative">
                      <Input
                        className="pr-10"
                        id="confirmPassword"
                        minLength={6}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                      />
                      <button
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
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
                    className="h-10 rounded-md border-border px-6 font-medium hover:bg-church-cream"
                    disabled={updatingPassword}
                    type="submit"
                    variant="outline"
                  >
                    {updatingPassword && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    <span>Update Password</span>
                  </Button>
                </form>
              </div>

              {/* Account Actions */}
              <div className="flex flex-col justify-between gap-4 rounded-lg border border-destructive/25 bg-destructive/5 p-7 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-bold font-display text-destructive text-xl">
                    Account Actions
                  </h2>
                  <p className="mt-1 text-muted-foreground text-sm">
                    Sign out of your current session on this device.
                  </p>
                </div>
                <Button
                  className="h-10 shrink-0 rounded-md"
                  onClick={handleSignOut}
                  variant="destructive"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
