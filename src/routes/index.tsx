import { createFileRoute } from "@tanstack/react-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Minus,
  Plus,
  ShoppingBag,
  Star,
  X,
  Leaf,
  Sparkles,
  Heart,
  Droplet,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CartProvider, useCart, type Product } from "@/lib/cart";

import hibiscusVideoAsset from "/reel3.mp4";

import productColorKit from "/image-kit.png";
import productJojoba from "/flower-oil.png";
import productShampoo from "/hair-cleanser.jpg";

import productMoringa from "/morninga-oil.jpg";
import productColorSecure from "/hair-cleanser2.jpg";
import productHibiscusOil from "/seed-oil.jpg";
import Cervical from "/Cervical-image.png";

import logo from "/logo.png";

import heroVideoAsset from "/hero-reel.mp4";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PlantPure — 100% Natural Hair & Skin Care from Root to Tip" },
      {
        name: "description",
        content:
          "From a Japan laboratory to Indian soil — PlantPure crafts 100% natural, chemical-free hair colour and skincare with henna, indigo, hibiscus and botanical oils.",
      },
      {
        property: "og:title",
        content: "PlantPure — Pure. Powerful. Naturally Beautiful.",
      },
      {
        property: "og:description",
        content:
          "Chemical-free hair colour and botanical rituals — born in Japan, rooted in India.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});

const PRODUCTS: Product[] = [
  {
    id: "color-kit",
    name: "Natural Hair Coloring Kit",
    tagline: "Henna Powder, Indigo Powder, Hibiscus Oil",
    price: 900,
    image: productColorKit,
    rating: 5,
    reviews: 128,
  },
  {
    id: "cleansing-cleanser",
    name: "Cleansing & Nourishing Hair Cleanser",
    tagline: "Rosemary, Saw Palmetto, Hibiscus",
    price: 340,
    originalPrice: 680,
    image: productShampoo,
    rating: 5,
    reviews: 74,
  },
  {
    id: "color-secure-cleanser",
    name: "Color Secure Hair Cleanser",
    tagline: "Rosemary, Saw Palmetto, Hibiscus",
    price: 340,
    originalPrice: 680,
    image: productColorSecure,
    rating: 5,
    reviews: 52,
  },
  {
    id: "jojoba",
    name: "Hibiscus Flower Oil",
    tagline:
      "Hibiscus Flower Extract, Black Sesame Seed Oil, Fenugreek Seed Extract, Rose Oil",
    price: 680,
    image: productJojoba,
    rating: 5,
    reviews: 84,
  },
  {
    id: "moringa",
    name: "Organic Cold-Pressed Jojoba Seed Oil",
    tagline: "100% Pure Cold-Pressed Jojoba Oil",
    price: 375,
    image: productMoringa,
    rating: 5,
    reviews: 61,
  },
  {
    id: "hibiscus-oil",
    name: "Moringa Oil",
    tagline: "Cold-Pressed Moringa Oil",
    price: 350,
    image: productHibiscusOil,
    rating: 5,
    reviews: 88,
  },

  {
    id: "hibiscus-oil",
    name: "Cervical & back Pain Oil",
    tagline: "Herbal Oil",
    price: 680,
    image: Cervical,
    rating: 5,
    reviews: 88,
  },
];

type Ingredient = {
  id: string;
  name: string;
  latin: string;
  origin: string;
  short: string;
  long: string;
  benefits: string[];
};

const INGREDIENTS: Ingredient[] = [
  {
    id: "hibiscus",
    name: "Hibiscus",
    latin: "Hibiscus rosa-sinensis",
    origin: "Sourced from Kerala, India",
    short: "The botanical alternative to synthetic hair dye.",
    long: "Hibiscus is rich in anthocyanins, natural pigments that gently stain hair shafts a warm copper-red — a centuries-old practice in South Asian beauty rituals. It also contains amino acids that strengthen follicles, reduce breakage and stimulate fresh growth.",
    benefits: [
      "Natural red pigment",
      "Strengthens follicles",
      "Conditions the scalp",
      "Rich in antioxidants",
    ],
  },
  {
    id: "moringa",
    name: "Moringa",
    latin: "Moringa oleifera",
    origin: "Sourced from Tamil Nadu, India",
    short: "The miracle tree — 92 nutrients in a single leaf.",
    long: "Moringa is one of the most nutrient-dense plants on earth: vitamins A, C and E, calcium, iron and 18 amino acids. We cold-press the seeds for a feather-light oil that protects against pollution and restores the scalp's lipid barrier.",
    benefits: [
      "Detoxifies scalp",
      "Anti-pollution shield",
      "Restores moisture",
      "Calms inflammation",
    ],
  },
  {
    id: "jojoba",
    name: "Jojoba Oil",
    latin: "Simmondsia chinensis",
    origin: "Cold-pressed in Arizona",
    short: "The oil that mirrors your skin's own sebum.",
    long: "Technically a liquid wax, jojoba's molecular structure is nearly identical to human sebum — which is why it absorbs without residue and helps regulate oil production. It carries our active botanicals deep into the hair shaft.",
    benefits: [
      "Mimics natural sebum",
      "Non-comedogenic",
      "Balances oil",
      "Deep hydration",
    ],
  },
  {
    id: "amla",
    name: "Amla",
    latin: "Phyllanthus emblica",
    origin: "Wild-harvested, Uttarakhand",
    short: "Ayurveda's oldest answer to greying hair.",
    long: "Amla — Indian gooseberry — contains 20× more vitamin C than an orange. Used in Ayurvedic hair tonics for over 2,000 years to darken hair naturally, delay greying and add a mirror-like shine.",
    benefits: [
      "Delays greying",
      "Adds natural shine",
      "Strengthens roots",
      "Vitamin C rich",
    ],
  },
  {
    id: "sea-buckthorn",
    name: "Sea Buckthorn",
    latin: "Hippophae rhamnoides",
    origin: "Wild-harvested, Himalayan foothills",
    short: "The orange berry with 12× the vitamin C of an orange.",
    long: "Sea buckthorn berries contain a rare omega-7 fatty acid that repairs the scalp barrier, restores elasticity to brittle strands, and revives lifeless hair. Cold-pressed at low temperature to preserve its deep amber carotenoids.",
    benefits: [
      "Omega-7 rich",
      "Repairs split ends",
      "Revives shine",
      "Antioxidant powerhouse",
    ],
  },
  {
    id: "sesame",
    name: "Sesame Seed Oil",
    latin: "Sesamum indicum",
    origin: "Cold-pressed in Tamil Nadu",
    short: "Ayurveda's original 'taila' — the mother of hair oils.",
    long: "Used for over 5,000 years in Ayurvedic abhyanga rituals, sesame oil penetrates all three layers of the hair shaft. Naturally rich in sesamin and vitamin E, it nourishes the follicle, calms the scalp, and acts as a natural UV shield.",
    benefits: [
      "Deeply penetrating",
      "Natural UV shield",
      "Strengthens roots",
      "Anti-greying",
    ],
  },
  {
    id: "brahmi",
    name: "Brahmi",
    latin: "Bacopa monnieri",
    origin: "Wetlands of Kerala",
    short: "The herb of memory — and of luxurious, thick hair.",
    long: "Brahmi increases blood flow to hair follicles, calms an inflamed scalp, and is traditionally infused into warm oils to thicken thinning hair and reduce stress-related shedding.",
    benefits: [
      "Thickens hair",
      "Reduces shedding",
      "Calms scalp",
      "Improves circulation",
    ],
  },
  {
    id: "rosemary",
    name: "Rosemary",
    latin: "Salvia rosmarinus",
    origin: "Steam-distilled in the Mediterranean",
    short: "Clinically proven to rival minoxidil — without the side effects.",
    long: "A 2015 trial showed rosemary essential oil matches 2% minoxidil for hair regrowth over six months. Its carnosic acid stimulates dormant follicles and refreshes a tired, oily scalp.",
    benefits: [
      "Stimulates growth",
      "Awakens follicles",
      "Balances scalp",
      "Cooling aromatherapy",
    ],
  },
  {
    id: "castor",
    name: "Castor",
    latin: "Ricinus communis",
    origin: "Pressed in Gujarat",
    short: "The thick, slow oil that builds back the edges.",
    long: "Castor oil is uniquely rich in ricinoleic acid, a fatty acid that boosts scalp circulation and locks in moisture. The traditional treatment for hairline regrowth, thicker brows, and stronger lashes.",
    benefits: [
      "Rebuilds edges",
      "Locks in moisture",
      "Anti-fungal",
      "Reduces breakage",
    ],
  },
  {
    id: "argan",
    name: "Argan",
    latin: "Argania spinosa",
    origin: "Hand-pressed in Morocco",
    short: "Liquid gold of the Berber women.",
    long: "Cold-pressed from the kernels of the Moroccan argan tree, this golden oil is exceptionally high in vitamin E and squalene. It softens frizz, restores elasticity and gives a non-greasy mirror finish.",
    benefits: [
      "Tames frizz",
      "Mirror shine",
      "Vitamin E rich",
      "Non-greasy finish",
    ],
  },
];

function HomePage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Nav />
        <ChapterNav />
        <Hero />
        <Marquee />
        <Chapters />
        <Story />
        <Ritual />
        <Glossary />
        <Products />
        <Testimonial />
        <TrustBadges />
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

function ChapterNav() {
  const chapters = [
    { id: "hero", num: "01", label: "Devised in Japan" },
    { id: "chapters", num: "02", label: "Japan, 2014" },
    { id: "story", num: "05", label: "The Promise" },
    { id: "ritual", num: "06", label: "The Ritual" },
    { id: "testimonial", num: "07", label: "The Voices" },
    { id: "glossary", num: "08", label: "Botanicals" },
    { id: "shop", num: "09", label: "Apothecary" },
  ];
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <nav
      aria-label="Chapters"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
    >
      {chapters.map((c) => {
        const isActive = active === c.id;
        return (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="group relative flex items-center justify-end gap-3"
          >
            <span
              className={`whitespace-nowrap rounded-full bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground backdrop-blur-md transition-all duration-300 ${
                isActive
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              }`}
            >
              {c.num} · {c.label}
            </span>
            <span
              className={`block rounded-full border transition-all duration-300 ${
                isActive
                  ? "size-3 border-[var(--terracotta)] bg-[var(--terracotta)]"
                  : "size-2 border-foreground/40 bg-transparent group-hover:border-[var(--terracotta)]"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({
  children,
  delay = 0,
  className = "",
  as: As = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li";
}) {
  const ref = useReveal<HTMLDivElement>();
  const staggerClass = delay ? `stagger-${delay}` : "";
  return (
    <As
      ref={ref as never}
      className={`reveal-on-scroll ${staggerClass} ${className}`}
    >
      {children}
    </As>
  );
}

function FloatingLeaves({ count = 9 }: { count?: number }) {
  const leaves = Array.from({ length: count });
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {leaves.map((_, i) => {
        const left = (i * 97) % 100;
        const delay = (i * 1.7) % 14;
        const duration = 12 + (i % 5) * 2;
        const size = 14 + (i % 4) * 6;
        const top = (i * 53) % 100;
        return (
          <Leaf
            key={i}
            strokeWidth={1.2}
            className="absolute text-[var(--sage)]/30 animate-leaf-float"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              animationDelay: `-${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}
    </div>
  );
}

function Nav() {
  const { count, setOpen } = useCart();
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-6 px-5 md:h-20 md:px-8">
        <a href="#" className="flex items-center" aria-label="PlantPure home">
          <img
            src={logo}
            alt="PlantPure Natural"
            width={160}
            height={48}
            className="h-10 w-auto md:h-12"
          />
        </a>
        <div className="hidden justify-center gap-10 text-[11px] font-medium uppercase tracking-[0.18em] md:flex">
          <a
            href="#story"
            className="transition-colors hover:text-[var(--terracotta)]"
          >
            Our Story
          </a>
          <a
            href="#ritual"
            className="transition-colors hover:text-[var(--terracotta)]"
          >
            The Ritual
          </a>
          <a
            href="#glossary"
            className="transition-colors hover:text-[var(--terracotta)]"
          >
            Ingredients
          </a>
          <a
            href="#shop"
            className="transition-colors hover:text-[var(--terracotta)]"
          >
            Shop
          </a>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="group flex items-center gap-2.5"
          aria-label={`Open cart, ${count} items`}
        >
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] sm:inline">
            Bag
          </span>
          <div className="relative grid size-9 place-items-center rounded-full border border-foreground/15 transition-colors group-hover:bg-foreground group-hover:text-background">
            <ShoppingBag className="size-4" strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-[var(--terracotta)] text-[9px] font-semibold text-[var(--cream)]">
                {count}
              </span>
            )}
          </div>
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-5 pb-20 pt-12 md:px-8 md:pt-20"
    >
      <FloatingLeaves count={10} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="animate-fade-up">
          <span className="mb-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase italic tracking-[0.3em] text-[var(--terracotta)]">
            <Leaf className="size-3 animate-leaf-sway" strokeWidth={1.5} />
            Chapter 01 — Devised in Japan
          </span>
          <h1 className="text-balance font-serif text-5xl leading-[0.98] md:text-7xl lg:text-[5.5rem]">
            Nature's <span className="italic text-[var(--sage)]">Color.</span>
            <br />
            Professional
            <br />
            <span className="italic text-[var(--sage)]">Coverage.</span> Healthy
            Shine.
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-foreground/70">
            A formulation devised in Japan, perfected in India — PlantPure is
            botanical hair colour and oil ritual that delivers salon-grade
            results without a single drop of chemistry.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="inline-flex items-center gap-3 rounded-full bg-foreground px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-background shadow-xl shadow-foreground/10 transition-colors hover:bg-[var(--terracotta)]"
            >
              Shop the Collection
            </a>
            <a
              href="#story"
              className="text-[11px] font-semibold uppercase tracking-[0.2em] underline-offset-4 hover:underline"
            >
              Read Our Story
            </a>
          </div>
        </div>
        <div className="relative animate-fade-up">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl ">
            <video
              src={heroVideoAsset}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
            <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-background/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground backdrop-blur-md">
              <span className="relative grid size-2 place-items-center">
                <span className="absolute inset-0 rounded-full bg-[var(--sage)] animate-soft-pulse" />
                <span className="relative size-1.5 rounded-full bg-[var(--sage)]" />
              </span>
              Live botanicals
            </div>
          </div>
          <div className="absolute -bottom-6 -left-4 hidden max-w-[260px] rounded-2xl bg-[var(--terracotta)] p-6 text-[var(--cream)] shadow-2xl shadow-foreground/20 md:block lg:-left-8 lg:p-7">
            <p className="font-serif text-base italic leading-snug">
              "Covers my greys, calmed my scalp, gave me back the bounce."
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.2em] opacity-80">
              — Aiko M., Japan
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const phrases = [
    "100% Natural",
    "No PPD",
    "No Ammonia",
    "Devised in Japan",
    "Proudly Crafted in India",
    "Henna · Indigo · Hibiscus",
    "Cruelty-Free",
    "Vegan",
    "5,000+ Women Transitioned",
  ];
  const loop = [...phrases, ...phrases];
  return (
    <div className="border-y border-border bg-foreground py-5 text-[var(--cream)] overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {loop.map((p, i) => (
          <span
            key={i}
            className="mx-8 inline-flex items-center gap-8 font-serif text-xl italic"
          >
            {p}
            <Leaf className="size-3 text-[var(--sage)]" strokeWidth={1.5} />
          </span>
        ))}
      </div>
    </div>
  );
}

