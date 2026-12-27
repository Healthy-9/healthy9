
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  Loader2,
  ShieldCheck,
  CheckCircle2,
  ChevronLeft,
} from "lucide-react";
// import { authService } from "@/services/auth.service";
import { authService } from "@/services/auth.service";

type LoginMode = "password" | "otp";

export default function LoginForm() {
  const router = useRouter();

  const [mode, setMode] = useState<LoginMode>("password");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [otpEmail, setOtpEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateIdentifier = (value: string) => {
    const trimmed = value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^\+?[0-9]{10,15}$/;

    return (
      emailRegex.test(trimmed) ||
      mobileRegex.test(trimmed.replace(/[\s-]/g, ""))
    );
  };

  const handlePasswordLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    
    e.preventDefault();

    if (loading) return;
    
    setError("");
    setSuccess("");

    if (!identifier.trim()) {
      setError("Please enter your email or mobile number.");
      return;
    }

    if (!validateIdentifier(identifier)) {
      setError("Please enter a valid email or mobile number.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      const response = await authService.login({
        identifier: identifier.trim(),
        password,
      });

      if (!response.success) {
        throw new Error(response.message || "Login failed.");
      }

      setIdentifier("");
      setPassword("");
      setShowPassword(false);
      setError("");
      setSuccess("");

      // router.replace("/account");
      // router.refresh();
      window.location.replace("/account");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to login."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(otpEmail.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await authService.sendEmailOtp({
        email: otpEmail.trim(),
      });

      if (!response.success) {
        throw new Error(response.message || "Unable to send OTP.");
      }

      setOtpSent(true);
      setSuccess(response.message || "OTP sent to your email.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to send OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Please enter the valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await authService.verifyEmailOtp({
        email: otpEmail.trim(),
        otp: otp.trim(),
      });

      if (!response.success) {
        throw new Error(response.message || "OTP verification failed.");
      }

      // router.push("/account");
      // router.refresh();
      window.location.replace("/account");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "OTP verification failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (nextMode: LoginMode) => {
    setMode(nextMode);
    setError("");
    setSuccess("");
    setOtp("");
    setOtpSent(false);
  };

  return (
    <main className="min-h-screen bg-[#f8f8f4] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[1050px] grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-[0_15px_60px_rgba(0,0,0,0.07)]">

        {/* Left panel */}
        <div className="hidden lg:flex flex-col justify-between bg-[#065617] text-white p-12 relative overflow-hidden">
          <div className="absolute -right-24 -top-20 w-80 h-80 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-8 w-56 h-56 rounded-full border border-white/10" />
          <div className="absolute -left-20 -bottom-24 w-80 h-80 rounded-full bg-white/[0.04]" />

          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center">
              <span className="text-3xl font-bold tracking-tight">
                HEALTHY9
              </span>
            </Link>

            <div className="mt-24 max-w-sm">
              <p className="text-sm uppercase tracking-[0.2em] text-white/65 mb-5">
                Welcome back
              </p>

              <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight">
                Your daily routine starts here.
              </h1>

              <p className="text-white/75 leading-7 mt-6">
                Sign in to manage your orders, track deliveries
                and keep your HEALTHY9 essentials in one place.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-sm text-white/75">
            <ShieldCheck size={20} />
            <span>Your account. Your information. Secure access.</span>
          </div>
        </div>

        {/* Right panel */}
        <div className="px-6 py-10 sm:px-12 sm:py-14 lg:px-14">

          <Link
            href="/"
            className="lg:hidden text-2xl font-bold tracking-tight text-[#065617]"
          >
            HEALTHY9
          </Link>

          <div className="mt-8 lg:mt-5">
            <p className="text-sm font-medium text-[#065617]">
              YOUR HEALTHY9 ACCOUNT
            </p>

            <h2 className="text-3xl font-semibold text-[#252b27] mt-3 tracking-tight">
              {mode === "password" ? "Welcome back" : "Login with email"}
            </h2>

            <p className="text-sm text-[#777e78] mt-2 leading-6">
              {mode === "password"
                ? "Enter your details to access your account."
                : "Get a one-time password sent directly to your email."}
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Success message */}
          {success && (
            <div
              role="status"
              className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 flex gap-2 items-start"
            >
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
              {success}
            </div>
          )}

          {/* Password login */}
          {mode === "password" && (
            <form onSubmit={handlePasswordLogin} className="mt-8 space-y-5">

              <div>
                <label className="block text-sm font-medium text-[#252b27] mb-2">
                  Mobile number or email
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929992]"
                  />

                  <input
                    type="text"
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Enter mobile number or email"
                    className="w-full h-14 pl-12 pr-4 rounded-xl border border-[#e3e7e1] bg-white text-[#252b27] placeholder:text-[#a1a7a1] outline-none focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 transition"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-[#252b27]">
                    Password
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-sm font-medium text-[#065617] hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929992]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full h-14 pl-12 pr-12 rounded-xl border border-[#e3e7e1] bg-white text-[#252b27] placeholder:text-[#a1a7a1] outline-none focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#929992] hover:text-[#252b27]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 rounded-xl bg-[#065617] hover:bg-[#044512] text-white font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Email OTP login */}
          {mode === "otp" && (
            <div className="mt-8">
              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-[#252b27] mb-2">
                      Email address
                    </label>

                    <div className="relative">
                      <Mail
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929992]"
                      />

                      <input
                        type="email"
                        autoComplete="email"
                        value={otpEmail}
                        onChange={(e) => setOtpEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full h-14 pl-12 pr-4 rounded-xl border border-[#e3e7e1] bg-white text-[#252b27] placeholder:text-[#a1a7a1] outline-none focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 transition"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-14 rounded-xl bg-[#065617] hover:bg-[#044512] text-white font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={19} className="animate-spin" />
                        Sending OTP...
                      </>
                    ) : (
                      <>
                        Send OTP
                        <ArrowRight size={19} />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-[#252b27] mb-2">
                      Enter 6-digit OTP
                    </label>

                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                      placeholder="000000"
                      className="w-full h-14 px-4 rounded-xl border border-[#e3e7e1] bg-white text-center text-xl tracking-[0.5em] font-semibold text-[#252b27] outline-none focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 transition"
                    />

                    <p className="text-xs text-[#777e78] mt-3">
                      Enter the OTP sent to {otpEmail}.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-14 rounded-xl bg-[#065617] hover:bg-[#044512] text-white font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={19} className="animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        Verify & Sign In
                        <ArrowRight size={19} />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtp("");
                      setError("");
                      setSuccess("");
                    }}
                    className="w-full text-sm text-[#065617] font-medium hover:underline"
                  >
                    Change email address
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Alternative login */}
          <div className="mt-7">
            <div className="relative flex items-center">
              <div className="flex-1 border-t border-[#e8ebe6]" />
              <span className="px-4 text-xs text-[#929992]">
                OR CONTINUE WITH
              </span>
              <div className="flex-1 border-t border-[#e8ebe6]" />
            </div>

            <button
              type="button"
              onClick={() => authService.startGoogleLogin()}
              className="mt-6 w-full h-14 rounded-xl border border-[#e3e7e1] hover:bg-[#f8f8f4] text-[#252b27] font-medium flex items-center justify-center gap-3 transition"
            >
              <svg viewBox="0 0 48 48" className="w-5 h-5" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.47-4.73 7.16l7.26 5.64c4.24-3.91 6.51-9.67 6.51-17.27Z" />
                <path fill="#FBBC05" d="M10.54 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z" />
                <path fill="#34A853" d="M24 48c6.47 0 11.91-2.13 15.87-5.82l-7.26-5.64c-2.01 1.35-4.58 2.15-8.61 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
              </svg>
              Continue with Google
            </button>

            <button
              type="button"
              onClick={() =>
                switchMode(mode === "password" ? "otp" : "password")
              }
              className="mt-3 w-full h-14 rounded-xl border border-[#e3e7e1] hover:bg-[#f8f8f4] text-[#252b27] font-medium flex items-center justify-center gap-2 transition"
            >
              {mode === "password" ? (
                <>
                  <Mail size={18} />
                  Login with Email OTP
                </>
              ) : (
                <>
                  <ChevronLeft size={18} />
                  Back to password login
                </>
              )}
            </button>
          </div>

          {/* Register */}
          <p className="text-center text-sm text-[#777e78] mt-8">
            New to HEALTHY9?{" "}
            <Link
              href="/register"
              className="text-[#065617] font-semibold hover:underline"
            >
              Create an account
            </Link>
          </p>

          <p className="text-center text-xs text-[#a1a7a1] mt-8 leading-5">
            By continuing, you agree to HEALTHY9's{" "}
            <Link href="/terms" className="underline hover:text-[#065617]">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="underline hover:text-[#065617]">
              Privacy Policy
            </Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
