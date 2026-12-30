
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
// import AccountDashboard from "./AccountDashboard";
import UserDashboard from "./user-dashboard/page";

async function AccountContent() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <UserDashboard
      user={{
        name: user.name,
        email: user.email,
      }}
    />
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f8f8f4] text-sm text-gray-500">
          Loading account...
        </div>
      }
    >
      <AccountContent />
    </Suspense>
  );
}