function Chapters() {
  const chapters = [
    {
      num: "02",
      title: "Japan, 2014",
      body: "A formulation devised in Japan, perfected over a decade in salons across Shibuya and Ginza.",
    },
    {
      num: "03",
      title: "5,000 Women",
      body: "Successfully transitioned from chemical colouring to 100% natural — without sacrificing coverage or shine.",
    },
    {
      num: "04",
      title: "Proudly Crafted in India",
      body: "Brought home to Indian soil — to the henna fields of Rajasthan and the hibiscus gardens of Kerala.",
    },
  ];
  return (
    <section
      id="chapters"
      className="border-y border-border bg-[var(--cream)] px-5 py-16 md:px-8 md:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3 md:gap-14">
        {chapters.map((c, idx) => (
          <Reveal
            key={c.num}
            delay={idx + 1}
            className="border-l-2 border-[var(--sage)]/30 pl-6"
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--terracotta)]">
              Chapter {c.num}
            </div>
            <h3 className="mt-3 font-serif text-2xl italic leading-tight md:text-3xl">
              {c.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-foreground/65">
              {c.body}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section
      id="story"
      className="bg-foreground px-5 py-24 text-[var(--cream)] md:px-8 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2 md:gap-20">
        <div className="relative overflow-hidden rounded-3xl">
          <video
            src={hibiscusVideoAsset}
            autoPlay
            muted
            loop
            playsInline
            className="aspect-square w-full object-cover animate-ken-burns"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-foreground/50 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-background/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground backdrop-blur-md">
            <span className="relative grid size-2 place-items-center">
              <span className="absolute inset-0 rounded-full bg-[var(--terracotta)] animate-soft-pulse" />
              <span className="relative size-1.5 rounded-full bg-[var(--terracotta)]" />
            </span>
            Hibiscus extraction
          </div>
        </div>
        <div className="space-y-7">
          <span className="text-[11px] font-semibold uppercase italic tracking-[0.3em] text-[var(--sage)]">
            Chapter 05 — The Promise
          </span>
          <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">
            No PPD. No ammonia. No compromise.
          </h2>
          <p className="text-base leading-loose text-[var(--cream)]/75">
            Every commercial hair dye on the shelf carries the same quiet
            villains — paraphenylenediamine, heavy metals, ammonia. We refused
            them all. Our colouring kit is three ingredients, three powders,
            zero chemistry: <em>henna, indigo, hibiscus oil.</em>
          </p>
          <p className="text-base leading-loose text-[var(--cream)]/75">
            It covers greys. It stops the fall. It thickens the strand. It
            brings back the bounce. That is the entire story — and the only
            promise we make.
          </p>
          <div className="grid grid-cols-3 gap-6 pt-6">
            <Stat value="5,000+" label="Women Transitioned" />
            <Stat value="0%" label="PPD / ammonia" />
            <Stat value="10" label="Years perfected" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-3xl italic text-[var(--sage)]">
        {value}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.2em] opacity-60">
        {label}
      </div>
    </div>
  );
}

function Ritual() {
  const steps = [
    {
      n: "I",
      title: "Henna Powder – 100gm",
      sub: "",
      body: "Triple Filtered Henna Powder is a traditional Ayurvedic ingredient that naturally conditions hair, enhances texture and shine, and helps maintain a healthy scalp with its antifungal and antibacterial properties, supporting stronger and healthier hair growth.",
    },
    {
      n: "II",
      title: "Indigo Powder – 100gm",
      sub: "",
      body: "Helps provide rich natural color and effective grey coverage without chemical dyes. It enhances the appearance of thicker, fuller and more voluminous hair.",
    },
    {
      n: "III",
      title: "Hibiscus Oil – 30ml",
      sub: "",
      body: "Made with Hibiscus Flower Extract, Black Sesame Seed Oil, Fenugreek Seed Extract and Rose Oil. It deeply nourishes the scalp and hair while improving softness, shine and manageability.",
    },
  ];
  return (
    <section
      id="ritual"
      className="relative overflow-hidden bg-[#F8F5F0] px-6 py-32"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-[var(--sage)]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[var(--terracotta)]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-24 max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--terracotta)]">
            Chapter 06 — The Ritual
          </span>

          <h2 className="mt-6 font-serif text-5xl leading-tight md:text-7xl">
            Three Powders.
            <br />
            <span className="italic text-[var(--sage)]">
              One Ancient Ritual.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-foreground/60">
            A botanical ritual crafted from nature's most powerful ingredients.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
          {steps.map((s, idx) => (
            <Reveal
              key={s.n}
              delay={idx + 1}
              className="group relative overflow-hidden rounded-[36px] border border-[#E8E0D6] bg-white/80 p-10 backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[var(--sage)]"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                <div className="absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[var(--sage)]/15 blur-3xl" />
              </div>

              {/* Big Number */}
              <div className="absolute right-8 top-8 font-serif text-[120px] italic leading-none text-[var(--sage)]/8 transition-all duration-700 group-hover:scale-110 group-hover:text-[var(--sage)]/15">
                {s.n}
              </div>

              <div className="relative z-10">
                {/* Step Badge */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--sage)]/10 text-lg font-semibold text-[var(--sage)] transition-all duration-500 group-hover:scale-110 group-hover:bg-[var(--sage)] group-hover:text-white">
                  {s.n}
                </div>

                <h3 className="mt-8 font-serif text-3xl transition-all duration-500 group-hover:text-[var(--sage)]">
                  {s.title}
                </h3>

                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[var(--terracotta)]">
                  {s.sub}
                </p>

                <div className="mt-8 h-px w-full bg-gradient-to-r from-[var(--sage)]/40 to-transparent" />

                <p className="mt-8 text-base leading-relaxed text-foreground/70">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  const TESTIMONIALS = [
    {
      quote:
        "I had given up on natural colour — until PlantPure. Three weeks in, my greys are gone, my scalp stopped itching, and my hair feels twice as thick. I'm never going back to a salon.",
      author: "Priya R., verified customer",
    },
    {
      quote:
        "The application is incredibly soothing. It feels more like an upscale spa hair ritual than standard root coverage. My strands are deeply conditioned and radiant.",
      author: "Aanya S., verified customer",
    },
    {
      quote:
        "No chemical smells, zero scalp irritation, and complete stubborn grey coverage. It has completely transformed the texture and vitality of my damaged hair.",
      author: "Marcus K., verified customer",
    },
  ];

  // Paste this line inside your component before the return statement:
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % TESTIMONIALS.length);
    }, 5000); // Transitions to the next slide every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="testimonial"
      className="relative overflow-hidden bg-[var(--terracotta)]/10 px-5 py-24 md:px-8 md:py-32"
    >
      {/* Background aesthetic decorative element */}
      <div className="absolute left-1/2 top-1/2 -z-10 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--terracotta)]/5 blur-3xl" />

      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-block text-[11px] font-semibold uppercase italic tracking-[0.3em] text-[var(--terracotta)]">
          Chapter 07 — The Voices
        </span>

        {/* Dynamic Frame Height Container to minimize layout shift */}
        <div className="relative mt-8 min-h-[220px] sm:min-h-[160px] md:min-h-[180px]">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className={`absolute inset-x-0 top-0 transform transition-all duration-1000 ease-in-out ${
                idx === activeIndex
                  ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
                  : "pointer-events-none opacity-0 translate-y-4 scale-95"
              }`}
            >
              <blockquote className="font-serif text-2xl italic leading-relaxed text-foreground sm:text-3xl md:text-4xl">
                "{t.quote}"
              </blockquote>

              <div className="mt-8 text-[11px] font-semibold uppercase tracking-[0.3em] text-foreground/60">
                — {t.author}
              </div>
            </div>
          ))}
        </div>

        {/* Compact Pagination Navigation Indicators */}
        <div className="mt-12 flex items-center justify-center gap-2.5">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                idx === activeIndex
                  ? "w-6 bg-[var(--terracotta)]"
                  : "w-1.5 bg-[var(--terracotta)]/30 hover:bg-[var(--terracotta)]/60"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Glossary() {
  const [active, setActive] = useState<Ingredient | null>(null);
  const headRef = useReveal<HTMLDivElement>();
  return (
    <section
      id="glossary"
      className="relative overflow-hidden bg-foreground px-5 py-24 text-[var(--cream)] md:px-8 md:py-32"
    >
      {/* Background Decoratives */}
      <FloatingLeaves count={8} />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[var(--sage)]/10 via-transparent to-transparent opacity-30" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header Section */}
        <div
          ref={headRef}
          className="reveal-on-scroll mb-16 text-center md:mb-24"
        >
          <span className="inline-block text-[11px] font-bold uppercase italic tracking-[0.35em] text-[var(--terracotta)]">
            Chapter 08 — The Botanicals
          </span>
          <h2 className="mt-4 font-serif text-4xl font-normal tracking-tight text-[var(--cream)] sm:text-5xl md:text-6xl">
            The PlantPure Glossary
          </h2>
          <div className="mx-auto mt-6 h-[1px] w-12 bg-[var(--sage)]/40" />
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--cream)]/70">
            Every leaf, root and seed we use — with its origin and its purpose.
            Tap a card for the full story.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INGREDIENTS.map((ing) => (
            <button
              key={ing.id}
              onClick={() => setActive(ing)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-[var(--sage)]/50 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6),_0_0_50px_10px_rgba(255,255,255,0.05)] focus:outline-none focus:ring-2 focus:ring-[var(--sage)]/40"
            >
              {/* Flash/Glow Light Beam Effect */}
              <div className="absolute -inset-full top-0 z-10 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-40 group-hover:animate-[shine_0.8s_ease-in-out]" />

              {/* Radial gradient glow tracking from bottom-right on hover */}
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-[var(--sage)]/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div>
                {/* Card Top Row */}
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-[var(--sage)]/10 text-[var(--sage)] transition-all duration-300 group-hover:bg-[var(--sage)]/20 group-hover:scale-110">
                    <Leaf className="size-5" strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 transition-colors group-hover:text-[var(--terracotta)]">
                    {ing.origin.split(",")[0] || "Botanical"}
                  </span>
                </div>

                {/* Typography Stack */}
                <div className="mt-6">
                  <h3 className="font-serif text-2xl font-medium tracking-wide text-neutral-900 transition-colors duration-300 group-hover:text-black">
                    {ing.name}
                  </h3>
                  <p className="mt-1 text-xs italic tracking-wide text-neutral-500">
                    {ing.latin}
                  </p>
                </div>

                {/* Excerpt */}
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-neutral-600 transition-colors duration-300 group-hover:text-neutral-900">
                  {ing.short}
                </p>
              </div>

              {/* Explicit CTA */}
              <div className="mt-8 flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--terracotta)] transition-transform duration-300 group-hover:translate-x-2">
                <span>Learn more</span>
                <span className="text-xs font-light">→</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modernized Detail Dialog Overlay */}
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-3xl overflow-hidden border-white/10 bg-white p-0 shadow-2xl sm:rounded-3xl">
          {active && (
            <div className="relative text-neutral-900">
              {/* Top Banner Gradient Block */}
              <div className="h-1.5 bg-gradient-to-r from-[var(--sage)] via-[var(--terracotta)] to-[var(--sage)]/50" />

              <div className="p-8 md:p-12">
                <DialogHeader className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--terracotta)]">
                    Origin: {active.origin}
                  </span>
                  <DialogTitle className="font-serif text-4xl font-normal text-neutral-900 md:text-5xl">
                    {active.name}
                  </DialogTitle>
                  <p className="text-sm italic tracking-wide text-neutral-500">
                    {active.latin}
                  </p>
                </DialogHeader>

                <hr className="my-8 border-neutral-200" />

                {/* Two Column Layout on Larger Screens */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
                  {/* Detailed Description */}
                  <div className="md:col-span-3">
                    <p className="text-base leading-relaxed text-neutral-700 md:leading-loose">
                      {active.long}
                    </p>
                  </div>

                  {/* Highlights Box */}
                  <div className="rounded-2xl border border-neutral-100 bg-neutral-50 p-6 md:col-span-2">
                    <div className="mb-4 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                      Key benefits
                    </div>
                    <ul className="space-y-3.5">
                      {active.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 text-sm leading-snug text-neutral-800"
                        >
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--sage)]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Products() {
  const { add } = useCart();
  return (
    <section
      id="shop"
      className="bg-[var(--sage)]/8 px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <div>
            <span className="text-[11px] font-semibold uppercase italic tracking-[0.3em] text-[var(--terracotta)]">
              The Apothecary
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Curated Essentials
            </h2>
          </div>
          <p className="max-w-xs text-sm text-foreground/60">
            Clinically tested. Botanically perfected. Made in small batches in
            our garden lab.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, idx) => (
            <Reveal
              as="article"
              key={p.id}
              delay={(idx % 4) + 1}
              className="group tilt-card"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-card">
                <img
                  src={p.image}
                  alt={p.name}
                  width={800}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button
                  onClick={() => add(p)}
                  className="absolute bottom-4 left-4 right-4 translate-y-14 rounded-full bg-foreground py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-background opacity-0 transition-all duration-300 hover:bg-[var(--terracotta)] group-hover:translate-y-0 group-hover:opacity-100"
                >
                  Add to Cart
                </button>
              </div>
              <div className="mt-5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate font-serif text-lg">{p.name}</h3>
                  <p className="mt-0.5 text-xs italic text-foreground/50">
                    {p.tagline}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`size-3 ${
                            i < p.rating
                              ? "fill-[var(--terracotta)] text-[var(--terracotta)]"
                              : "text-foreground/20"
                          }`}
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-foreground/50">
                      ({p.reviews})
                    </span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  {p.originalPrice && (
                    <div className="text-[11px] text-foreground/40 line-through">
                      ₹{p.originalPrice}
                    </div>
                  )}
                  <span className="font-medium">₹{p.price}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustBadges() {
  const items = [
    { icon: Leaf, label: "100% Vegan" },
    { icon: Heart, label: "Cruelty-Free" },
    { icon: Droplet, label: "Sulfate-Free" },
    { icon: Sparkles, label: "Paraben-Free" },
  ];
  return (
    <section className="relative border-t border-border/60 bg-gradient-to-b from-transparent to-[var(--sage)]/[0.02] px-5 py-24 md:px-8">
      {/* Structural layout wrapper */}
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-10 md:grid-cols-4">
          {items.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="group flex flex-col items-center text-center"
            >
              {/* Outer soft ring wrapper with high-fidelity hover micro-interaction */}
              <div className="relative flex size-20 items-center justify-center rounded-3xl border border-foreground/10 bg-white/50 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-105 group-hover:border-[var(--sage)]/40 group-hover:bg-white group-hover:shadow-[0_20px_35px_-10px_rgba(var(--sage-rgb,0,0,0),0.1)]">
                {/* Subtle internal abstract geometric flare inside the box on hover */}
                <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-transparent to-[var(--sage)]/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Icon Engine with dynamic scale scaling */}
                <Icon
                  className="size-6 text-[var(--sage)] transition-transform duration-500 group-hover:scale-110"
                  strokeWidth={1.25}
                />
              </div>

              {/* Refined clean font lockup accentuating the global typographic scheme */}
              <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.25em] text-foreground/80 transition-colors duration-300 group-hover:text-foreground">
                {label}
              </span>

              {/* Micro active border underline bar anchor */}
              <div className="mt-2 h-[1px] w-0 bg-[var(--terracotta)]/60 transition-all duration-500 ease-out group-hover:w-6" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative bg-foreground px-5 py-20 text-[var(--cream)]/60 md:px-8 md:py-28">
      {/* Structural layout wrapper */}
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-12">
          {/* Brand Presentation Column */}
          <div className="space-y-6 md:col-span-5">
            <img
              src={logo}
              alt="PlantPure Natural"
              width={180}
              height={56}
              loading="lazy"
              className="h-12 w-auto brightness-0 invert opacity-95 transition-opacity hover:opacity-100"
            />
            <p className="max-w-sm font-serif text-base italic leading-relaxed text-[var(--cream)]/80">
              Devised in Japan. Proudly Crafted in India.
            </p>
            <p className="max-w-xs text-sm leading-relaxed tracking-wide text-[var(--cream)]/50">
              Honoring botanical wisdom to deliver professional, chemical-free
              permanent hair coverage and healthy, natural shine.
            </p>
          </div>

          {/* Quick Navigation Links Column */}
          <div className="md:col-span-3 md:pl-8">
            <h5 className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--cream)]">
              Explore
            </h5>
            <ul className="space-y-4 text-sm">
              {[
                { label: "Our Story", href: "#story" },
                { label: "Ingredients Library", href: "#glossary" },
                { label: "Shop Botanicals", href: "#shop" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-1 transition-colors duration-300 hover:text-[var(--cream)]"
                  >
                    <span className="h-[1px] w-0 bg-[var(--sage)] transition-all duration-300 group-hover:w-3" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Newsletter Engagement Column */}
          <div className="md:col-span-4">
            <h5 className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--cream)]">
              Join the Movement
            </h5>
            <p className="mb-6 text-xs leading-relaxed text-[var(--cream)]/50">
              Subscribe to unlock early botanical updates, masterclasses, and
              seasonal hair rituals.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="group relative flex items-center border-b border-[var(--cream)]/20 py-2.5 transition-colors duration-300 focus-within:border-[var(--sage)]"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-transparent text-sm text-[var(--cream)] outline-none placeholder:text-[var(--cream)]/20"
                required
              />
              <button
                type="submit"
                className="ml-2 flex size-8 items-center justify-center rounded-full bg-[var(--cream)]/5 text-xs text-[var(--cream)] transition-all duration-300 hover:scale-105 hover:bg-[var(--sage)] hover:text-foreground"
                aria-label="Subscribe"
              >
                →
              </button>
            </form>
          </div>
        </div>

        {/* Footer Sub-Anchor Meta Row */}
        <div className="mt-20 flex flex-col gap-6 border-t border-[var(--cream)]/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--cream)]/40">
            © 2026 PlantPure Naturals. Pure. Powerful. Naturally Beautiful.
          </div>

          <div className="flex gap-6 text-[10px] font-bold uppercase tracking-[0.15em]">
            <a
              href="#privacy"
              className="transition-colors hover:text-[var(--terracotta)]"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="transition-colors hover:text-[var(--terracotta)]"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function CartDrawer() {
  const { items, isOpen, setOpen, setQty, remove, subtotal } = useCart();
  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-l border-border bg-background p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-8 py-6">
          <SheetTitle className="font-serif text-2xl">Your Bag</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-20 text-center">
              <ShoppingBag
                className="size-10 text-foreground/30"
                strokeWidth={1.25}
              />
              <p className="mt-6 font-serif text-xl">Your bag is empty</p>
              <p className="mt-2 text-sm text-foreground/50">
                Discover our botanical rituals.
              </p>
              <Button
                onClick={() => setOpen(false)}
                className="mt-8 rounded-full bg-foreground px-8 text-[11px] uppercase tracking-[0.2em] text-background hover:bg-[var(--terracotta)]"
              >
                Start shopping
              </Button>
            </div>
          ) : (
            <ul className="space-y-7">
              {items.map((i) => (
                <li
                  key={i.id}
                  className="grid grid-cols-[88px_minmax(0,1fr)] gap-5"
                >
                  <div className="aspect-square overflow-hidden rounded-lg bg-card">
                    <img
                      src={i.image}
                      alt={i.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="truncate font-serif text-base">
                        {i.name}
                      </h4>
                      <button
                        onClick={() => remove(i.id)}
                        aria-label={`Remove ${i.name}`}
                        className="shrink-0 text-foreground/40 hover:text-[var(--terracotta)]"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs italic text-foreground/50">
                      {i.tagline}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="flex items-center rounded-full border border-foreground/15">
                        <button
                          onClick={() => setQty(i.id, i.qty - 1)}
                          className="grid size-8 place-items-center text-foreground/70 hover:text-foreground"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-6 text-center text-sm">{i.qty}</span>
                        <button
                          onClick={() => setQty(i.id, i.qty + 1)}
                          className="grid size-8 place-items-center text-foreground/70 hover:text-foreground"
                          aria-label="Increase quantity"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium">
                        ₹{(i.price * i.qty).toFixed(0)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <div className="border-t border-border px-8 py-6">
            <div className="mb-5 flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] text-foreground/60">
                Subtotal
              </span>
              <span className="font-serif text-2xl">
                ₹{subtotal.toFixed(0)}
              </span>
            </div>
            <Button className="h-12 w-full rounded-full bg-foreground text-[11px] uppercase tracking-[0.2em] text-background hover:bg-[var(--terracotta)]">
              Begin Checkout
            </Button>
            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.18em] text-foreground/40">
              Free shipping on orders over ₹2000
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
