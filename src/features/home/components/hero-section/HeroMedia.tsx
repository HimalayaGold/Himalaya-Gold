"use client";

import { useState } from "react";
import Image, { getImageProps } from "next/image";
import { motion, type PanInfo } from "framer-motion";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { cn } from "@/lib/utils";
import { HERO_DESKTOP_IMAGE, HERO_SLIDES } from "./data";

const SLIDE_INTERVAL_MS = 5000;
/** Horizontal travel (px) before a drag counts as a swipe, not a shaky tap. */
const SWIPE_THRESHOLD_PX = 40;

/**
 * Cross-fade without a "dip": the new slide fades in ON TOP while the old one
 * stays solid underneath, then the old one is hidden once it is fully covered.
 * `invisible` also hides inactive slides from screen readers.
 */
const SLIDE_ACTIVE = "visible z-10 opacity-100 transition-opacity duration-1000 ease-out";
const SLIDE_INACTIVE =
  "invisible z-0 opacity-0 transition-[opacity,visibility] delay-1000 duration-0";

/**
 * The first banner the visitor sees, and the page's LCP image.
 * <picture> lets the browser download ONLY the file for its screen size. Two
 * next/image tags toggled with CSS and marked `priority` would download both.
 */
function LeadBanner() {
  const [firstSlide] = HERO_SLIDES;
  const shared = { alt: firstSlide.imageAlt, fill: true, sizes: "100vw", quality: 90 };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...shared, src: HERO_DESKTOP_IMAGE });
  const {
    props: { alt, ...mobileProps },
  } = getImageProps({
    ...shared,
    src: firstSlide.image,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={desktopSrcSet} sizes="100vw" />
      <img {...mobileProps} alt={alt} className="object-cover object-bottom" />
    </picture>
  );
}

/**
 * Hero artwork.
 * - 640px and up: one static banner.
 * - Below 640px: a carousel driven by HERO_SLIDES (auto-play and swipe,
 *   no visible controls). With a single slide it is simply a still image.
 */
export function HeroMedia() {
  const [isPaused, setIsPaused] = useState(false);
  const { activeIndex, goTo } = useAutoAdvance({
    count: HERO_SLIDES.length,
    intervalMs: SLIDE_INTERVAL_MS,
    paused: isPaused,
  });

  const handlePanEnd = (_event: PointerEvent, info: PanInfo) => {
    setIsPaused(false);
    if (Math.abs(info.offset.x) < SWIPE_THRESHOLD_PX) return;
    goTo(activeIndex + (info.offset.x < 0 ? 1 : -1));
  };

  return (
    <motion.div
      initial={{ scale: 1.06 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      onPanStart={() => setIsPaused(true)}
      onPanEnd={handlePanEnd}
      // touch-pan-y: vertical drags still scroll the page, horizontal ones reach us
      className="absolute inset-0 origin-bottom touch-pan-y"
    >
      {HERO_SLIDES.map((slide, index) => {
        const isLead = index === 0;
        return (
          <div
            key={slide.id}
            className={cn(
              "absolute inset-0",
              index === activeIndex ? SLIDE_ACTIVE : SLIDE_INACTIVE,
              // Desktop shows the lead banner only, whatever the mobile index is.
              isLead ? "sm:visible sm:opacity-100" : "sm:hidden"
            )}
          >
            {isLead ? (
              <LeadBanner />
            ) : (
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                sizes="100vw"
                quality={90}
                draggable={false}
                className="object-cover object-bottom"
              />
            )}
          </div>
        );
      })}
    </motion.div>
  );
}
