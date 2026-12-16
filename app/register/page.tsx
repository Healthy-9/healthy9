
import type { Metadata } from "next";
// import RegisterForm from "@/components/auth/RegisterForm";
import RegisterForm from "@/components/auth/RegistrationForm";

export const metadata: Metadata = {
  title: "Create Account | HEALTHY9",
  description: "Create your HEALTHY9 account and manage your orders.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return <RegisterForm />;
}
