
import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/config/db";
// import Offer from "@/models/Offer";
import Offer from "@/models/Offers";
import Product from "@/models/Product";
import { getAdminSession } from "@/lib/admin-auth";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// -----------------------------
// VALIDATE IDS
// -----------------------------

function isValidObjectId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[a-f\d]{24}$/i.test(value)
  );
}

// -----------------------------
// ASSIGN OFFER TO VARIANTS
// -----------------------------

export async function POST(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const admin = await getAdminSession();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    await connectDB();

    const { id: offerId } = await params;

    if (!isValidObjectId(offerId)) {
      return NextResponse.json(
        { success: false, message: "Invalid offer ID." },
        { status: 400 }
      );
    }

    const offer = await Offer.findById(offerId);

    if (!offer) {
      return NextResponse.json(
        { success: false, message: "Offer not found." },
        { status: 404 }
      );
    }

    if (offer.scope !== "selected") {
      return NextResponse.json(
        {
          success: false,
          message: "Only selected offers can be assigned manually.",
        },
        { status: 400 }
      );
    }

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid request data." },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const { productId, variantIds } = data;

    if (!isValidObjectId(productId)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID." },
        { status: 400 }
      );
    }

    if (
      !Array.isArray(variantIds) ||
      variantIds.length === 0 ||
      !variantIds.every(isValidObjectId)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Provide at least one valid variant ID.",
        },
        { status: 400 }
      );
    }

    const uniqueVariantIds = [...new Set(variantIds)];

    if (uniqueVariantIds.length !== variantIds.length) {
      return NextResponse.json(
        {
          success: false,
          message: "Duplicate variant IDs are not allowed.",
        },
        { status: 400 }
      );
    }

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    // Validate all variants before changing anything.
    const selectedVariants = product.variants.filter((variant) =>
      uniqueVariantIds.includes(variant._id.toString())
    );

    if (selectedVariants.length !== uniqueVariantIds.length) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more variants do not belong to this product.",
        },
        { status: 400 }
      );
    }

    // Prevent assigning a variant already linked to another offer.
    const conflictingVariant = selectedVariants.find(
      (variant) =>
        variant.offerId &&
        variant.offerId.toString() !== offer._id.toString()
    );

    if (conflictingVariant) {
      return NextResponse.json(
        {
          success: false,
          message: `Variant "${conflictingVariant.name}" already has another offer. Remove its existing offer first.`,
        },
        { status: 409 }
      );
    }

    for (const variant of selectedVariants) {
      variant.offerId = offer._id;
    }

    await product.save();

    return NextResponse.json({
      success: true,
      message: "Offer assigned successfully.",
      product: {
        _id: product._id,
        name: product.name,
      },
      assignedVariants: selectedVariants.map((variant) => ({
        _id: variant._id,
        name: variant.name,
        offerId: variant.offerId,
      })),
    });
  } catch (error) {
    console.error("Assign Offer Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to assign offer.",
      },
      { status: 500 }
    );
  }
}

// -----------------------------
// REMOVE OFFER FROM VARIANTS
// -----------------------------

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const admin = await getAdminSession();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    await connectDB();

    const { id: offerId } = await params;

    if (!isValidObjectId(offerId)) {
      return NextResponse.json(
        { success: false, message: "Invalid offer ID." },
        { status: 400 }
      );
    }

    const offer = await Offer.findById(offerId);

    if (!offer) {
      return NextResponse.json(
        { success: false, message: "Offer not found." },
        { status: 404 }
      );
    }

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid request data." },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const { productId, variantIds } = data;

    if (!isValidObjectId(productId)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID." },
        { status: 400 }
      );
    }

    if (
      !Array.isArray(variantIds) ||
      variantIds.length === 0 ||
      !variantIds.every(isValidObjectId)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Provide at least one valid variant ID.",
        },
        { status: 400 }
      );
    }

    const uniqueVariantIds = [...new Set(variantIds)];

    if (uniqueVariantIds.length !== variantIds.length) {
      return NextResponse.json(
        {
          success: false,
          message: "Duplicate variant IDs are not allowed.",
        },
        { status: 400 }
      );
    }

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    const selectedVariants = product.variants.filter((variant) =>
      uniqueVariantIds.includes(variant._id.toString())
    );

    if (selectedVariants.length !== uniqueVariantIds.length) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more variants do not belong to this product.",
        },
        { status: 400 }
      );
    }

    for (const variant of selectedVariants) {
      if (variant.offerId?.toString() === offer._id.toString()) {
        variant.offerId = undefined;
      }
    }

    await product.save();

    return NextResponse.json({
      success: true,
      message: "Offer removed from selected variants.",
      product: {
        _id: product._id,
        name: product.name,
      },
      updatedVariants: selectedVariants.map((variant) => ({
        _id: variant._id,
        name: variant.name,
        offerId: variant.offerId ?? null,
      })),
    });
  } catch (error) {
    console.error("Remove Offer Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to remove offer.",
      },
      { status: 500 }
    );
  }
}
