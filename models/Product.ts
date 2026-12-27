
import mongoose, { Schema, Model } from "mongoose";

// -----------------------------
// PRODUCT INTERFACE
// -----------------------------

export interface IProductVariant {
  name: string;
  slug: string;
  sku: string;
  sachets: number;
  days: number;
  price: number;
  compareAtPrice?: number;
  stock: number;
  sachetWeight?: number;
  packFormat?: string;
  packDimensions?: string;
  isDefault: boolean;
  isActive: boolean;
}

export interface IProductIngredient {
  name: string;
  amount: string;
}

export interface IProductNutrient {
  name: string;
  amount: string;
  approvedStatement: string;
}

export interface IProductFAQ {
  question: string;
  answer: string;
}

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

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    compareAtPrice: {
      type: Number,
      min: 0,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    sachetWeight: {
      type: Number,
      min: 0,
    },

    packFormat: String,

    packDimensions: String,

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
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    flavour: String,

    dosage: String,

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
      validate: {
        validator: (variants: IProductVariant[]) =>
          variants.length > 0,
        message: "At least one product variant is required.",
      },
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

      servingSize: String,

      data: [
        {
          name: String,
          amount: String,
          _id: false,
        },
      ],
    },

    howToUse: {
      type: String,
      required: true,
    },

    taste: String,

    fullIngredients: {
      type: String,
      required: true,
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

    shelfLife: String,

    storageInstructions: String,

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

const Product: Model<IProduct> =
  mongoose.models.Product ||
  mongoose.model<IProduct>("Product", productSchema);

export default Product;
