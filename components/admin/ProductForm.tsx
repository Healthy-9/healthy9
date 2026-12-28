
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Variant {
  name: string;
  slug: string;
  sku: string;
  sachets: number;
  days: number;
  originalPrice: string;
  salePrice: string;
  stock: number;
  sachetWeight: string;
  packFormat: string;
  packDimensions: string;
  isDefault: boolean;
  isActive: boolean;
}

interface Ingredient {
  name: string;
  amount: string;
}

interface Nutrient {
  name: string;
  amount: string;
  approvedStatement: string;
}

interface FAQ {
  question: string;
  answer: string;
}

export interface ProductFormData {
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  category: string;
  flavour: string;
  dosage: string;
  images: string[];
  highlights: string[];
  variants: Variant[];
  ingredients: Ingredient[];
  nutrients: Nutrient[];
  nutritionInformation: {
    status: "pending" | "verified";
    servingSize: string;
    data: Ingredient[];
  };
  howToUse: string;
  taste: string;
  fullIngredients: string;
  allergens: string[];
  warnings: string[];
  goodToKnow: string[];
  shelfLife: string;
  storageInstructions: string;
  faqs: FAQ[];
  status: "draft" | "active" | "archived";
}

const emptyVariant = (): Variant => ({
  name: "",
  slug: "",
  sku: "",
  sachets: 15,
  days: 15,
  originalPrice: "",
  salePrice: "",
  stock: 0,
  sachetWeight: "",
  packFormat: "",
  packDimensions: "",
  isDefault: false,
  isActive: true,
});

export const emptyProduct: ProductFormData = {
  name: "",
  slug: "",
  subtitle: "",
  description: "",
  category: "Marine Collagen",
  flavour: "",
  dosage: "",
  images: [],
  highlights: [],
  variants: [emptyVariant()],
  ingredients: [],
  nutrients: [],
  nutritionInformation: {
    status: "pending",
    servingSize: "",
    data: [],
  },
  howToUse: "",
  taste: "",
  fullIngredients: "",
  allergens: [],
  warnings: [],
  goodToKnow: [],
  shelfLife: "",
  storageInstructions: "",
  faqs: [],
  status: "draft",
};

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#547b65] focus:ring-2 focus:ring-[#547b65]/10";

const labelClass =
  "mb-1.5 block text-sm font-medium text-gray-700";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-7">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        )}
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        min={type === "number" ? 0 : undefined}
        step={type === "number" ? "any" : undefined}
        className={inputClass}
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className={inputClass}
      />
    </div>
  );
}

