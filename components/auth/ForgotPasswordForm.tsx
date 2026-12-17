
"use client";

import { useState } from "react";
import Link from "next/link";
import { authService } from "@/services/auth.service";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      await authService.forgotPassword({
        email: normalizedEmail,
      });

      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f8f4] px-4 py-10 sm:px-6 lg:flex lg:items-center lg:justify-center lg:py-14">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_15px_60px_rgba(0,0,0,0.08)] lg:min-h-[620px] lg:grid-cols-2">

        {/* Left Branding Panel */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-[#065617] p-10 text-white lg:flex xl:p-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 -left-24 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative z-10">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-bold tracking-tight">
                HEALTHY<span className="text-[#c8e6a0]">9</span>
              </span>
            </Link>

            <div className="mt-24 max-w-sm">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <LockKeyhole size={28} />
              </div>

              <h1 className="text-4xl font-semibold leading-tight">
                Reset your password.
                <span className="mt-2 block text-[#c8e6a0]">
                  Get back to HEALTHY9.
                </span>
              </h1>

              <p className="mt-6 text-base leading-7 text-white/75">
                Forgot your password? Don't worry. We'll help you securely
                regain access to your account.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-sm text-white/70">
            <ShieldCheck size={19} />
            <span>Your account security matters to us.</span>
          </div>
        </section>

        {/* Right Form Panel */}
        <section className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14">
          <Link
            href="/"
            className="mb-10 inline-block text-2xl font-bold tracking-tight text-[#065617] lg:hidden"
          >
            HEALTHY<span className="text-[#252b27]">9</span>
          </Link>

          <Link
            href="/login"
            className="mb-10 inline-flex w-fit items-center gap-2 text-sm font-medium text-[#606a61] transition hover:text-[#065617]"
          >
            <ArrowLeft size={17} />
            Back to Login
          </Link>

          {!success ? (
            <>
              <div className="mb-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf5eb] text-[#065617]">
                  <LockKeyhole size={27} />
                </div>

                <h2 className="text-3xl font-semibold tracking-tight text-[#252b27]">
                  Forgot Password?
                </h2>

                <p className="mt-3 max-w-sm text-sm leading-6 text-[#737b73]">
                  Enter the email address associated with your account.
                  We'll send you instructions to reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-[#252b27]"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899189]"
                    />

                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your registered email"
                      required
                      disabled={loading}
                      className="w-full rounded-xl border border-[#e4e8e2] bg-white py-3.5 pl-12 pr-4 text-sm text-[#252b27] outline-none transition placeholder:text-[#a1a8a1] focus:border-[#065617] focus:ring-2 focus:ring-[#065617]/10 disabled:opacity-60"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#065617] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#044512] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                  {!loading && <ArrowRight size={18} />}
                </button>
              </form>

              <p className="mt-8 text-center text-sm text-[#737b73]">
                Remember your password?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#065617] hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </>
          ) : (
            <div className="py-6">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#edf5eb] text-[#065617]">
                <CheckCircle2 size={34} />
              </div>

              <h2 className="text-3xl font-semibold text-[#252b27]">
                Check your email
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#737b73]">
                If an account exists for{" "}
                <span className="font-semibold text-[#252b27]">
                  {email.trim()}
                </span>
                , you'll receive instructions to reset your password.
              </p>

              <p className="mt-3 text-sm leading-6 text-[#737b73]">
                Please check your inbox and spam folder.
              </p>

              <Link
                href="/login"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#065617] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#044512]"
              >
                Back to Login
                <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
