import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { supabase } from "../services/supabase";
import AnimatedArmsBackground from "../components/AnimatedArmsBackground";
import TermsModal from "../components/TermsModal";

export default function Login() {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignUp(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!acceptedTerms) {
      setError("Accept the Terms and Conditions to create an account.");
      return;
    }

    setLoading(true);
    try {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName.trim() },
        },
      });
      if (signUpError) throw signUpError;
      setSuccess("Account created. Check your email to confirm it, then sign in.");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="arms-login min-h-screen px-4 py-8 text-[#173B57] sm:px-8">
      <AnimatedArmsBackground />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col items-center justify-center gap-8 lg:flex-row lg:justify-center lg:gap-16">
        <div className="arms-login-logo-panel">
          <img
            src="/assets/arms-logo.png"
            alt=""
            className="arms-login-logo"
          />
          <div className="mt-4 text-center">
            <p className="text-2xl font-black tracking-[0.18em] text-[#263746]">ARMS</p>
            <p className="mt-1 text-sm font-semibold text-[#465B72]">Application Real-Time Monitoring System</p>
          </div>
        </div>

        <div className="w-full max-w-md rounded-[28px] border border-white/80 bg-white/95 p-8 shadow-[0_24px_80px_rgba(18,59,93,0.14)] backdrop-blur sm:p-10">
          <div className="mb-6">
            <h1 className="text-lg font-semibold text-[#123B5D]">
              Application Real-Time Monitoring System
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Teacher Console · Santiago National High School
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button type="button" onClick={() => { setMode("signin"); setError(""); setSuccess(""); }} className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${mode === "signin" ? "bg-white text-[#263746] shadow-sm" : "text-slate-500"}`}>
              Sign In
            </button>
            <button type="button" onClick={() => { setMode("signup"); setError(""); setSuccess(""); }} className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${mode === "signup" ? "bg-white text-[#263746] shadow-sm" : "text-slate-500"}`}>
              Create Account
            </button>
          </div>

          <form onSubmit={mode === "signin" ? handleLogin : handleSignUp} className="space-y-5">
            {mode === "signup" && (
              <div>
                <label className="mb-2 block text-sm font-medium text-[#173B57]">Full Name</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name" required className="input" />
              </div>
            )}
            <div>
              <label className="mb-2 block text-sm font-medium text-[#173B57]">
                Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required className="input pl-11" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#173B57]">
                Password
              </label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required className="input pl-11 pr-11" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1976D2]" aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {mode === "signup" && (
              <>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#173B57]">Confirm Password</label>
                  <input type={showPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your password" required className="input" />
                </div>
                <div className="flex items-start gap-3 text-sm text-slate-600">
                  <input
                    id="acceptedTerms"
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 h-4 w-4"
                    aria-label="I have read and agree to the ARMS Terms and Conditions"
                  />
                  <span>
                    I have read and agree to the{" "}
                    <button
                      type="button"
                      onClick={() => setShowTerms(true)}
                      className="font-medium text-[#1976D2] underline underline-offset-2 hover:text-[#123B5D]"
                    >
                      ARMS Terms and Conditions
                    </button>{" "}
                    and accept responsible use of the system.
                  </span>
                </div>
              </>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}
            {success && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="arms-button arms-button-primary w-full rounded-xl px-4 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (mode === "signin" ? "Signing in..." : "Creating account...") : (mode === "signin" ? "Sign In" : "Create Account")}
            </button>
          </form>
        </div>
      </div>
      {showTerms && <TermsModal onClose={() => setShowTerms(false)} />}
    </div>
  );
}