function StringList({
  title,
  items,
  onChange,
  placeholder,
}: {
  title: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder: string;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">{title}</label>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="text-sm font-semibold text-[#547b65]"
        >
          + Add
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex gap-2">
            <input
              className={inputClass}
              value={item}
              placeholder={placeholder}
              onChange={(e) =>
                onChange(
                  items.map((value, i) =>
                    i === index ? e.target.value : value
                  )
                )
              }
            />
            <button
              type="button"
              onClick={() =>
                onChange(items.filter((_, i) => i !== index))
              }
              className="rounded-lg border border-red-200 px-3 text-red-600"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductForm({
  initialData,
  productId,
}: {
  initialData?: ProductFormData;
  productId?: string;
}) {
  const router = useRouter();
  const [form, setForm] = useState<ProductFormData>(
    initialData || emptyProduct
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const update = <K extends keyof ProductFormData>(
    key: K,
    value: ProductFormData[K]
  ) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const makeSlug = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (form.variants.length === 0) {
      setError("At least one variant is required.");
      return;
    }

    const activeDefaults = form.variants.filter((v) => v.isDefault);
    if (activeDefaults.length > 1) {
      setError("Only one default variant is allowed.");
      return;
    }

    const skus = form.variants.map((v) => v.sku.trim().toUpperCase());
    if (new Set(skus).size !== skus.length) {
      setError("Variant SKUs must be unique.");
      return;
    }

    for (const variant of form.variants) {
      const original = Number(variant.originalPrice);
      const sale = variant.salePrice.trim()
        ? Number(variant.salePrice)
        : undefined;

      if (!Number.isInteger(original * 100) || original <= 0) {
        setError("Enter a valid original price for every variant.");
        return;
      }

      if (sale !== undefined && (!Number.isFinite(sale) || sale <= 0 || sale >= original)) {
        setError("Sale price must be lower than original price.");
        return;
      }
    }

    setSaving(true);

    try {
      const payload = {
        ...form,
        slug: makeSlug(form.slug || form.name),
        images: form.images.filter(Boolean),
        highlights: form.highlights.filter(Boolean),
        allergens: form.allergens.filter(Boolean),
        warnings: form.warnings.filter(Boolean),
        goodToKnow: form.goodToKnow.filter(Boolean),
        ingredients: form.ingredients.filter((x) => x.name.trim()),
        nutrients: form.nutrients.filter((x) => x.name.trim()),
        faqs: form.faqs.filter((x) => x.question.trim()),
        variants: form.variants.map((variant) => ({
          ...variant,
          slug: makeSlug(variant.slug || variant.name),
          sku: variant.sku.trim().toUpperCase(),
          originalPrice: Math.round(Number(variant.originalPrice) * 100),
          salePrice: variant.salePrice.trim()
            ? Math.round(Number(variant.salePrice) * 100)
            : undefined,
          stock: Number(variant.stock),
          sachets: Number(variant.sachets),
          days: Number(variant.days),
          sachetWeight: variant.sachetWeight
            ? Number(variant.sachetWeight)
            : undefined,
        })),
      };

      const response = await fetch(
        productId
          ? `/api/admin/products/${productId}`
          : "/api/admin/products",
        {
          method: productId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        const details = Array.isArray(result.errors)
          ? result.errors.join(" ")
          : "";
        throw new Error(
          [result.message || "Unable to save product.", details]
            .filter(Boolean)
            .join(" ")
        );
      }

      setSuccess(result.message || "Product saved successfully.");

      router.push("/healthy9-control-panel/dashboard/products");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const updateVariant = (
    index: number,
    key: keyof Variant,
    value: string | number | boolean
  ) => {
    update(
      "variants",
      form.variants.map((variant, i) =>
        i === index ? { ...variant, [key]: value } : variant
      )
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Section title="Basic information" description="Main product details shown on the store.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Product name" value={form.name} required onChange={(v) => update("name", v)} placeholder="Marine Collagen – Mango" />
          <Field label="Product slug" value={form.slug} onChange={(v) => update("slug", makeSlug(v))} placeholder="marine-collagen-mango" />
          <Field label="Category" value={form.category} required onChange={(v) => update("category", v)} />
          <Field label="Flavour" value={form.flavour} onChange={(v) => update("flavour", v)} placeholder="Mango" />
          <Field label="Dosage" value={form.dosage} onChange={(v) => update("dosage", v)} placeholder="5,000 mg" />
          <Field label="Subtitle" value={form.subtitle} required onChange={(v) => update("subtitle", v)} />
        </div>
        <TextArea label="Description" value={form.description} onChange={(v) => update("description", v)} />
      </Section>

      <Section title="Product images" description="Enter image URLs. Upload functionality is not configured yet.">
        <StringList title="Image URLs" items={form.images} onChange={(v) => update("images", v)} placeholder="/images/products/product.png or https://..." />
        <StringList title="Product highlights" items={form.highlights} onChange={(v) => update("highlights", v)} placeholder="Enter a product highlight" />
      </Section>

      <Section title="Variants and pricing" description="Enter prices in pounds. They are converted to pence before saving.">
        {form.variants.map((variant, index) => (
          <div key={index} className="rounded-lg border border-gray-200 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Variant {index + 1}</h3>
              <button
                type="button"
                onClick={() => update("variants", form.variants.filter((_, i) => i !== index))}
                className="text-sm text-red-600"
              >
                Remove
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Variant name" value={variant.name} required onChange={(v) => updateVariant(index, "name", v)} placeholder="45-day box" />
              <Field label="Variant slug" value={variant.slug} onChange={(v) => updateVariant(index, "slug", makeSlug(v))} />
              <Field label="SKU" value={variant.sku} required onChange={(v) => updateVariant(index, "sku", v)} />
              <Field label="Sachets" type="number" value={variant.sachets} onChange={(v) => updateVariant(index, "sachets", Number(v))} />
              <Field label="Days" type="number" value={variant.days} onChange={(v) => updateVariant(index, "days", Number(v))} />
              <Field label="Original price (£)" type="number" value={variant.originalPrice} onChange={(v) => updateVariant(index, "originalPrice", v)} />
              <Field label="Sale price (£), optional" type="number" value={variant.salePrice} onChange={(v) => updateVariant(index, "salePrice", v)} />
              <Field label="Stock quantity" type="number" value={variant.stock} onChange={(v) => updateVariant(index, "stock", Number(v))} />
              <Field label="Sachet weight" type="number" value={variant.sachetWeight} onChange={(v) => updateVariant(index, "sachetWeight", v)} />
              <Field label="Pack format" value={variant.packFormat} onChange={(v) => updateVariant(index, "packFormat", v)} />
              <Field label="Pack dimensions" value={variant.packDimensions} onChange={(v) => updateVariant(index, "packDimensions", v)} />
            </div>

            <div className="mt-4 flex flex-wrap gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  checked={variant.isDefault}
                  onChange={() =>
                    update(
                      "variants",
                      form.variants.map((v, i) => ({
                        ...v,
                        isDefault: i === index,
                      }))
                    )
                  }
                />
                Default variant
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={variant.isActive}
                  onChange={(e) => updateVariant(index, "isActive", e.target.checked)}
                />
                Active variant
              </label>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => update("variants", [...form.variants, emptyVariant()])}
          className="rounded-lg border border-[#547b65] px-4 py-2.5 text-sm font-semibold text-[#547b65]"
        >
          + Add variant
        </button>
      </Section>

      <Section title="Ingredients">
        {form.ingredients.map((item, index) => (
          <div key={index} className="grid gap-3 sm:grid-cols-2">
            <Field label="Ingredient name" value={item.name} onChange={(v) => update("ingredients", form.ingredients.map((x, i) => i === index ? { ...x, name: v } : x))} />
            <Field label="Amount" value={item.amount} onChange={(v) => update("ingredients", form.ingredients.map((x, i) => i === index ? { ...x, amount: v } : x))} />
            <button type="button" className="text-left text-sm text-red-600 sm:col-span-2" onClick={() => update("ingredients", form.ingredients.filter((_, i) => i !== index))}>Remove ingredient</button>
          </div>
        ))}
        <button type="button" onClick={() => update("ingredients", [...form.ingredients, { name: "", amount: "" }])} className="text-sm font-semibold text-[#547b65]">+ Add ingredient</button>
      </Section>

      <Section title="Nutrients">
        {form.nutrients.map((item, index) => (
          <div key={index} className="space-y-3 rounded-lg border border-gray-200 p-4">
            <Field label="Nutrient name" value={item.name} onChange={(v) => update("nutrients", form.nutrients.map((x, i) => i === index ? { ...x, name: v } : x))} />
            <Field label="Amount" value={item.amount} onChange={(v) => update("nutrients", form.nutrients.map((x, i) => i === index ? { ...x, amount: v } : x))} />
            <TextArea label="Approved statement" value={item.approvedStatement} onChange={(v) => update("nutrients", form.nutrients.map((x, i) => i === index ? { ...x, approvedStatement: v } : x))} />
            <button type="button" className="text-sm text-red-600" onClick={() => update("nutrients", form.nutrients.filter((_, i) => i !== index))}>Remove nutrient</button>
          </div>
        ))}
        <button type="button" onClick={() => update("nutrients", [...form.nutrients, { name: "", amount: "", approvedStatement: "" }])} className="text-sm font-semibold text-[#547b65]">+ Add nutrient</button>
      </Section>

      <Section title="Nutrition information">
        <div>
          <label className={labelClass}>Nutrition data status</label>
          <select
            className={inputClass}
            value={form.nutritionInformation.status}
            onChange={(e) => update("nutritionInformation", { ...form.nutritionInformation, status: e.target.value as "pending" | "verified" })}
          >
            <option value="pending">Pending verification</option>
            <option value="verified">Verified</option>
          </select>
        </div>
        <Field label="Serving size" value={form.nutritionInformation.servingSize} onChange={(v) => update("nutritionInformation", { ...form.nutritionInformation, servingSize: v })} />
        {form.nutritionInformation.data.map((item, index) => (
          <div key={index} className="grid gap-3 sm:grid-cols-2">
            <Field label="Nutrition field" value={item.name} onChange={(v) => update("nutritionInformation", { ...form.nutritionInformation, data: form.nutritionInformation.data.map((x, i) => i === index ? { ...x, name: v } : x) })} />
            <Field label="Amount" value={item.amount} onChange={(v) => update("nutritionInformation", { ...form.nutritionInformation, data: form.nutritionInformation.data.map((x, i) => i === index ? { ...x, amount: v } : x) })} />
            <button type="button" className="text-left text-sm text-red-600 sm:col-span-2" onClick={() => update("nutritionInformation", { ...form.nutritionInformation, data: form.nutritionInformation.data.filter((_, i) => i !== index) })}>Remove row</button>
          </div>
        ))}
        <button type="button" onClick={() => update("nutritionInformation", { ...form.nutritionInformation, data: [...form.nutritionInformation.data, { name: "", amount: "" }] })} className="text-sm font-semibold text-[#547b65]">+ Add nutrition row</button>
      </Section>

      <Section title="Usage and product details">
        <TextArea label="How to use" value={form.howToUse} onChange={(v) => update("howToUse", v)} />
        <Field label="Taste" value={form.taste} onChange={(v) => update("taste", v)} />
        <TextArea label="Full ingredients" value={form.fullIngredients} onChange={(v) => update("fullIngredients", v)} />
        <StringList title="Allergens" items={form.allergens} onChange={(v) => update("allergens", v)} placeholder="Enter allergen" />
        <StringList title="Warnings" items={form.warnings} onChange={(v) => update("warnings", v)} placeholder="Enter warning" />
        <StringList title="Good to know" items={form.goodToKnow} onChange={(v) => update("goodToKnow", v)} placeholder="Enter information" />
        <Field label="Shelf life" value={form.shelfLife} onChange={(v) => update("shelfLife", v)} />
        <TextArea label="Storage instructions" value={form.storageInstructions} onChange={(v) => update("storageInstructions", v)} />
      </Section>

      <Section title="Frequently asked questions">
        {form.faqs.map((faq, index) => (
          <div key={index} className="space-y-3 rounded-lg border border-gray-200 p-4">
            <Field label="Question" value={faq.question} onChange={(v) => update("faqs", form.faqs.map((x, i) => i === index ? { ...x, question: v } : x))} />
            <TextArea label="Answer" value={faq.answer} onChange={(v) => update("faqs", form.faqs.map((x, i) => i === index ? { ...x, answer: v } : x))} />
            <button type="button" className="text-sm text-red-600" onClick={() => update("faqs", form.faqs.filter((_, i) => i !== index))}>Remove FAQ</button>
          </div>
        ))}
        <button type="button" onClick={() => update("faqs", [...form.faqs, { question: "", answer: "" }])} className="text-sm font-semibold text-[#547b65]">+ Add FAQ</button>
      </Section>

      <Section title="Publishing">
        <div>
          <label className={labelClass}>Product status</label>
          <select
            className={inputClass}
            value={form.status}
            onChange={(e) => update("status", e.target.value as ProductFormData["status"])}
          >
            <option value="draft">Draft</option>
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </Section>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {success}
        </div>
      )}

      <div className="flex flex-wrap justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push("/healthy9-control-panel/dashboard/products")}
          className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-[#173c32] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
        >
          {saving ? "Saving..." : productId ? "Update Product" : "Create Product"}
        </button>
      </div>
    </form>
  );
}
