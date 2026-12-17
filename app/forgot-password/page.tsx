
// import ForgotPassword from "@/components/auth/ForgotPasswordForm";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password | HEALTHY9",
  description: "Reset your HEALTHY9 account password securely.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
