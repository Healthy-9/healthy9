
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import { connectDB } from "@/config/db";
import Product from "@/models/Product";
import { getAdminSession } from "@/lib/admin-auth";

// -----------------------------
// ROUTE PARAMS
// -----------------------------

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

// -----------------------------
// ALLOWED UPDATE FIELDS
// -----------------------------

const allowedFields = [
  "name",
  "slug",
  "subtitle",
  "description",
  "category",
  "flavour",
  "dosage",
  "images",
  "highlights",
  "variants",
  "ingredients",
  "nutrients",
  "nutritionInformation",
  "howToUse",
  "taste",
  "fullIngredients",
  "allergens",
  "warnings",
  "goodToKnow",
  "shelfLife",
  "storageInstructions",
  "faqs",
  "relatedProducts",
  "status",
] as const;

// -----------------------------
// GET SINGLE PRODUCT
// -----------------------------

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    // Verify admin session
    const admin = await getAdminSession();

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Admin access required.",
        },
        { status: 401 }
      );
    }

    const { id } = await params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid product ID.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findById(id).lean();

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("GET Single Product Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch product.",
      },
      { status: 500 }
    );
  }
}

// -----------------------------
// UPDATE PRODUCT
// -----------------------------

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    // Verify admin session
    const admin = await getAdminSession();

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Admin access required.",
        },
        { status: 401 }
      );
    }

    const { id } = await params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid product ID.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid update data.",
        },
        { status: 400 }
      );
    }

    const requestBody = body as Record<string, unknown>;

    // Build safe update object
    const updateData: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (
        Object.prototype.hasOwnProperty.call(requestBody, field)
      ) {
        updateData[field] = requestBody[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No valid fields provided for update.",
        },
        { status: 400 }
      );
    }

    // Normalize slug
    if (Object.prototype.hasOwnProperty.call(updateData, "slug")) {
      if (
        typeof updateData.slug !== "string" ||
        !updateData.slug.trim()
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Product slug must be a valid string.",
          },
          { status: 400 }
        );
      }

      updateData.slug = updateData.slug.toLowerCase().trim();
    }

    // Find existing product
    const product = await Product.findById(id);

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found.",
        },
        { status: 404 }
      );
    }

    // Apply updates
    product.set(updateData);

    // Save runs Mongoose document validation and middleware
    await product.save();

    return NextResponse.json({
      success: true,
      message: "Product updated successfully.",
      product,
    });
  } catch (error: unknown) {
    console.error("PATCH Product Error:", error);

    // Duplicate key error
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "A product with this slug already exists.",
        },
        { status: 409 }
      );
    }

    // Mongoose validation error
    if (
      error instanceof Error &&
      error.name === "ValidationError" &&
      "errors" in error
    ) {
      const validationErrors = error.errors;

      const messages =
        typeof validationErrors === "object" &&
        validationErrors !== null
          ? Object.values(validationErrors).map((item) => {
              if (
                typeof item === "object" &&
                item !== null &&
                "message" in item &&
                typeof item.message === "string"
              ) {
                return item.message;
              }

              return "Invalid product field.";
            })
          : [];

      return NextResponse.json(
        {
          success: false,
          message: "Product validation failed.",
          errors: messages,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update product.",
      },
      { status: 500 }
    );
  }
}

// -----------------------------
// ARCHIVE PRODUCT
// -----------------------------

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    // Verify admin session
    const admin = await getAdminSession();

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Admin access required.",
        },
        { status: 401 }
      );
    }

    const { id } = await params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid product ID.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findById(id);

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found.",
        },
        { status: 404 }
      );
    }

    // Soft delete: archive instead of permanently deleting
    product.status = "archived";

    await product.save();

    return NextResponse.json({
      success: true,
      message: "Product archived successfully.",
      product,
    });
  } catch (error) {
    console.error("DELETE Product Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to archive product.",
      },
      { status: 500 }
    );
  }
}
