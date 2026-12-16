
import LoginForm from "@/components/auth/LoginForm";
import type { Metadata } from "next";
// import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login | HEALTHY9",
  description: "Sign in to your HEALTHY9 account.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return <LoginForm />;
}
