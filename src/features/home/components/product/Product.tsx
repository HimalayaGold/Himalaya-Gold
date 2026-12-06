"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  type PanInfo,
  type Variants,
} from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { cn } from "@/lib/utils";
import { SHOWCASE_PRODUCTS } from "./data";

/** How long each product stays featured. */
const STAY_MS = 4000;
/** Horizontal travel (px) before a touch counts as a swipe. */
const SWIPE_THRESHOLD_PX = 40;

/** Text: fast start, long settle (same curve as the hero). */
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Where a pack can stand. Translate is a percentage of the pack's own width, so
 * the numbers hold at any size. These are CSS classes, not Framer values, so the
 * two layouts can differ by breakpoint without any JavaScript:
 *
 * - Below lg: the featured pack is centered, previous and next peek in at the sides.
 * - lg and up: the featured pack is on the left, the next two line up behind it.
 *
 * `invisible` also removes a hidden pack from clicks, keyboard and screen readers.
 */
const SLOT = {
  featured: "z-30 translate-x-0 scale-100 rotate-0 opacity-100 lg:-rotate-8",
  next: "z-20 translate-x-[61%] scale-[0.68] rotate-5 opacity-90 lg:translate-x-[62%] lg:scale-[0.72] lg:rotate-0 lg:opacity-95",
  afterNext:
    "invisible z-10 translate-x-[110%] scale-50 rotate-10 opacity-0 lg:visible lg:translate-x-[109%] lg:scale-[0.55] lg:rotate-0 lg:opacity-80",
  waiting:
    "invisible z-0 translate-x-[120%] scale-50 rotate-10 opacity-0 lg:translate-x-[145%] lg:scale-40 lg:rotate-6",
  leaving: "invisible z-0 -translate-x-[110%] scale-50 -rotate-10 opacity-0",
  // On lg this pack leaves towards the text, so its opacity (4th value, same order
  // as the transition list on the <li>) fades faster than it moves.
  previous:
    "z-20 -translate-x-[61%] scale-[0.68] -rotate-5 opacity-90 lg:invisible lg:-translate-x-[38%] lg:scale-[0.82] lg:-rotate-20 lg:opacity-0 lg:[transition-duration:1100ms,1100ms,1100ms,500ms,1100ms]",
} as const;

/** `offset` = how many steps a pack is behind the featured one. */
function getSlot(offset: number, total: number): string {
  if (offset === 0) return SLOT.featured;
  if (offset === 1) return SLOT.next;
  if (offset === total - 1) return SLOT.previous;
  if (offset === 2) return SLOT.afterNext;
  if (offset === total - 2) return SLOT.leaving;
  return SLOT.waiting;
}

const textGroup: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.15, staggerChildren: 0.09 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: "easeIn" } },
};

const textItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

/**
 * "Products" showcase section.
 *
 * - Plays by itself: each product is featured for STAY_MS, then the packs move
 *   on one place. Loops forever.
 * - Only `activeIndex` is state. Every pack's position is derived from it, so
 *   auto-play, swipes, pack clicks and dots all run through the same animation.
 * - Every pack stays mounted and only transform/opacity change. That keeps the
 *   motion smooth and means the next image is already loaded.
 * - Starts when the section is on screen, so visitors see the first product first.
 * - Pauses while the mouse is over the text or the keyboard is inside the
 *   section, so "Buy Now" never changes product just before a click.
 *
 * Mobile order is heading, packs, text, button: the name sits directly under the
 * pack it describes. On lg the packs move to a second column.
 */
