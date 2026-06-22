import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Star,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";

import { PRODUCTS } from "../data/products";
import { INGREDIENTS } from "../data/ingredients";
import { useCart } from "../lib/cart";

export const Route = createFileRoute("/product/$productId")({
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { productId } = Route.useParams();
  const { add } = useCart();

  const [qty, setQty] = useState(1);

  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-3xl font-semibold">
          Product Not Found
        </h1>
      </div>
    );
  }

  const productIngredients = INGREDIENTS.filter((ingredient) =>
    product.ingredients.includes(ingredient.id)
  );

  const relatedProducts = PRODUCTS.filter(
    (item) => item.id !== product.id
  );

  const categories = [
    ...new Set(PRODUCTS.map((p) => p.category)),
  ];

  const addMultipleToCart = () => {
    for (let i = 0; i < qty; i++) {
      add(product);
    }
  };

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="mx-auto max-w-7xl px-5">

        {/* Back */}
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2 text-sm hover:bg-secondary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        {/* TOP SECTION */}
        <div className="grid gap-8 lg:grid-cols-[1fr_420px_260px]">

          {/* IMAGE */}
          <div>
            <div className="rounded-3xl border border-border bg-card p-8">
              <img
                src={product.image}
                alt={product.name}
                className="h-[500px] w-full object-contain"
              />
            </div>

            <div className="mt-4 h-24 w-24 rounded-xl border border-border bg-card p-2">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          {/* PRODUCT DETAILS */}
          <div>

            <div className="mb-2 inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
              In Stock
            </div>

            <h1 className="font-serif text-4xl font-semibold text-black">
              {product.name}
            </h1>

            <p className="mt-3 text-sm text-muted-foreground">
              {product.tagline}
            </p>

            <div className="mt-4 flex items-center gap-2">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < product.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              <span className="text-sm text-muted-foreground">
                ({product.reviews} Reviews)
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  ₹{product.originalPrice}
                </span>
              )}

              <span className="text-4xl font-bold text-black">
                ₹{product.price}
              </span>
            </div>

            <p className="mt-6 leading-7 text-gray-600">
              {product.description}
            </p>

            {/* Qty + Cart */}
            <div className="mt-8 flex flex-wrap items-center gap-4">

              <div className="flex items-center rounded-xl border border-border">
                <button
                  onClick={() =>
                    setQty((prev) => Math.max(1, prev - 1))
                  }
                  className="p-3"
                >
                  <Minus size={16} />
                </button>

                <span className="w-12 text-center font-medium">
                  {qty}
                </span>

                <button
                  onClick={() => setQty((prev) => prev + 1)}
                  className="p-3"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={addMultipleToCart}
                className="flex h-12 items-center gap-2 rounded-full bg-foreground px-8 text-background transition hover:bg-[var(--sage)] hover:text-[var(--forest-deep)]"
              >
                <ShoppingBag size={16} />
                Add To Cart
              </button>
            </div>

            {/* Product Info */}
            <div className="mt-8 space-y-2 text-sm">
              <p>
                <strong>Category:</strong> {product.category}
              </p>

              <p>
                <strong>SKU:</strong> {product.sku}
              </p>

              <p>
                <strong>Status:</strong> In Stock
              </p>
            </div>
          </div>

          {/* CATEGORIES */}
          <div className="h-fit rounded-3xl border border-border bg-card p-6">
            <h3 className="mb-5 text-xl font-semibold">
              Categories
            </h3>

            <div className="space-y-3">
              {categories.map((cat) => (
                <div
                  key={cat}
                  className={`rounded-xl px-4 py-3 text-sm ${
                    cat === product.category
                      ? "bg-primary text-white"
                      : "bg-secondary text-black"
                  }`}
                >
                  {cat}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PRODUCT OVERVIEW */}
        <section className="mt-14 rounded-3xl border border-border bg-card p-8">
          <h2 className="mb-6 font-serif text-3xl font-semibold">
            Product Overview
          </h2>

          <p className="leading-8 text-gray-600">
            {product.description}
          </p>

          <h3 className="mt-10 text-xl font-semibold">
            Key Benefits
          </h3>

          <ul className="mt-5 space-y-3">
            {product.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3"
              >
                <span className="h-2 w-2 rounded-full bg-primary" />
                {benefit}
              </li>
            ))}
          </ul>
        </section>

        {/* INGREDIENTS */}
        <section className="mt-14">
          <h2 className="mb-8 font-serif text-3xl font-semibold">
            Key Ingredients
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {productIngredients.map((ingredient) => (
              <div
                key={ingredient.id}
                className="rounded-3xl border border-border bg-card p-6"
              >
                <h3 className="text-xl font-semibold">
                  {ingredient.name}
                </h3>

                <p className="mt-1 text-xs italic text-muted-foreground">
                  {ingredient.latin}
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {ingredient.short}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {ingredient.benefits.map((b) => (
                    <span
                      key={b}
                      className="rounded-full bg-secondary px-3 py-1 text-xs"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* REVIEWS */}
        <section className="mt-14 rounded-3xl border border-border bg-card p-8">
          <h2 className="font-serif text-3xl font-semibold">
            Customer Reviews
          </h2>

          <div className="mt-8 text-center">
            <div className="text-5xl font-bold">
              {product.rating}.0
            </div>

            <p className="mt-3 text-muted-foreground">
              Based on {product.reviews} verified reviews
            </p>
          </div>
        </section>

        {/* RELATED PRODUCTS */}
        <section className="mt-14">
          <h2 className="mb-8 font-serif text-3xl font-semibold">
            Related Products
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                to="/product/$productId"
                params={{ productId: item.id }}
                className="rounded-3xl border border-border bg-card p-4 transition hover:-translate-y-1"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-52 w-full object-contain"
                />

                <h3 className="mt-4 font-medium">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {item.tagline}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold">
                    ₹{item.price}
                  </span>

                  <span className="text-xs text-primary">
                    View
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default ProductDetailPage;