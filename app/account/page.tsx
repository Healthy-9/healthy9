
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
// import AccountDashboard from "./AccountDashboard";
import UserDashboard from "./user-dashboard/page";

export default async function AccountPage() {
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
