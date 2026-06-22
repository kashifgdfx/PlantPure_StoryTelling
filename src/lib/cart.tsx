import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Product = {
  id: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  benefits: string[];
  ingredients: string[];
  sku: string;

  price: number;
  originalPrice?: number;

  image: string;

  rating: number;
  reviews: number;
};

export type CartItem = Product & { qty: number };

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  setOpen: (v: boolean) => void;
  add: (p: Product) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);

  const value = useMemo<CartCtx>(() => {
    const add = (p: Product) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === p.id);
        if (existing) {
          return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { ...p, qty: 1 }];
      });
      setOpen(true);
    };
    const setQty = (id: string, qty: number) => {
      setItems((prev) =>
        qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i)),
      );
    };
    const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0);
    return { items, count, subtotal, isOpen, setOpen, add, setQty, remove };
  }, [items, isOpen]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCart must be used within CartProvider");
  return v;
}
