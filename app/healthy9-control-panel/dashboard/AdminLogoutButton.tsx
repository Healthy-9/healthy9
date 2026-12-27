
"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const pathname = usePathname();

  const [loading, setLoading] = useState(false);

  // Reset loading state whenever dashboard is revisited
  useEffect(() => {
    if (pathname === "/healthy9-control-panel/dashboard") {
      setLoading(false);
    }
  }, [pathname]);

  const handleLogout = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "include",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      // Reset state before navigation
      setLoading(false);

      router.replace("/healthy9-control-panel");
      router.refresh();

    } catch (error) {
      console.error("Logout error:", error);
      setLoading(false);
      alert("Unable to logout. Please try again.");
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="px-4 py-2 rounded-lg bg-red-50 text-red-600 text-sm font-medium hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      {loading ? "Logging out..." : "Logout"}
    </button>
  );
}
