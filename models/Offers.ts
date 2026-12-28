
import mongoose, { Schema, Model } from "mongoose";

// -----------------------------
// OFFER INTERFACE
// -----------------------------

export interface IOffer {
  name: string;
  discountPercent: number;

  scope: "global" | "selected";

  status: "active" | "inactive";

  startAt?: Date;
  endAt?: Date;

  createdAt?: Date;
  updatedAt?: Date;
}

// -----------------------------
// OFFER SCHEMA
// -----------------------------

const offerSchema = new Schema<IOffer>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    discountPercent: {
      type: Number,
      required: true,
      min: 1,
      max: 99,
      validate: {
        validator: Number.isFinite,
        message: "Discount percentage must be a valid number.",
      },
    },

    scope: {
      type: String,
      enum: ["global", "selected"],
      required: true,
      default: "selected",
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "inactive",
      required: true,
    },

    startAt: {
      type: Date,
      default: null,
    },

    endAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// -----------------------------
// DATE VALIDATION
// -----------------------------

offerSchema.pre("validate", function () {
  if (this.startAt && this.endAt && this.endAt <= this.startAt) {
    this.invalidate(
      "endAt",
      "End date must be later than start date."
    );
  }
});

// -----------------------------
// INDEXES
// -----------------------------

offerSchema.index({ status: 1, scope: 1 });

offerSchema.index({ startAt: 1, endAt: 1 });

// -----------------------------
// OFFER MODEL
// -----------------------------

const Offer: Model<IOffer> =
  mongoose.models.Offer ||
  mongoose.model<IOffer>("Offer", offerSchema);

export default Offer;
