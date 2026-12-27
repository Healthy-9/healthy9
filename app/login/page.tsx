
import { Suspense } from "react";
import LoginForm from "@/components/auth/LoginForm";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Login | HEALTHY9",
  description: "Sign in to your HEALTHY9 account.",
  robots: {
    index: false,
    follow: false,
  },
};

async function LoginPageContent() {
  const user = await getSessionUser();

  if (user) {
    redirect("/account");
  }

  return <LoginForm />;
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f8f8f4]">
          <p className="text-sm text-gray-500">
            Loading login page...
          </p>
        </div>
      }
    >
      <LoginPageContent />
    </Suspense>
  );
}
