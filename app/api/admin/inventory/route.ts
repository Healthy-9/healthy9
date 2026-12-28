
import { NextResponse } from "next/server";

import { connectDB } from "@/config/db";
import Product from "@/models/Product";
import { getAdminSession } from "@/lib/admin-auth";

export async function GET() {
  try {
    const admin = await getAdminSession();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    await connectDB();

    const products = await Product.find({
      status: { $ne: "archived" },
    })
      .select("name slug category images variants")
      .sort({ name: 1 })
      .lean();

    const inventory = products.flatMap((product) =>
      product.variants.map((variant) => ({
        productId: product._id.toString(),
        productName: product.name,
        productSlug: product.slug,
        category: product.category,
        image: product.images?.[0] || "",
        variantId: variant._id.toString(),
        variantName: variant.name,
        sku: variant.sku,
        stock: variant.stock,
        isActive: variant.isActive,
      }))
    );

    const totalStock = inventory.reduce(
      (total, item) => total + item.stock,
      0
    );

    const lowStock = inventory.filter(
      (item) => item.isActive && item.stock > 0 && item.stock <= 5
    ).length;

    const outOfStock = inventory.filter(
      (item) => item.isActive && item.stock === 0
    ).length;

    return NextResponse.json({
      success: true,
      inventory,
      summary: {
        totalVariants: inventory.length,
        totalStock,
        lowStock,
        outOfStock,
      },
    });
  } catch (error) {
    console.error("GET Inventory Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch inventory." },
      { status: 500 }
    );
  }
}