export function Product() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });
  const [isTextHovered, setIsTextHovered] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);

  const isPaused = !isInView || isTextHovered || hasKeyboardFocus;
  const total = SHOWCASE_PRODUCTS.length;
  const { activeIndex, goTo } = useAutoAdvance({
    count: total,
    intervalMs: STAY_MS,
    paused: isPaused,
  });
  const active = SHOWCASE_PRODUCTS[activeIndex];

  const handlePanEnd = (event: PointerEvent, info: PanInfo) => {
    // Touch only: a mouse drag also fires a click, which would move twice.
    if (event.pointerType !== "touch") return;
    if (Math.abs(info.offset.x) < SWIPE_THRESHOLD_PX) return;
    goTo(activeIndex + (info.offset.x < 0 ? 1 : -1));
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="products-heading"
      // Keyboard focus only: a clicked dot also keeps focus, and pausing on that
      // would stop auto-play for good.
      onFocusCapture={(event) =>
        setHasKeyboardFocus(event.target.matches(":focus-visible"))
      }
      onBlurCapture={() => setHasKeyboardFocus(false)}
      className="relative overflow-hidden bg-butter-100"
    >
      {/* Faint line-art pattern across the whole section (decorative) */}
      <Image
        src="/images/home/products-pattern.webp"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover opacity-40 lg:opacity-60"
      />

      {/* Circular paddy illustration, right side (decorative, desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-24 hidden aspect-square w-[34rem] -translate-y-1/2 lg:block xl:w-[40rem]"
      >
        <Image
          src="/images/home/paddy-circle.webp"
          alt=""
          fill
          sizes="40rem"
          className="object-contain"
        />
      </div>

      {/* Bottom padding is larger on mobile because the "Available on" bar
          overlaps the last 2rem of this section. */}
      <Container className="relative z-10 grid grid-cols-1 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:grid-cols-2 lg:gap-x-10 lg:py-20">
        <SectionHeading className="lg:self-end lg:text-left">
          <span id="products-heading">Products</span>
        </SectionHeading>

        {/* ---- Pack showcase ---- */}
        <div className="mt-6 min-w-0 [--pack:17rem] sm:mt-8 sm:[--pack:21rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center lg:[--pack:17rem] xl:[--pack:20rem]">
          {/* touch-pan-y: vertical drags scroll the page, horizontal ones swipe */}
          <motion.div
            onPanEnd={handlePanEnd}
            className="relative flex touch-pan-y justify-center lg:pl-7"
          >
            {/* Paddy circle as a backdrop for the featured pack (mobile) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[calc(var(--pack)*1.12)] -translate-1/2 lg:hidden"
            >
              <Image
                src="/images/home/paddy-circle.webp"
                alt=""
                fill
                sizes="24rem"
                className="object-contain"
              />
            </div>

            {/* Packs are absolute, so the list needs a size of its own */}
            <ul className="relative h-[calc(var(--pack)*1.25)] w-full shrink-0 lg:w-[calc(var(--pack)*2.09)]">
              {SHOWCASE_PRODUCTS.map((product, index) => {
                const offset = (index - activeIndex + total) % total;
                const isFeatured = offset === 0;

                return (
                  <li
                    key={product.id}
                    className={cn(
                      // Soft start, long settle: packs feel heavy, like real bags.
                      "absolute top-0 left-[calc(50%-var(--pack)/2)] w-(--pack) transition-[translate,scale,rotate,opacity,visibility] duration-[1100ms] ease-[cubic-bezier(0.45,0,0.1,1)] will-change-transform lg:left-0",
                      // Boxes overlap: without this, a pack's empty area blocks
                      // clicks on its neighbour.
                      "pointer-events-none",
                      getSlot(offset, total)
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => goTo(index)}
                      aria-pressed={isFeatured}
                      aria-label={`Show ${product.name}`}
                      className={cn(
                        "relative block aspect-4/5 w-full transition-transform duration-300 ease-out",
                        !isFeatured && "pointer-events-auto cursor-pointer hover:scale-106"
                      )}
                    >
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        draggable={false}
                        sizes="(min-width: 1280px) 320px, (min-width: 1024px) 272px, (min-width: 640px) 336px, 272px"
                        className="object-contain drop-shadow-xl"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Dots: the active one fills up to show when the next product comes */}
          <div
            role="group"
            aria-label="Choose product"
            className="flex justify-center lg:mt-2"
          >
            {SHOWCASE_PRODUCTS.map((product, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Show ${product.name}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex h-8 min-w-6 cursor-pointer items-center justify-center px-1"
                >
                  <span
                    className={cn(
                      "relative h-2 overflow-hidden rounded-full transition-all duration-500 lg:h-2.5",
                      isActive
                        ? "w-8 bg-maroon-950/25 lg:w-10"
                        : "w-2 bg-maroon-950/40 group-hover:bg-maroon-950/60 lg:w-2.5"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        // Remount on pause/resume: the timer restarts, so must the bar.
                        key={isPaused ? "paused" : "playing"}
                        initial={{ scaleX: isPaused ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: STAY_MS / 1000, ease: "linear" }}
                        className="absolute inset-0 origin-left rounded-full bg-brick-500"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ---- Text (animates per active product) ---- */}
        <div
          // Mouse only: on touch, "enter" fires on tap and never leaves.
          onPointerEnter={(event) => setIsTextHovered(event.pointerType === "mouse")}
          onPointerLeave={() => setIsTextHovered(false)}
          className="mt-4 min-w-0 text-center lg:mt-8 lg:self-start lg:text-left"
        >
          {/* min-h reserves space so the section doesn't jump between short and
              long descriptions. Screen readers hear changes only while paused,
              otherwise auto-play would interrupt them every few seconds. */}
          <div
            aria-live={isPaused ? "polite" : "off"}
            className="min-h-40 min-[390px]:min-h-34 sm:min-h-32 lg:min-h-44"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                variants={textGroup}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {/* ~28px Montserrat SemiBold, uppercase, measured from the design */}
                <motion.h3
                  variants={textItem}
                  className="text-xl font-semibold tracking-wide text-maroon-950 uppercase sm:text-2xl lg:text-[1.75rem]"
                >
                  {active.name}
                </motion.h3>
                <motion.p
                  variants={textItem}
                  className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-pretty text-maroon-950/80 sm:max-w-md sm:text-base lg:mx-0 lg:mt-4"
                >
                  {active.description}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          <Button
            href={active.buyHref}
            variant="primary"
            size="lg"
            className="mt-5 w-full max-w-xs shadow-lg shadow-brick-500/25 lg:mt-6 lg:w-auto lg:shadow-none"
          >
            Buy Now
          </Button>
        </div>
      </Container>
    </section>
  );
}
