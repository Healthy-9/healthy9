
import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/config/db";
import Product from "@/models/Product";
// import Offer from "@/models/Offer";
import Offer from "@/models/Offers";
import { calculateVariantPrice } from "@/lib/offer-pricing";

interface RouteContext {
  params: Promise<{
    slug: string;
  }>;
}

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { slug } = await params;

    if (!slug?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Product slug is required.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findOne({
      slug: slug.trim().toLowerCase(),
      status: "active",
    })
      .select(
        "name slug subtitle description category flavour dosage images highlights variants ingredients nutrients nutritionInformation howToUse taste fullIngredients allergens warnings goodToKnow shelfLife storageInstructions faqs relatedProducts"
      )
      .lean();

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found.",
        },
        { status: 404 }
      );
    }

    // Fetch active offers
    const offers = await Offer.find({
      status: "active",
      scope: { $in: ["global", "selected"] },
    }).lean();

    const now = new Date();

    const publicProduct = {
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
    };

    return NextResponse.json(
      {
        success: true,
        product: publicProduct,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Public Single Product API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch product details.",
      },
      { status: 500 }
    );
  }
}
