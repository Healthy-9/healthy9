
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { authService } from "@/services/auth.service";

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "+44",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (error) setError("");
  };

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const mobile = form.mobile.replace(/[\s()-]/g, "");

    // Name validation
    if (name.length < 2 || name.length > 100) {
      setError("Please enter a valid full name.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Mobile validation
    if (!/^\+[1-9]\d{7,14}$/.test(mobile)) {
      setError("Please enter a valid mobile number with country code.");
      return;
    }

    // Password validation
    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (
      !/[A-Z]/.test(form.password) ||
      !/[a-z]/.test(form.password) ||
      !/[0-9]/.test(form.password)
    ) {
      setError(
        "Password must include uppercase, lowercase and a number."
      );
      return;
    }

    // Confirm password validation
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Terms validation
    if (!acceptedTerms) {
      setError("Please accept the Terms and Conditions.");
      return;
    }
    try {
      setLoading(true);
      
      // Registration API
      const response = await authService.register({
        name,
        email,
        mobile,
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      
      if (!response.success) {
        throw new Error(response.message || "Registration failed.");
      }
      
      // Registration successful
      setSuccess(
        response.message || "Account created successfully. Please login."
      );
      
      // Reset form
      setForm({
        name: "",
        email: "",
        mobile: "+44",
        password: "",
        confirmPassword: "",
      });
      
      setAcceptedTerms(false);
    } catch (err) {
      setError(
        err instanceof Error
        ? err.message
        : "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
    // console.log("dfljsfhslh")
  };

  return (
    <main className="min-h-screen bg-[#f8f8f4] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[1050px] grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-[0_15px_60px_rgba(0,0,0,0.07)]">

        {/* Left Branding Panel */}
        <section className="hidden lg:flex flex-col justify-between bg-[#065617] text-white p-12 relative overflow-hidden">
          <div className="absolute -right-24 -top-20 w-80 h-80 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-8 w-56 h-56 rounded-full border border-white/10" />
          <div className="absolute -left-20 -bottom-24 w-80 h-80 rounded-full bg-white/[0.04]" />

          <div className="relative z-10">
            <Link href="/" className="text-3xl font-bold tracking-tight">
              HEALTHY9
            </Link>

            <div className="mt-24 max-w-sm">
              <p className="text-sm uppercase tracking-[0.2em] text-white/65 mb-5">
                Join HEALTHY9
              </p>

              <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight">
                A simpler way to manage your routine.
              </h1>

              <p className="text-white/75 leading-7 mt-6">
                Create your account to manage orders, track deliveries
                and keep your HEALTHY9 essentials together.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-sm text-white/75">
            <ShieldCheck size={20} />
            <span>Your account. Your information. Secure access.</span>
          </div>
        </section>

        {/* Right Form Panel */}
        <section className="px-6 py-9 sm:px-12 sm:py-12 lg:px-14">

          <Link
            href="/"
            className="lg:hidden text-2xl font-bold text-[#065617]"
          >
            HEALTHY9
          </Link>

          <div className="mt-7 lg:mt-2">
            <p className="text-sm font-medium text-[#065617]">
              CREATE YOUR ACCOUNT
            </p>

            <h2 className="text-3xl font-semibold text-[#252b27] mt-3 tracking-tight">
              Get started
            </h2>

            <p className="text-sm text-[#777e78] mt-2">
              Enter your details to create your HEALTHY9 account.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div
              role="status"
              className="mt-5 rounded-xl border border-green-200 bg-green-50 px-4 py-4 text-sm text-green-800"
            >
              <div className="flex items-start gap-2">
                <CheckCircle2 size={19} className="shrink-0 mt-0.5" />

                <div>
                  <p className="font-medium">{success}</p>

                  <p className="mt-1 text-green-700">
                    Your account has been created successfully.
                  </p>

                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1 mt-3 font-semibold text-[#065617] hover:underline"
                  >
                    Continue to Login
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Registration Form */}
          {!success && (
            <form onSubmit={handleRegister} className="mt-7 space-y-4">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-[#252b27] mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929992]"
                  />

                  <input
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={form.name}
                    disabled={loading}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full h-14 pl-12 pr-4 rounded-xl border border-[#e3e7e1] outline-none focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 text-[#252b27] placeholder:text-[#a1a7a1] disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-[#252b27] mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929992]"
                  />

                  <input
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    disabled={loading}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full h-14 pl-12 pr-4 rounded-xl border border-[#e3e7e1] outline-none focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 text-[#252b27] placeholder:text-[#a1a7a1] disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-sm font-medium text-[#252b27] mb-2">
                  Mobile Number <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Phone
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929992]"
                  />

                  <input
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.mobile}
                    disabled={loading}
                    onChange={(e) => updateField("mobile", e.target.value)}
                    placeholder="+44 7700 900000"
                    className="w-full h-14 pl-12 pr-4 rounded-xl border border-[#e3e7e1] outline-none focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 text-[#252b27] placeholder:text-[#a1a7a1] disabled:opacity-60"
                  />
                </div>

                <p className="text-xs text-[#929992] mt-2">
                  Include your country code. We use this number for delivery contact.
                </p>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-[#252b27] mb-2">
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929992]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={form.password}
                    disabled={loading}
                    onChange={(e) => updateField("password", e.target.value)}
                    placeholder="Create a password"
                    className="w-full h-14 pl-12 pr-12 rounded-xl border border-[#e3e7e1] outline-none focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 text-[#252b27] placeholder:text-[#a1a7a1] disabled:opacity-60"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#929992]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                <p className="text-xs text-[#929992] mt-2">
                  At least 8 characters, with uppercase, lowercase and a number.
                </p>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-[#252b27] mb-2">
                  Confirm Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929992]"
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    value={form.confirmPassword}
                    disabled={loading}
                    onChange={(e) =>
                      updateField("confirmPassword", e.target.value)
                    }
                    placeholder="Re-enter your password"
                    className="w-full h-14 pl-12 pr-12 rounded-xl border border-[#e3e7e1] outline-none focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 text-[#252b27] placeholder:text-[#a1a7a1] disabled:opacity-60"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#929992]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 text-sm text-[#777e78] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  disabled={loading}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-1 accent-[#065617]"
                />

                <span>
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="text-[#065617] font-medium underline"
                  >
                    Terms and Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-[#065617] font-medium underline"
                  >
                    Privacy Policy
                  </Link>.
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-14 rounded-xl bg-[#065617] hover:bg-[#044512] text-white font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Google Signup - Not implemented yet */}
          <div className="mt-6">
            <div className="relative flex items-center">
              <div className="flex-1 border-t border-[#e8ebe6]" />

              <span className="px-4 text-xs text-[#929992]">
                OR SIGN UP WITH
              </span>

              <div className="flex-1 border-t border-[#e8ebe6]" />
            </div>

            <button
              type="button"
              disabled
              title="Google signup is not available yet"
              className="mt-5 w-full h-14 rounded-xl border border-[#e3e7e1] text-[#929992] font-medium flex items-center justify-center gap-3 cursor-not-allowed opacity-60"
            >
              <svg viewBox="0 0 48 48" className="w-5 h-5" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.47-4.73 7.16l7.26 5.64c4.24-3.91 6.51-9.67 6.51-17.27Z" />
                <path fill="#FBBC05" d="M10.54 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z" />
                <path fill="#34A853" d="M24 48c6.47 0 11.91-2.13 15.87-5.82l-7.26-5.64c-2.01 1.35-4.58 2.15-8.61 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
              </svg>

              Continue with Google (Coming Soon)
            </button>
          </div>

          {/* Login Link */}
          <p className="text-center text-sm text-[#777e78] mt-7">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#065617] font-semibold hover:underline"
            >
              Sign In
            </Link>
          </p>

          <p className="text-center text-xs text-[#a1a7a1] mt-6 leading-5">
            By creating an account, you agree to HEALTHY9's Terms and Privacy Policy.
          </p>
        </section>
      </div>
    </main>
  );
}
