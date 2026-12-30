import { Suspense } from "react";
import EditProductClient from "./EditProductClient";

export default function EditProductPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#f7f8f6] px-5 py-10">
          <div className="mx-auto max-w-5xl rounded-xl border bg-white p-10 text-center text-sm text-gray-500">
            Loading product editor...
          </div>
        </main>
      }
    >
      <EditProductClient />
    </Suspense>
  );
}