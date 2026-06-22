import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Home, Store, Search, AlertCircle } from "lucide-react";
// import { useNavigate } from "@tanstack/react-router";
import { useCart } from "../lib/cart";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

function CheckoutPage() {

  const { items, subtotal } = useCart();

  const gst = subtotal * 0.18;
  const grandTotal = subtotal + gst;

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="mb-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* LEFT SECTION */}
          <div className="space-y-6">
            {/* Contact */}
            <section>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                  1
                </span>
                <h2 className="text-xl font-semibold">Contact Information</h2>
              </div>

              <input
                type="email"
                placeholder="Email address *"
                className="h-14 w-full rounded-2xl border border-border bg-card px-5 outline-none transition focus:ring-2 focus:ring-primary"
              />
            </section>

            {/* Shipping */}
            <section>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                  2
                </span>
                <h2 className="text-xl font-semibold">Shipping Method</h2>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="grid grid-cols-2">
                  <button className="flex h-14 items-center justify-center gap-2 bg-primary font-medium text-white">
                    <Home className="h-4 w-4" />
                    Home Delivery
                  </button>

                  <button className="flex h-14 items-center justify-center gap-2 text-muted-foreground">
                    <Store className="h-4 w-4" />
                    Store Pickup
                  </button>
                </div>
              </div>

              {/* Address Search */}
              <div className="mt-4 rounded-2xl border border-border bg-card p-5">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Search Your Address
                </label>

                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                  <input
                    type="text"
                    placeholder="Enter first line of the address"
                    className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <button className="mt-4 h-12 w-full rounded-xl bg-secondary font-medium text-secondary-foreground">
                  Verify Delivery Coverage
                </button>
              </div>

              {/* Address Form */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Full name *"
                  className="h-12 rounded-xl border border-border bg-card px-4"
                />

                <input
                  type="text"
                  placeholder="+91 Phone number *"
                  className="h-12 rounded-xl border border-border bg-card px-4"
                />

                <input
                  type="text"
                  placeholder="Flat / House number and street *"
                  className="h-12 rounded-xl border border-border bg-card px-4 sm:col-span-2"
                />

                <input
                  type="text"
                  placeholder="City *"
                  className="h-12 rounded-xl border border-border bg-card px-4"
                />

                <input
                  type="text"
                  placeholder="Pincode *"
                  className="h-12 rounded-xl border border-border bg-card px-4"
                />
              </div>
            </section>

            {/* Coupon */}
            <section>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                  3
                </span>
                <h2 className="text-xl font-semibold">Coupon Code</h2>
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  className="h-12 flex-1 rounded-xl border border-border bg-card px-4"
                />

                <button className="rounded-xl bg-primary px-8 font-medium text-white">
                  Apply
                </button>
              </div>
            </section>

            {/* Payment */}
            <section>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                  4
                </span>
                <h2 className="text-xl font-semibold">Payment Details</h2>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="mb-4 flex items-center gap-2 rounded-xl border border-yellow-300 bg-yellow-50 px-4 py-3 text-sm text-yellow-700">
                  <AlertCircle className="h-4 w-4" />
                  Fill details & verify coverage to proceed
                </div>

                <button
                  disabled
                  className="h-12 w-full rounded-xl bg-muted font-semibold text-muted-foreground"
                >
                  Secure Initialize Payment
                </button>
              </div>
            </section>

            {/* Complete Order */}
         <button
  disabled={items.length === 0}
  className="h-14 w-full rounded-2xl bg-primary text-lg font-semibold text-white disabled:opacity-50"
>
  COMPLETE ORDER • ₹{grandTotal.toFixed(0)}
</button>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-sm lg:sticky lg:top-6">
            <h3 className="text-2xl font-serif font-semibold">Order Summary</h3>

            <div className="my-5 border-t border-border" />

            <div className="space-y-4">
         {items.map((item) => (
  <div
    key={item.id}
    className="flex gap-4 border-b border-border pb-4"
  >
    <img
      src={item.image}
      alt={item.name}
      className="h-20 w-20 rounded-xl object-cover"
    />

    <div className="flex-1">
      <h4>{item.name}</h4>

      <p className="text-xs text-muted-foreground">
        {item.tagline}
      </p>

      <p>Qty: {item.qty}</p>
    </div>

    <span>
      ₹{item.price * item.qty}
    </span>
  </div>
))}
            </div>

            <div className="my-6 border-t border-border pt-6">
              <div className="mb-3 flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(0)}</span>
              </div>

              <div className="mb-3 flex justify-between text-muted-foreground">
                <span>GST (18%)</span>
                <span>₹{gst.toFixed(0)}</span>
              </div>

              <div className="mb-4 flex justify-between">
                <span>Shipping Fee</span>
                <span className="font-medium text-primary">Free</span>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between text-xl font-bold">
                  <span>Grand Total</span>
                  <span>₹{grandTotal.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
