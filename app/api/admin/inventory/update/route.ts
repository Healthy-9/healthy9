
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import { connectDB } from "@/config/db";
import Product from "@/models/Product";
import { getAdminSession } from "@/lib/admin-auth";

export async function PATCH(request: NextRequest) {
  try {
    const admin = await getAdminSession();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const { productId, variantId, quantity, action } = body;

    if (
      typeof productId !== "string" ||
      !mongoose.Types.ObjectId.isValid(productId) ||
      typeof variantId !== "string" ||
      !mongoose.Types.ObjectId.isValid(variantId)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid product or variant ID." },
        { status: 400 }
      );
    }

    if (
      !Number.isSafeInteger(quantity) ||
      quantity <= 0
    ) {
      return NextResponse.json(
        { success: false, message: "Enter a valid positive whole quantity." },
        { status: 400 }
      );
    }

    if (action !== "add" && action !== "decrease") {
      return NextResponse.json(
        { success: false, message: "Invalid stock action." },
        { status: 400 }
      );
    }

    await connectDB();

    const productObjectId = new mongoose.Types.ObjectId(productId);
    const variantObjectId = new mongoose.Types.ObjectId(variantId);

    const stockChange =
      action === "add" ? quantity : -quantity;

    // Atomic stock update. Prevents negative stock and concurrent
    // updates from overwriting one another.
    const filter: Record<string, unknown> = {
      _id: productObjectId,
      variants: {
        $elemMatch: {
          _id: variantObjectId,
          ...(action === "decrease" ? { stock: { $gte: quantity } } : {}),
        },
      },
    };

    const product = await Product.findOneAndUpdate(
      filter,
      {
        $inc: {
          "variants.$[variant].stock": stockChange,
        },
      },
      {
        new: true,
        arrayFilters: [
          { "variant._id": variantObjectId },
        ],
      }
    ).select("name variants");

    if (!product) {
      const existingProduct = await Product.findOne({
        _id: productObjectId,
        "variants._id": variantObjectId,
      }).select("_id");

      if (!existingProduct) {
        return NextResponse.json(
          { success: false, message: "Product or variant not found." },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { success: false, message: "Insufficient stock. You cannot decrease more than the available quantity." },
        { status: 400 }
      );
    }

    const updatedVariant = product.variants.find(
      (variant) => variant._id.toString() === variantId
    );

    return NextResponse.json({
      success: true,
      message:
        action === "add"
          ? "Stock added successfully."
          : "Stock decreased successfully.",
      stock: updatedVariant?.stock,
    });
  } catch (error) {
    console.error("Update Inventory Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to update stock." },
      { status: 500 }
    );
  }
}
