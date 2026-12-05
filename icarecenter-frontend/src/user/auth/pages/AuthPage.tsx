import { Eye, EyeOff } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { useNavigate } from "@/shared/navigation";
import { toast } from "sonner";
import { z } from "zod";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { supabase } from "@/infrastructure/supabase/client";
import { Layout } from "@/shared/components/layout/Layout";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";

const authSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type AuthMode = "login" | "signup" | "forgot_password";

export default function Auth() {
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const {
    signIn,
    signUp,
    user,
    isAdmin,
    isModerator,
    loading: authLoading,
  } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && !authLoading) {
      if (isAdmin) {
        navigate("/admin");
      } else if (isModerator) {
        navigate("/moderator");
      } else {
        navigate("/");
      }
    }
  }, [user, isAdmin, isModerator, authLoading, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (authMode === "forgot_password") {
        if (!email) {
          toast.error("Please enter your email");
          setLoading(false);
          return;
        }

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/update-password`,
        });

        if (error) {
          toast.error(error.message);
        } else {
          toast.success("Check your email for the password reset link");
          setAuthMode("login");
        }
      } else {
        const validation = authSchema.safeParse({ email, password });
        if (!validation.success) {
          toast.error(validation.error.issues[0].message);
          setLoading(false);
          return;
        }

        if (authMode === "login") {
          const { error } = await signIn(email, password);
          if (error) {
            if (error.message.includes("Invalid login credentials")) {
              toast.error("Invalid email or password");
            } else {
              toast.error(error.message);
            }
          } else {
            toast.success("Welcome back!");
          }
        } else {
          const { error } = await signUp(email, password);
          if (error) {
            if (error.message.includes("already registered")) {
              toast.error(
                "This email is already registered. Please sign in instead."
              );
            } else {
              toast.error(error.message);
            }
          } else {
            toast.success(
              "Account created! Please check your email to confirm your account."
            );
          }
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const getTitle = () => {
    switch (authMode) {
      case "login":
        return "Welcome Back";
      case "signup":
        return "Create Account";
      case "forgot_password":
        return "Reset Password";
    }
  };

  const getDescription = () => {
    switch (authMode) {
      case "login":
        return "Sign in to access your account";
      case "signup":
        return "Sign up to get started";
      case "forgot_password":
        return "Enter your email to receive a reset link";
    }
  };

  return (
    <Layout>
      <section className="flex min-h-[calc(100vh-4rem)] items-center bg-church-cream py-16 md:py-24">
        <div className="mx-auto w-full max-w-md px-4">
          <div className="rounded-lg border border-border/80 bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-7 border-border/70 border-b pb-5">
              <p className="mb-2 font-semibold text-church-orange text-xs uppercase tracking-[0.14em]">
                Account
              </p>
              <h1 className="font-bold font-display text-3xl text-church-navy">
                {getTitle()}
              </h1>
              <p className="mt-1.5 text-muted-foreground text-sm">
                {getDescription()}
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-1.5">
                <Label
                  className="font-medium text-church-navy text-sm"
                  htmlFor="auth-email"
                >
                  Email
                </Label>
                <Input
                  id="auth-email"
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  type="email"
                  value={email}
                />
              </div>

              {authMode !== "forgot_password" && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label
                      className="font-medium text-church-navy text-sm"
                      htmlFor="auth-password"
                    >
                      Password
                    </Label>
                    {authMode === "login" && (
                      <button
                        className="font-medium text-church-orange text-xs hover:underline"
                        onClick={() => setAuthMode("forgot_password")}
                        type="button"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Input
                      className="pr-10"
                      id="auth-password"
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
              )}

              <Button
                className="h-11 w-full rounded-md bg-church-navy font-medium text-white shadow-none hover:bg-church-navy/90"
                disabled={loading}
                type="submit"
              >
                {loading
                  ? "Please wait..."
                  : authMode === "login"
                    ? "Sign In"
                    : authMode === "signup"
                      ? "Sign Up"
                      : "Send Link"}
              </Button>
            </form>

            <div className="mt-6 border-border/70 border-t pt-5 text-center">
              {authMode === "login" && (
                <button
                  className="font-medium text-church-navy text-sm underline-offset-4 hover:text-church-orange hover:underline"
                  onClick={() => setAuthMode("signup")}
                  type="button"
                >
                  Don&apos;t have an account? Sign up
                </button>
              )}
              {authMode === "signup" && (
                <button
                  className="font-medium text-church-navy text-sm underline-offset-4 hover:text-church-orange hover:underline"
                  onClick={() => setAuthMode("login")}
                  type="button"
                >
                  Already have an account? Sign in
                </button>
              )}
              {authMode === "forgot_password" && (
                <button
                  className="font-medium text-church-navy text-sm underline-offset-4 hover:text-church-orange hover:underline"
                  onClick={() => setAuthMode("login")}
                  type="button"
                >
                  Back to Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
