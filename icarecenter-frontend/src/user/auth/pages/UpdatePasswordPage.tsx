import { Eye, EyeOff, Loader2 } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { useNavigate } from "@/shared/navigation";
import { toast } from "sonner";
import { profileService } from "@/domains/auth/api/profile.api";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

export default function UpdatePassword() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const hash = window.location.hash;
    if (!(hash || user)) {
      navigate("/auth");
    }
  }, [user, navigate]);

  const handleUpdatePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);

    try {
      await profileService.updatePassword(password);
      toast.success("Password updated successfully!");
      navigate("/auth");
    } catch {
      toast.error("Failed to update password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <section className="flex min-h-[calc(100vh-4rem)] items-center bg-church-cream py-16 md:py-24">
        <div className="mx-auto w-full max-w-md px-4">
          <div className="rounded-lg border border-border/80 bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-7 border-border/70 border-b pb-5">
              <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                Security
              </p>
              <h1 className="font-bold font-display text-3xl text-church-navy">
                Set New Password
              </h1>
              <p className="mt-1.5 text-muted-foreground text-sm">
                Enter your new password below.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleUpdatePassword}>
              <div className="space-y-1.5">
                <Label
                  className="font-medium text-church-navy text-sm"
                  htmlFor="password"
                >
                  New Password
                </Label>
                <div className="relative">
                  <Input
                    className="pr-10"
                    id="password"
                    minLength={6}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                  />
                  <button
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                    type="button"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
              <Button
                className="h-11 w-full rounded-md bg-church-navy font-medium text-white shadow-none hover:bg-church-navy/90"
                disabled={loading}
                type="submit"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Update Password</span>
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}
