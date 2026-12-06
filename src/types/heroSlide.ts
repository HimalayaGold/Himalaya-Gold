export interface HeroSlide {
  /** Stable identifier - used as the React key. */
  id: string;
  image: string;
  /** Describes the artwork (a11y + SEO). Don't repeat the headline. */
  imageAlt: string;
}
