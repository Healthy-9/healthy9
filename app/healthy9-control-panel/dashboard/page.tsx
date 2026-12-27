
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtVerify } from "jose";

import { connectDB } from "@/config/db";
import User from "@/models/User";
// export const dynamic = "force-dynamic";
import AdminLogoutButton from "./AdminLogoutButton";

async function getAdmin() {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("healthy9_admin_session")?.value;

    if (!token) {
      redirect("/healthy9-control-panel");
    }

    const secret = process.env.SESSION_SECRET;

    if (!secret || secret.length < 32) {
      throw new Error("Invalid session configuration");
    }

    const secretKey = new TextEncoder().encode(secret);

    const { payload } = await jwtVerify(token, secretKey, {
      algorithms: ["HS256"],
    });

    if (payload.role !== "admin" || !payload.sub) {
      redirect("/healthy9-control-panel");
    }

    await connectDB();

    const admin = await User.findOne({
      _id: payload.sub,
      role: "admin",
    }).select("name email");

    if (!admin) {
      redirect("/healthy9-control-panel");
    }

    return {
      name: admin.name,
      email: admin.email,
    };

  } catch {
    redirect("/healthy9-control-panel");
  }
}

const dashboardItems = [
  {
    title: "Total Orders",
    description: "View and manage customer orders",
    icon: "📦",
  },
  {
    title: "Products",
    description: "Add, edit and manage products",
    icon: "🛍️",
  },
  {
    title: "Customers",
    description: "View registered customers",
    icon: "👥",
  },
  {
    title: "Inventory",
    description: "Monitor and update stock",
    icon: "🏬",
  },
  {
    title: "Payments",
    description: "View payment information",
    icon: "💳",
  },
  {
    title: "Store Settings",
    description: "Manage store configuration",
    icon: "⚙️",
  },
];

export default async function AdminDashboardPage() {
  const admin = await getAdmin();

  return (
    <main className="min-h-screen bg-[#f7f8f6]">

      {/* Header */}
      {/* <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#173c32]">
              HEALTHY<span className="text-[#9caa70]">9</span>
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Administration Panel
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold text-gray-800">
              {admin.name}
            </p>
            <p className="text-xs text-gray-500">
              Administrator
            </p>
            <AdminLogoutButton />
          </div>

        </div>
      </header> */}

      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">

        {/* Welcome */}
        <div className="mb-9">
          <p className="text-sm text-[#78917f] font-medium mb-2">
            OVERVIEW
          </p>

          <h2 className="text-3xl font-semibold text-gray-900">
            Welcome back, {admin.name}
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Manage your Healthy9 e-commerce store from one place.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          {[
            "Total Sales",
            "Total Orders",
            "Total Customers",
            "Total Products",
          ].map((item) => (
            <div
              key={item}
              className="bg-white border border-gray-200 rounded-xl p-5"
            >
              <p className="text-sm text-gray-500">{item}</p>

              <p className="text-3xl font-semibold text-gray-800 mt-3">
                —
              </p>

              <p className="text-xs text-gray-400 mt-2">
                Data integration pending
              </p>
            </div>
          ))}

        </div>

        {/* Management Section */}
        <div className="mb-5">
          <h3 className="text-xl font-semibold text-gray-900">
            Store Management
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Manage all aspects of your online store.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {dashboardItems.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:border-[#9caa70] hover:shadow-sm transition"
            >
              <div className="w-12 h-12 rounded-lg bg-[#f0f4ed] flex items-center justify-center text-2xl mb-5">
                {item.icon}
              </div>

              <h4 className="font-semibold text-gray-900">
                {item.title}
              </h4>

              <p className="text-sm text-gray-500 mt-2">
                {item.description}
              </p>

              <p className="text-xs text-[#78917f] mt-5 font-medium">
                MODULE · COMING NEXT
              </p>
            </div>
          ))}

        </div>

        {/* Footer */}
        <footer className="border-t border-gray-200 mt-12 pt-6">
          <p className="text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} Healthy9 Administration Panel
          </p>
        </footer>

      </div>

    </main>
  );
}
