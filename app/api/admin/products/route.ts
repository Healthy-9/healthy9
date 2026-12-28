
import { NextRequest, NextResponse } from "next/server";

import { connectDB } from "@/config/db";
import Product from "@/models/Product";
import { getAdminSession } from "@/lib/admin-auth";

// -----------------------------
// GET ALL PRODUCTS
// -----------------------------

export async function GET(request: NextRequest) {
  try {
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

    await connectDB();

    const { searchParams } = new URL(request.url);

    const status = searchParams.get("status");
    const search = searchParams.get("search");

    const filter: Record<string, unknown> = {};

    if (
      status &&
      ["draft", "active", "archived"].includes(status)
    ) {
      filter.status = status;
    }

    if (search?.trim()) {
      const searchRegex = new RegExp(
        search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );

      filter.$or = [
        { name: searchRegex },
        { slug: searchRegex },
        { category: searchRegex },
      ];
    }

    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("GET Admin Products Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch products.",
      },
      { status: 500 }
    );
  }
}

// -----------------------------
// CREATE NEW PRODUCT
// -----------------------------

export async function POST(request: NextRequest) {
  try {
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
          message: "Invalid product data.",
        },
        { status: 400 }
      );
    }

    const requestBody = body as Record<string, unknown>;

    // Allowed Product fields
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

    const productData: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (
        Object.prototype.hasOwnProperty.call(requestBody, field)
      ) {
        productData[field] = requestBody[field];
      }
    }

    // Validate slug
    if (
      typeof productData.slug !== "string" ||
      !productData.slug.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Product slug is required.",
        },
        { status: 400 }
      );
    }

    // Keep slug as a properly typed string
    const slug: string = productData.slug
      .toLowerCase()
      .trim();

    productData.slug = slug;

    // Check duplicate slug
    const existingProduct = await Product.findOne({
      slug: slug,
    }).select("_id");

    if (existingProduct) {
      return NextResponse.json(
        {
          success: false,
          message: "A product with this slug already exists.",
        },
        { status: 409 }
      );
    }

    // Create Product
    const product = await Product.create(productData);

    return NextResponse.json(
      {
        success: true,
        message: "Product created successfully.",
        product,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("POST Admin Product Error:", error);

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
          message: "Product slug already exists.",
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

    // Unexpected error
    return NextResponse.json(
      {
        success: false,
        message: "Unable to create product.",
      },
      { status: 500 }
    );
  }
}
