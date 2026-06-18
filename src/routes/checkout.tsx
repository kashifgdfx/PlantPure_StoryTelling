import { createFileRoute } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/checkout")({
  component: CheckoutPage,
});

function CheckoutPage() {
  const { items, subtotal } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="mb-8 font-serif text-4xl">
        Checkout
      </h1>

      <div className="grid gap-10 md:grid-cols-2">

        <div>
          <h2 className="mb-4 text-xl font-semibold">
            Shipping Details
          </h2>

          <input
            placeholder="Full Name"
            className="mb-4 w-full rounded border p-3"
          />

          <input
            placeholder="Phone Number"
            className="mb-4 w-full rounded border p-3"
          />

          <input
            placeholder="Email"
            className="mb-4 w-full rounded border p-3"
          />

          <textarea
            placeholder="Address"
            className="w-full rounded border p-3"
          />
        </div>

        <div>
          <h2 className="mb-4 text-xl font-semibold">
            Order Summary
          </h2>

          {items.map((item) => (
            <div
              key={item.id}
              className="mb-3 flex justify-between"
            >
              <span>
                {item.name} x {item.qty}
              </span>

              <span>
                ₹{item.price * item.qty}
              </span>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span>₹{subtotal}</span>
          </div>
        </div>

      </div>
    </div>
  );
}