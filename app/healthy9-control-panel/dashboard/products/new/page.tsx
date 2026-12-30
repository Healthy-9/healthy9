
// import ProductForm from "@/components/admin/ProductForm";
// import Link from "next/link";

// export default function NewProductPage() {
//   return (
//     <main className="min-h-screen bg-[#f7f8f6] px-5 py-10 sm:px-8">
//       <div className="mx-auto max-w-5xl">
//         <Link
//           href="/healthy9-control-panel/dashboard/products"
//           className="text-sm text-[#547b65] hover:underline"
//         >
//           ← Back to products
//         </Link>

//         <div className="mb-8 mt-6">
//           <p className="text-xs font-semibold uppercase tracking-widest text-[#78917f]">
//             Product Management
//           </p>
//           <h1 className="mt-2 text-3xl font-semibold text-gray-900">
//             Add New Product
//           </h1>
//           <p className="mt-2 text-sm text-gray-500">
//             Add product information, variants, pricing and stock.
//           </p>
//         </div>

//         <ProductForm />
//       </div>
//     </main>
//   );
// }



import ProductForm from "@/components/admin/ProductForm";
import Link from "next/link";

export default function NewProductPage() {
  return (
    <main className="min-h-screen bg-[#f7f8f6] px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/healthy9-control-panel/dashboard/products"
          className="text-sm text-[#547b65] hover:underline"
        >
          ← Back to products
        </Link>

        <div className="mb-8 mt-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#78917f]">
            Product Management
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-gray-900">
            Add New Product
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Add product information, variants, pricing and stock.
          </p>
        </div>

        <ProductForm />
      </div>
    </main>
  );
}
