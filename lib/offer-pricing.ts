
import mongoose from "mongoose";

type PricingVariant = {
  originalPrice: number;
  offerId?: mongoose.Types.ObjectId | string | null;
};

type PricingOffer = {
  _id: mongoose.Types.ObjectId | string;
  name: string;
  discountPercent: number;
  scope: "global" | "selected";
  status: "active" | "inactive";
  startAt?: Date | string | null;
  endAt?: Date | string | null;
};

type PricingResult = {
  originalPrice: number;
  discountPercent: number;
  discountAmount: number;
  sellingPrice: number;
  appliedOffer: {
    id: string;
    name: string;
    scope: "global" | "selected";
  } | null;
};

function isOfferCurrentlyActive(
  offer: PricingOffer,
  now: Date
): boolean {
  if (offer.status !== "active") {
    return false;
  }

  if (
    offer.startAt &&
    new Date(offer.startAt).getTime() > now.getTime()
  ) {
    return false;
  }

  if (
    offer.endAt &&
    new Date(offer.endAt).getTime() <= now.getTime()
  ) {
    return false;
  }

  return true;
}

// -----------------------------
// CALCULATE VARIANT PRICE
// -----------------------------

export function calculateVariantPrice(
  variant: PricingVariant,
  offers: PricingOffer[],
  now: Date = new Date()
): PricingResult {
  const originalPrice = variant.originalPrice;

  if (
    !Number.isInteger(originalPrice) ||
    originalPrice < 0
  ) {
    throw new Error("Invalid original product price.");
  }

  const activeOffers = offers.filter((offer) =>
    isOfferCurrentlyActive(offer, now)
  );

  const selectedOffer = variant.offerId
    ? activeOffers.find(
        (offer) =>
          offer.scope === "selected" &&
          offer._id.toString() === variant.offerId!.toString()
      )
    : undefined;

  const globalOffer = activeOffers.find(
    (offer) => offer.scope === "global"
  );

  // Selected offer gets priority over global offer.
  const appliedOffer = selectedOffer ?? globalOffer;

  if (!appliedOffer) {
    return {
      originalPrice,
      discountPercent: 0,
      discountAmount: 0,
      sellingPrice: originalPrice,
      appliedOffer: null,
    };
  }

  const sellingPrice = Math.round(
    (originalPrice * (100 - appliedOffer.discountPercent)) / 100
  );

  const discountAmount = originalPrice - sellingPrice;

  return {
    originalPrice,
    discountPercent: appliedOffer.discountPercent,
    discountAmount,
    sellingPrice,
    appliedOffer: {
      id: appliedOffer._id.toString(),
      name: appliedOffer.name,
      scope: appliedOffer.scope,
    },
  };
}
