import type { Product } from "@/types/product";

/**
 * Products for the home showcase, in display order.
 * The first entry is featured on load.
 *
 * Names match the printed packs. Image paths match the real file names,
 * including the "primium" spelling in two of them.
 *
 * TODO: descriptions are draft copy, confirm them with the client.
 * TODO: buyHref pages are built in the Product Details step (404 until then).
 */
export const SHOWCASE_PRODUCTS: Product[] = [
  {
    id: "premium-minikit",
    name: "Premium Minikit Rice",
    description:
      "Our signature Minikit, known for its fine grains, soft texture and pleasant aroma. It cooks up fluffy and non-sticky every time, making it an easy choice for daily meals and special dishes alike.",
    image: "/images/product/primium_minikit.webp",
    imageAlt: "Himalaya Gold Premium Minikit rice pack in maroon",
    buyHref: "/products/premium-minikit",
  },
  {
    id: "exclusive-minikit",
    name: "Exclusive Minikit Rice",
    description:
      "A special Minikit for tables where rice takes centre stage. Sortex-cleaned and naturally seasoned, it brings an inviting aroma and a soft, even bite to family lunches and festive spreads.",
    image: "/images/product/exclusive_minikit.webp",
    imageAlt: "Himalaya Gold Exclusive Minikit rice pack in dark green",
    buyHref: "/products/exclusive-minikit",
  },
  {
    id: "superior-minikit",
    name: "Superior Minikit Rice",
    description:
      "Dependable Minikit quality for the everyday kitchen. Clean, sorted grains with a traditional taste that pairs beautifully with dal, fish curry and all your home-cooked favourites.",
    image: "/images/product/superior_minikit.webp",
    imageAlt: "Himalaya Gold Superior Minikit rice pack in golden brown",
    buyHref: "/products/superior-minikit",
  },
  {
    id: "xxxl-banskathi",
    name: "XXXL Banskathi Rice",
    description:
      "Long, slender Banskathi grains with a delicate aroma and a light, fluffy texture when cooked. They hold their shape beautifully, from simple steamed rice to pulao and festive meals.",
    image: "/images/product/xxxl_banskathi.webp",
    imageAlt: "Himalaya Gold XXXL Banskathi rice pack in blue",
    buyHref: "/products/xxxl-banskathi",
  },
  {
    id: "premium-4094",
    name: "Premium 4094 Rice",
    description:
      "Carefully sorted, naturally seasoned and full of comforting, traditional taste. Premium 4094 suits generous family meals as well as simple everyday cooking.",
    image: "/images/product/primium_4094.webp",
    imageAlt: "Himalaya Gold Premium 4094 rice pack in olive green",
    buyHref: "/products/premium-4094",
  },
  {
    id: "premium-10-10",
    name: "Premium 10-10 Rice",
    description:
      "A wholesome everyday rice with clean, sorted grains and an honest, traditional taste. Made for hearty Bengali meals and the dishes your family comes back to.",
    image: "/images/product/premium_10_10.webp",
    imageAlt: "Himalaya Gold Premium 10-10 rice pack in purple",
    buyHref: "/products/premium-10-10",
  },
];