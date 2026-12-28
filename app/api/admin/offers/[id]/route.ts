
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
// GET SINGLE OFFER
// -----------------------------

export async function GET(
  _request: NextRequest,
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

    const { id } = await params;

    if (!/^[a-f\d]{24}$/i.test(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid offer ID." },
        { status: 400 }
      );
    }

    const offer = await Offer.findById(id).lean();

    if (!offer) {
      return NextResponse.json(
        { success: false, message: "Offer not found." },
        { status: 404 }
      );
    }

    const assignedProducts = await Product.find({
      "variants.offerId": offer._id,
    })
      .select("name slug variants._id variants.name variants.offerId")
      .lean();

    return NextResponse.json({
      success: true,
      offer,
      assignedProducts,
    });
  } catch (error) {
    console.error("GET Admin Offer Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch offer." },
      { status: 500 }
    );
  }
}

// -----------------------------
// UPDATE OFFER
// -----------------------------

export async function PATCH(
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

    const { id } = await params;

    if (!/^[a-f\d]{24}$/i.test(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid offer ID." },
        { status: 400 }
      );
    }

    const offer = await Offer.findById(id);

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
        { success: false, message: "Invalid offer data." },
        { status: 400 }
      );
    }

    const data = body as Record<string, unknown>;

    const nextScope =
      data.scope === undefined ? offer.scope : data.scope;

    const nextStatus =
      data.status === undefined ? offer.status : data.status;

    const nextDiscount =
      data.discountPercent === undefined
        ? offer.discountPercent
        : data.discountPercent;

    const nextName =
      data.name === undefined ? offer.name : data.name;

    if (
      typeof nextName !== "string" ||
      !nextName.trim() ||
      nextName.trim().length > 100
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid offer name." },
        { status: 400 }
      );
    }

    if (
      typeof nextDiscount !== "number" ||
      !Number.isFinite(nextDiscount) ||
      nextDiscount < 1 ||
      nextDiscount > 99
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Discount must be between 1 and 99 percent.",
        },
        { status: 400 }
      );
    }

    if (!["global", "selected"].includes(nextScope as string)) {
      return NextResponse.json(
        { success: false, message: "Invalid offer scope." },
        { status: 400 }
      );
    }

    if (!["active", "inactive"].includes(nextStatus as string)) {
      return NextResponse.json(
        { success: false, message: "Invalid offer status." },
        { status: 400 }
      );
    }

    const nextStartAt =
      data.startAt === undefined
        ? offer.startAt
        : data.startAt === null || data.startAt === ""
          ? null
          : new Date(data.startAt as string);

    const nextEndAt =
      data.endAt === undefined
        ? offer.endAt
        : data.endAt === null || data.endAt === ""
          ? null
          : new Date(data.endAt as string);

    if (
      (nextStartAt && Number.isNaN(new Date(nextStartAt).getTime())) ||
      (nextEndAt && Number.isNaN(new Date(nextEndAt).getTime()))
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid offer dates." },
        { status: 400 }
      );
    }

    if (
      nextStartAt &&
      nextEndAt &&
      new Date(nextEndAt) <= new Date(nextStartAt)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "End date must be later than start date.",
        },
        { status: 400 }
      );
    }

    if (nextScope === "global" && nextStatus === "active") {
      const existingGlobalOffer = await Offer.findOne({
        _id: { $ne: offer._id },
        scope: "global",
        status: "active",
      }).select("_id name");

      if (existingGlobalOffer) {
        return NextResponse.json(
          {
            success: false,
            message: `Another global offer is already active: ${existingGlobalOffer.name}.`,
          },
          { status: 409 }
        );
      }
    }

    // A selected offer cannot be changed to global
    // while it is assigned to product variants.
    if (nextScope === "global" && offer.scope === "selected") {
      const assignedVariant = await Product.findOne({
        "variants.offerId": offer._id,
      }).select("_id");

      if (assignedVariant) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Remove this offer from assigned variants before changing its scope to global.",
          },
          { status: 409 }
        );
      }
    }

    offer.name = nextName.trim();
    offer.discountPercent = nextDiscount;
    offer.scope = nextScope as "global" | "selected";
    offer.status = nextStatus as "active" | "inactive";
    offer.startAt = nextStartAt ?? undefined;
    offer.endAt = nextEndAt ?? undefined;

    await offer.save();

    return NextResponse.json({
      success: true,
      message: "Offer updated successfully.",
      offer,
    });
  } catch (error: unknown) {
    console.error("PATCH Admin Offer Error:", error);

    if (
      error instanceof Error &&
      error.name === "ValidationError"
    ) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Unable to update offer." },
      { status: 500 }
    );
  }
}

// -----------------------------
// DELETE OFFER
// -----------------------------

export async function DELETE(
  _request: NextRequest,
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

    const { id } = await params;

    if (!/^[a-f\d]{24}$/i.test(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid offer ID." },
        { status: 400 }
      );
    }

    const offer = await Offer.findById(id);

    if (!offer) {
      return NextResponse.json(
        { success: false, message: "Offer not found." },
        { status: 404 }
      );
    }

    const assignedVariants = await Product.findOne({
      "variants.offerId": offer._id,
    }).select("_id");

    if (assignedVariants) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This offer is assigned to products. Remove its assignments before deleting it.",
        },
        { status: 409 }
      );
    }

    await Offer.deleteOne({ _id: offer._id });

    return NextResponse.json({
      success: true,
      message: "Offer deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE Admin Offer Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to delete offer." },
      { status: 500 }
    );
  }
}
