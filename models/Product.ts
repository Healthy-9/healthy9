
import mongoose, { Schema, Model } from "mongoose";

// -----------------------------
// PRODUCT VARIANT INTERFACE
// -----------------------------

export interface IProductVariant {
  name: string;
  slug: string;
  sku: string;
  sachets: number;
  days: number;

  originalPrice: number;

// Selected offer assigned to this particular variant.
// Global offers are handled separately by the Offer model.
offerId?: mongoose.Types.ObjectId;
  // salePrice?: number;

  stock: number;
  sachetWeight?: number;
  packFormat?: string;
  packDimensions?: string;
  isDefault: boolean;
  isActive: boolean;
}

// -----------------------------
// INGREDIENT INTERFACE
// -----------------------------

export interface IProductIngredient {
  name: string;
  amount: string;
}

// -----------------------------
// NUTRIENT INTERFACE
// -----------------------------

export interface IProductNutrient {
  name: string;
  amount: string;
  approvedStatement: string;
}

// -----------------------------
// FAQ INTERFACE
// -----------------------------

export interface IProductFAQ {
  question: string;
  answer: string;
}

// -----------------------------
// PRODUCT INTERFACE
// -----------------------------

export interface IProduct {
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  category: string;

  flavour?: string;
  dosage?: string;

  images: string[];
  highlights: string[];

  variants: IProductVariant[];

  ingredients: IProductIngredient[];
  nutrients: IProductNutrient[];

  nutritionInformation?: {
    status: "pending" | "verified";
    servingSize?: string;
    data?: Array<{
      name: string;
      amount: string;
    }>;
  };

  howToUse: string;
  taste?: string;
  fullIngredients: string;
  allergens: string[];

  warnings: string[];
  goodToKnow: string[];

  shelfLife?: string;
  storageInstructions?: string;

  faqs: IProductFAQ[];

  relatedProducts: mongoose.Types.ObjectId[];

  status: "draft" | "active" | "archived";

  createdAt?: Date;
  updatedAt?: Date;
}

// -----------------------------
// VARIANT SCHEMA
// -----------------------------

const productVariantSchema = new Schema<IProductVariant>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    sku: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    sachets: {
      type: Number,
      required: true,
      min: 1,
    },

    days: {
      type: Number,
      required: true,
      min: 1,
    },

    originalPrice: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Original price must be an integer in pence.",
      },
    },

    offerId: {
  type: Schema.Types.ObjectId,
  ref: "Offer",
  default: null,
},

    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Stock must be a whole number.",
      },
    },

    sachetWeight: {
      type: Number,
      min: 0,
    },

    packFormat: {
      type: String,
      trim: true,
    },

    packDimensions: {
      type: String,
      trim: true,
    },

    isDefault: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: true }
);

// -----------------------------
// VARIANT PRICE VALIDATION
// -----------------------------

// productVariantSchema.pre("validate", function () {
//   if (
//     this.salePrice !== undefined &&
//     this.salePrice !== null &&
//     this.salePrice >= this.originalPrice
//   ) {
//     this.invalidate(
//       "salePrice",
//       "Sale price must be lower than original price."
//     );
//   }
// });

// -----------------------------
// INGREDIENT SCHEMA
// -----------------------------

const ingredientSchema = new Schema<IProductIngredient>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

// -----------------------------
// NUTRIENT SCHEMA
// -----------------------------

const nutrientSchema = new Schema<IProductNutrient>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: String,
      required: true,
      trim: true,
    },

    approvedStatement: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

// -----------------------------
// FAQ SCHEMA
// -----------------------------

const faqSchema = new Schema<IProductFAQ>(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },

    answer: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

// -----------------------------
// MAIN PRODUCT SCHEMA
// -----------------------------

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    subtitle: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    flavour: {
      type: String,
      trim: true,
    },

    dosage: {
      type: String,
      trim: true,
    },

    images: {
      type: [String],
      default: [],
    },

    highlights: {
      type: [String],
      default: [],
    },

    variants: {
      type: [productVariantSchema],
      required: true,
      validate: [
        {
          validator: (variants: IProductVariant[]) =>
            variants.length > 0,
          message: "At least one product variant is required.",
        },
        {
          validator: (variants: IProductVariant[]) => {
            const skus = variants.map((variant) =>
              variant.sku.trim().toUpperCase()
            );

            return new Set(skus).size === skus.length;
          },
          message: "Duplicate SKU values are not allowed.",
        },
        {
          validator: (variants: IProductVariant[]) =>
            variants.filter((variant) => variant.isDefault).length <= 1,
          message: "Only one default variant is allowed.",
        },
      ],
    },

    ingredients: {
      type: [ingredientSchema],
      default: [],
    },

    nutrients: {
      type: [nutrientSchema],
      default: [],
    },

    nutritionInformation: {
      status: {
        type: String,
        enum: ["pending", "verified"],
        default: "pending",
      },

      servingSize: {
        type: String,
        trim: true,
      },

      data: {
        type: [
          {
            name: String,
            amount: String,
            _id: false,
          },
        ],
        default: [],
      },
    },

    howToUse: {
      type: String,
      required: true,
      trim: true,
    },

    taste: {
      type: String,
      trim: true,
    },

    fullIngredients: {
      type: String,
      required: true,
      trim: true,
    },

    allergens: {
      type: [String],
      default: [],
    },

    warnings: {
      type: [String],
      default: [],
    },

    goodToKnow: {
      type: [String],
      default: [],
    },

    shelfLife: {
      type: String,
      trim: true,
    },

    storageInstructions: {
      type: String,
      trim: true,
    },

    faqs: {
      type: [faqSchema],
      default: [],
    },

    relatedProducts: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    status: {
      type: String,
      enum: ["draft", "active", "archived"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

// -----------------------------
// PRODUCT MODEL
// -----------------------------

const Product: Model<IProduct> =
  mongoose.models.Product ||
  mongoose.model<IProduct>("Product", productSchema);

export default Product;
