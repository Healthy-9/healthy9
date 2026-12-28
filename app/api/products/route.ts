
import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/config/db";
import Product from "@/models/Product";
// import Offer from "@/models/Offer";
import Offer from "@/models/Offers";
import { calculateVariantPrice } from "@/lib/offer-pricing";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search")?.trim() || "";

    const pageNumber = Number(searchParams.get("page") || 1);
    const limitNumber = Number(searchParams.get("limit") || 12);

    const page =
      Number.isInteger(pageNumber) && pageNumber > 0
        ? pageNumber
        : 1;

    const limit =
      Number.isInteger(limitNumber) && limitNumber > 0
        ? Math.min(limitNumber, 50)
        : 12;

    const filter: Record<string, unknown> = {
      status: "active",
    };

    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const regex = new RegExp(escapedSearch, "i");

      filter.$or = [
        { name: regex },
        { category: regex },
        { flavour: regex },
      ];
    }

    const [products, totalProducts] = await Promise.all([
      Product.find(filter)
        .select(
          "name slug subtitle description category flavour dosage images highlights variants ingredients nutrients nutritionInformation howToUse taste fullIngredients allergens warnings goodToKnow shelfLife storageInstructions faqs relatedProducts"
        )
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Product.countDocuments(filter),
    ]);

    // Fetch active offers
    const offers = await Offer.find({
      status: "active",
      scope: { $in: ["global", "selected"] },
    }).lean();

    const now = new Date();

    const publicProducts = products.map((product) => ({
      ...product,

      variants: product.variants
        .filter((variant) => variant.isActive)
        .map((variant) => {
          const pricing = calculateVariantPrice(
            variant,
            offers,
            now
          );

          return {
            ...variant,
            ...pricing,
          };
        }),
    }));

    return NextResponse.json(
      {
        success: true,
        count: publicProducts.length,
        pagination: {
          currentPage: page,
          limit,
          totalProducts,
          totalPages: Math.ceil(totalProducts / limit),
        },
        products: publicProducts,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Public Products API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch products.",
      },
      { status: 500 }
    );
  }
}
