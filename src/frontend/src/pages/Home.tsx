import { DiscountBadge } from "@/components/DiscountBadge";
import { ShoeCard } from "@/components/ShoeCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDealsOfTheDay, useFeaturedShoes, useShoes } from "@/hooks/useShoes";
import type { Shoe } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  RefreshCw,
  Shield,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Hero Carousel ──────────────────────────────────────────────────────────

const HERO_INTERVAL = 5000;

const SLIDE_KEYS = ["s0", "s1", "s2", "s3"];

const HERO_ACCENTS = [
  "from-background via-background/80 to-transparent",
  "from-background via-background/75 to-transparent",
  "from-background via-background/85 to-transparent",
  "from-background via-background/70 to-transparent",
];

function HeroCarousel({ shoes }: { shoes: Shoe[] }) {
  const [active, setActive] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      if (transitioning) return;
      setTransitioning(true);
      setTimeout(() => {
        setActive(idx);
        setTransitioning(false);
      }, 300);
    },
    [transitioning],
  );

  const start = useCallback(() => {
    timerRef.current = setInterval(() => {
      setActive((i) => (i + 1) % shoes.length);
    }, HERO_INTERVAL);
  }, [shoes.length]);

  useEffect(() => {
    if (shoes.length > 1) start();
    return stop;
  }, [shoes.length, start, stop]);

  const prev = useCallback(() => {
    stop();
    goTo((active - 1 + shoes.length) % shoes.length);
  }, [active, shoes.length, goTo, stop]);

  const next = useCallback(() => {
    stop();
    goTo((active + 1) % shoes.length);
  }, [active, shoes.length, goTo, stop]);

  if (!shoes.length) return null;
  const shoe = shoes[active];
  const gradient = HERO_ACCENTS[active % HERO_ACCENTS.length];

  return (
    <div
      className="relative w-full overflow-hidden bg-[oklch(0.08_0_0)]"
      style={{ minHeight: 520 }}
      onMouseEnter={stop}
      onMouseLeave={start}
      data-ocid="hero-carousel"
    >
      {/* Background image */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${transitioning ? "opacity-0" : "opacity-100"}`}
      >
        <img
          key={shoe.id}
          src={shoe.images[0]}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${gradient}`} />
        {/* Vertical gradient overlay at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0_0)]/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-16 flex items-center min-h-[520px]">
        {/* Left: Text */}
        <div
          className={`flex-1 space-y-6 max-w-xl transition-all duration-500 ${transitioning ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"}`}
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground border border-border px-3 py-1">
              {shoe.brand}
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
              {shoe.category} · {shoe.shoeType}
            </span>
          </div>

          <DiscountBadge percent={shoe.discountPercent} size="lg" />

          <div className="space-y-1">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-accent">
              Deals of the Day
            </p>
            <h1
              className="font-display font-black text-foreground leading-none"
              style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
            >
              {shoe.name.split(" ").map((word, wi) => (
                <span key={`${shoe.id}-w${wi}`} className="block">
                  {word.toUpperCase()}
                </span>
              ))}
            </h1>
          </div>

          <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
            {shoe.description}
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="font-display font-black text-4xl text-foreground">
              ${shoe.salePrice}
            </span>
            <span className="text-muted-foreground line-through text-xl">
              ${shoe.originalPrice}
            </span>
            <span className="text-accent font-bold text-sm">
              Save ${shoe.originalPrice - shoe.salePrice}
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Link to="/shoes/$shoeId" params={{ shoeId: shoe.id }}>
              <Button
                className="bg-accent hover:bg-accent/85 text-accent-foreground font-black tracking-[0.2em] uppercase px-8 py-6 text-sm rounded-sm shadow-elevated transition-smooth"
                data-ocid="hero-cta-shop"
              >
                SHOP NOW <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/catalog" search={{ category: undefined, q: "deals" }}>
              <Button
                variant="outline"
                className="font-bold tracking-[0.2em] uppercase px-8 py-6 text-sm rounded-sm border-border/60 hover:bg-muted hover:border-border transition-smooth"
                data-ocid="hero-cta-deals"
              >
                VIEW ALL DEALS
              </Button>
            </Link>
          </div>
        </div>

        {/* Right: Shoe image */}
        <div className="hidden lg:flex flex-1 items-center justify-center">
          <div
            className={`transition-all duration-500 ${transitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
          >
            <img
              key={`img-${shoe.id}`}
              src={shoe.images[0]}
              alt={shoe.name}
              className="w-full max-w-[500px] mx-auto object-contain drop-shadow-2xl"
              style={{ maxHeight: 420 }}
            />
          </div>
        </div>
      </div>

      {/* Slide counter */}
      <div className="absolute top-6 right-8 z-10 font-display font-black text-sm text-muted-foreground/60 hidden md:block">
        <span className="text-foreground text-lg">
          {String(active + 1).padStart(2, "0")}
        </span>
        <span className="mx-1">/</span>
        {String(shoes.length).padStart(2, "0")}
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-card/60 border border-border/60 text-foreground hover:bg-card hover:border-border transition-smooth rounded-sm backdrop-blur-sm"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-card/60 border border-border/60 text-foreground hover:bg-card hover:border-border transition-smooth rounded-sm backdrop-blur-sm"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      {shoes.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {shoes.map((_, i) => (
            <button
              key={SLIDE_KEYS[i] ?? i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1 rounded-full transition-all duration-400 ${i === active ? "bg-accent w-10" : "bg-foreground/30 w-4 hover:bg-foreground/50"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Countdown Timer ─────────────────────────────────────────────────────────

function getRemainingTime(targetHour: number) {
  const now = new Date();
  const end = new Date(now);
  end.setHours(targetHour, 0, 0, 0);
  if (end <= now) end.setDate(end.getDate() + 1);
  const diff = end.getTime() - now.getTime();
  return {
    h: Math.floor(diff / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

function useCountdown(targetHour: number) {
  const [remaining, setRemaining] = useState(() =>
    getRemainingTime(targetHour),
  );
  useEffect(() => {
    const id = setInterval(
      () => setRemaining(getRemainingTime(targetHour)),
      1000,
    );
    return () => clearInterval(id);
  }, [targetHour]);
  return remaining;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-card border border-border/60 w-14 h-14 flex items-center justify-center rounded-sm">
        <span className="font-display font-black text-2xl text-foreground tabular-nums">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1.5">
        {label}
      </span>
    </div>
  );
}

// ─── Features bar ─────────────────────────────────────────────────────────────

const FEATURES = [
  { icon: Truck, label: "Free Shipping", desc: "On orders over $75" },
  { icon: Shield, label: "2-Year Warranty", desc: "Quality guaranteed" },
  { icon: Zap, label: "Express Delivery", desc: "2–3 business days" },
  { icon: RefreshCw, label: "Easy Returns", desc: "30-day hassle-free" },
];

// ─── Categories ───────────────────────────────────────────────────────────────

const CATEGORIES = [
  {
    label: "Men",
    sub: "150+ styles",
    image: "/assets/generated/cat-men.dim_600x600.jpg",
    category: "Men" as const,
  },
  {
    label: "Women",
    sub: "120+ styles",
    image: "/assets/generated/cat-women.dim_600x600.jpg",
    category: "Women" as const,
  },
  {
    label: "Kids",
    sub: "80+ styles",
    image: "/assets/generated/cat-kids.dim_600x600.jpg",
    category: "Kids" as const,
  },
  {
    label: "Sale",
    sub: "Up to 40% off",
    image: "/assets/generated/cat-sale.dim_600x600.jpg",
    category: undefined,
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

const REVIEWS = [
  {
    name: "Marcus T.",
    rating: 5,
    text: "The Velocity Pro X is insane — PR'd my 10K by 40 seconds. Worth every penny.",
    product: "Velocity Pro X",
  },
  {
    name: "Jasmine R.",
    rating: 5,
    text: "Aurora Blaze fits like a glove. Light, responsive, and turns heads at the gym.",
    product: "Aurora Blaze",
  },
  {
    name: "Dario M.",
    rating: 5,
    text: "Premium quality, fast shipping, and the deal I got was unreal. 40% off!",
    product: "Phantom Strike",
  },
];

const SKEL_KEYS = ["d1", "d2", "d3", "d4"];
const FEAT_KEYS = ["f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8"];
const NEW_KEYS = ["n1", "n2", "n3", "n4"];

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function Home() {
  const { data: dealsShoes, isLoading: dealsLoading } = useDealsOfTheDay();
  const { data: featuredShoes, isLoading: featuredLoading } =
    useFeaturedShoes();
  const { data: allShoes } = useShoes();
  const countdown = useCountdown(23); // deal ends at 11 PM

  const newArrivals = allShoes
    ? [...allShoes].sort((a, b) => b.createdAt - a.createdAt).slice(0, 4)
    : [];

  return (
    <div className="flex flex-col">
      {/* Hero Carousel */}
      {dealsLoading ? (
        <Skeleton className="w-full" style={{ minHeight: 520 }} />
      ) : (
        <HeroCarousel shoes={dealsShoes ?? []} />
      )}

      {/* Features strip */}
      <div className="bg-muted/30 border-y border-border/60">
        <div className="container mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-5">
          {FEATURES.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 border border-accent/20 rounded-sm shrink-0">
                <Icon className="w-4 h-4 text-accent" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black uppercase tracking-wider text-foreground">
                  {label}
                </p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shop by Category */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-baseline justify-between mb-8"
          >
            <h2 className="font-display font-black text-3xl tracking-tight text-foreground">
              SHOP BY CATEGORY
            </h2>
            <Link
              to="/catalog"
              search={{ category: undefined, q: undefined }}
              className="text-xs text-muted-foreground hover:text-foreground uppercase tracking-[0.2em] font-bold flex items-center gap-1 transition-colors"
            >
              Browse All <ArrowRight className="w-3 h-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map(({ label, sub, image, category }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to="/catalog"
                  search={{
                    category: category as string | undefined,
                    q: label === "Sale" ? "sale" : undefined,
                  }}
                  className="group block relative overflow-hidden bg-card border border-border rounded-sm aspect-square"
                  data-ocid={`category-${label.toLowerCase()}`}
                >
                  <img
                    src={image}
                    alt={label}
                    className="w-full h-full object-cover opacity-55 group-hover:opacity-75 group-hover:scale-105 transition-all duration-600"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0_0)]/90 via-[oklch(0.08_0_0)]/30 to-transparent" />

                  {label === "Sale" && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent text-accent-foreground text-xs font-black px-2.5 py-1 uppercase tracking-widest rounded-sm">
                        UP TO 40% OFF
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="font-display font-black text-2xl text-foreground tracking-[0.1em] leading-none">
                      {label.toUpperCase()}
                    </p>
                    <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mt-1.5 flex items-center gap-1.5">
                      {sub}
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Releases */}
      <section className="bg-muted/20 py-16 border-t border-border/60">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-baseline justify-between mb-8"
          >
            <div>
              <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-1">
                Handpicked for you
              </p>
              <h2 className="font-display font-black text-3xl tracking-tight text-foreground">
                FEATURED RELEASES
              </h2>
            </div>
            <Link
              to="/catalog"
              search={{ category: undefined, q: undefined }}
              className="text-xs text-muted-foreground hover:text-foreground uppercase tracking-[0.2em] font-bold flex items-center gap-1 transition-colors"
            >
              See All <ArrowRight className="w-3 h-3" />
            </Link>
          </motion.div>

          {featuredLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {FEAT_KEYS.map((k) => (
                <Skeleton key={k} className="h-80 w-full" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(featuredShoes ?? []).slice(0, 8).map((shoe, i) => (
                <motion.div
                  key={shoe.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <ShoeCard shoe={shoe} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Deals of the Day with Countdown */}
      <section
        className="bg-[oklch(0.10_0_0)] py-16 border-t border-border/60"
        data-ocid="deals-section"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-between gap-6 mb-10"
          >
            <div>
              <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-1">
                Limited time only
              </p>
              <h2 className="font-display font-black text-3xl tracking-tight text-foreground">
                DEALS OF THE DAY
              </h2>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="w-4 h-4 text-accent" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  Ends in
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CountdownUnit value={countdown.h} label="Hrs" />
                <span className="font-display font-black text-2xl text-muted-foreground/60 mb-5">
                  :
                </span>
                <CountdownUnit value={countdown.m} label="Min" />
                <span className="font-display font-black text-2xl text-muted-foreground/60 mb-5">
                  :
                </span>
                <CountdownUnit value={countdown.s} label="Sec" />
              </div>
            </div>
          </motion.div>

          {dealsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {SKEL_KEYS.map((k) => (
                <Skeleton key={k} className="h-80 w-full" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(dealsShoes ?? []).slice(0, 4).map((shoe, i) => (
                <motion.div
                  key={shoe.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ShoeCard shoe={shoe} />
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <Link to="/catalog" search={{ category: undefined, q: "deals" }}>
              <Button
                variant="outline"
                className="font-black tracking-[0.2em] uppercase px-10 py-5 text-sm rounded-sm border-border/60 hover:bg-muted hover:border-accent/40 transition-smooth"
                data-ocid="deals-view-all"
              >
                VIEW ALL DEALS <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Full-width Banner CTA */}
      <section className="relative overflow-hidden border-t border-border/60">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/promo-banner.dim_1200x400.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.08_0_0)]/95 via-[oklch(0.08_0_0)]/80 to-[oklch(0.08_0_0)]/60" />
        </div>
        <div className="relative z-10 container mx-auto px-6 py-20 text-center md:text-left md:flex md:items-center md:justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 max-w-2xl"
          >
            <p className="text-accent font-black uppercase tracking-[0.3em] text-sm">
              Exclusive Limited Offer
            </p>
            <h2
              className="font-display font-black text-foreground leading-none"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
            >
              JUST DO IT YOUR WAY.
              <br />
              <span className="text-accent">UP TO 50% OFF</span>
            </h2>
            <p className="text-muted-foreground text-base max-w-lg">
              Selected styles. Premium performance at extraordinary prices. Your
              next personal best starts here.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 md:mt-0 flex flex-col sm:flex-row md:flex-col gap-3 shrink-0"
          >
            <Link to="/catalog" search={{ category: undefined, q: "sale" }}>
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/85 text-accent-foreground font-black tracking-[0.2em] uppercase px-10 py-6 text-sm rounded-sm shadow-elevated transition-smooth w-full md:w-auto"
                data-ocid="banner-cta-primary"
              >
                SHOP THE SALE
              </Button>
            </Link>
            <Link to="/catalog" search={{ category: undefined, q: undefined }}>
              <Button
                variant="outline"
                size="lg"
                className="font-black tracking-[0.2em] uppercase px-10 py-6 text-sm rounded-sm border-border/60 hover:bg-muted hover:border-border transition-smooth w-full md:w-auto"
                data-ocid="banner-cta-secondary"
              >
                VIEW COLLECTION
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="bg-background py-16 border-t border-border/60">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-baseline justify-between mb-8"
          >
            <div>
              <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-1">
                Just dropped
              </p>
              <h2 className="font-display font-black text-3xl tracking-tight text-foreground">
                NEW ARRIVALS
              </h2>
            </div>
            <Link
              to="/catalog"
              search={{ category: undefined, q: undefined }}
              className="text-xs text-muted-foreground hover:text-foreground uppercase tracking-[0.2em] font-bold flex items-center gap-1 transition-colors"
            >
              See All <ArrowRight className="w-3 h-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {newArrivals.length === 0
              ? NEW_KEYS.map((k) => (
                  <Skeleton key={k} className="h-80 w-full" />
                ))
              : newArrivals.map((shoe, i) => (
                  <motion.div
                    key={shoe.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <ShoeCard shoe={shoe} />
                  </motion.div>
                ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted/20 py-16 border-t border-border/60">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <p className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-1">
              Real runners, real results
            </p>
            <h2 className="font-display font-black text-3xl tracking-tight text-foreground">
              WHAT THEY SAY
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map(({ name, rating, text, product }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-card border border-border/60 rounded-sm p-6 space-y-4"
              >
                <div className="flex gap-0.5">
                  {Array.from(
                    { length: rating },
                    (_, si) => `star-${name}-${si}`,
                  ).map((starKey) => (
                    <Star
                      key={starKey}
                      className="w-4 h-4 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  "{text}"
                </p>
                <div>
                  <p className="font-bold text-foreground text-sm">{name}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5">
                    {product}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo code strip */}
      <div className="bg-accent/10 border-t border-accent/20 py-4">
        <div className="container mx-auto px-6 flex flex-wrap items-center justify-center gap-3 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-foreground">
            Use code
          </span>
          <span className="font-mono font-black text-foreground bg-card border border-border px-3 py-1 text-sm rounded-sm tracking-widest">
            SOLE15
          </span>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-foreground">
            for 15% off your first order
          </span>
          <Link to="/catalog" search={{ category: undefined, q: undefined }}>
            <Button
              size="sm"
              className="bg-accent hover:bg-accent/85 text-accent-foreground font-black tracking-widest uppercase text-xs px-5 rounded-sm ml-2"
              data-ocid="promo-strip-cta"
            >
              SHOP NOW
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
