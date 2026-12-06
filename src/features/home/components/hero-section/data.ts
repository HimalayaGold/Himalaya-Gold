import type { HeroSlide } from "@/types/heroSlide";

/** Static banner for tablet and desktop (640px and up). Artwork ratio 1440 x 780. */
export const HERO_DESKTOP_IMAGE = "/images/banner/himalaya_banner_desktop.webp";

/**
 * Mobile carousel slides (below 640px), in display order. Same order as the
 * Products section, so the page tells one story.
 *
 * To add a slide: put the image in public/images/banner/ and append an entry.
 * Dots, swipe and auto-play switch on by themselves from the second slide.
 *
 * Artwork rules, so the shared headline stays readable on every slide:
 * - same 412 x 917 ratio (export at 1236 x 2751 for sharp phones)
 * - keep the top 40% light and empty, that is where the text sits
 *
 * The first slide is the one that loads first, so keep the strongest one there.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "premium-minikit",
    image: "/images/banner/himalaya_premium_minikit_banner_mobile.webp",
    // Also the alt text of the desktop banner, which shows the whole range,
    // so it doesn't name a single product.
    imageAlt:
      "Himalaya Gold rice packaging beside a woman in a yellow dress, with green paddy fields behind",
  },
  {
    id: "exclusive-minikit",
    image: "/images/banner/himalaya_exclusive_minikit_banner_mobile.webp",
    imageAlt: "Himalaya Gold Exclusive Minikit rice pack in dark green",
  },
  {
    id: "superior-minikit",
    image: "/images/banner/himalaya_superior_minikit_banner_mobile.webp",
    imageAlt: "Himalaya Gold Superior Minikit rice pack in golden brown",
  },
  {
    id: "xxxl-banskathi",
    image: "/images/banner/himalaya_xxxl_banskathi_banner_mobile.webp",
    imageAlt: "Himalaya Gold XXXL Banskathi rice pack in blue",
  },
  {
    id: "premium-4094",
    image: "/images/banner/himalaya_premium_4094_banner_mobile.webp",
    imageAlt: "Himalaya Gold Premium 4094 rice pack in olive green",
  },
  {
    id: "premium-10-10",
    image: "/images/banner/himalaya_premium_10_10_banner_mobile.webp",
    imageAlt: "Himalaya Gold Premium 10-10 rice pack in purple",
  },
];
