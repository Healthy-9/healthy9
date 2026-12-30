export const instant = false;
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtVerify } from "jose";
import Link from "next/link";

import { connectDB } from "@/config/db";
import User from "@/models/User";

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

// DASHBOARD MODULES

const dashboardItems = [
  {
    title: "Add New Product",
    description: "Add a new product with variants, pricing and stock",
    icon: "➕",
    href: "/healthy9-control-panel/dashboard/products/new",
  },
  {
    title: "View All Products",
    description: "View, edit and manage all store products",
    icon: "🛍️",
    href: "/healthy9-control-panel/dashboard/products",
  },
  {
    title: "Total Orders",
    description: "View and manage customer orders",
    icon: "📦",
  },
  {
    title: "Customers",
    description: "View registered customers",
    icon: "👥",
  },
  {
    title: "Inventory",
    description: "Monitor and update stock quantities",
    icon: "🏬",
    href: "/healthy9-control-panel/dashboard/inventory",
  },
  {
    title: "Offer Management",
    description:
      "Create, manage and assign product discounts and promotional offers",
    icon: "🏷️",
    href: "/healthy9-control-panel/dashboard/offers",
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

      {/* HEADER */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-8">

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#173c32]">
              HEALTHY<span className="text-[#9caa70]">9</span>
            </h1>

            <p className="mt-1 text-xs text-gray-500">
              Administration Panel
            </p>
          </div>

          <div className="flex items-center justify-between gap-5 sm:justify-end">

            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">
                {admin.name}
              </p>

              <p className="text-xs text-gray-500">
                Administrator
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {admin.email}
              </p>
            </div>

            <Link
              href="/api/admin/logout"
              className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              Logout
            </Link>

          </div>
        </div>
      </header>

      {/* DASHBOARD CONTENT */}
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">

        {/* WELCOME */}
        <div className="mb-9">
          <p className="mb-2 text-sm font-medium text-[#78917f]">
            OVERVIEW
          </p>

          <h2 className="text-3xl font-semibold text-gray-900">
            Welcome back, {admin.name}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage your Healthy9 e-commerce store from one place.
          </p>
        </div>

        {/* STATISTICS */}
        <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {[
            "Total Sales",
            "Total Orders",
            "Total Customers",
            "Total Products",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <p className="text-sm text-gray-500">
                {item}
              </p>

              <p className="mt-3 text-3xl font-semibold text-gray-800">
                —
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Data integration pending
              </p>
            </div>
          ))}

        </div>

        {/* MANAGEMENT SECTION */}
        <div className="mb-5">
          <h3 className="text-xl font-semibold text-gray-900">
            Store Management
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Manage all aspects of your online store.
          </p>
        </div>

        {/* MANAGEMENT CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {dashboardItems.map((item) => {

            const cardContent = (
              <>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#f0f4ed] text-2xl">
                  {item.icon}
                </div>

                <h4 className="font-semibold text-gray-900">
                  {item.title}
                </h4>

                <p className="mt-2 text-sm text-gray-500">
                  {item.description}
                </p>

                <p className="mt-5 text-xs font-medium text-[#78917f]">
                  {item.href
                    ? "OPEN MODULE →"
                    : "MODULE · COMING NEXT"}
                </p>
              </>
            );

            return item.href ? (
              <Link
                key={item.title}
                href={item.href}
                className="block rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#9caa70] hover:shadow-sm"
              >
                {cardContent}
              </Link>
            ) : (
              <div
                key={item.title}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                {cardContent}
              </div>
            );
          })}

        </div>

        {/* FOOTER */}
        <footer className="mt-12 border-t border-gray-200 pt-6">
          <p className="text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Healthy9 Administration Panel
          </p>
        </footer>

      </div>
    </main>
  );
}
