import { Container } from "@/components/layout/Container";
import { HeroMedia } from "./HeroMedia";
import { HeroText } from "./HeroText";

/**
 * Home page hero. Server component: only the media and the text animate.
 *
 * Height follows the ARTWORK, not just the screen, so packs and faces are
 * never cropped:
 * - Mobile: fills the screen, but never shorter than 190vw (the headline would
 *   touch the face) or taller than 222vw (the artwork's own ratio).
 * - 640px and up: locked to the banner's 1440 x 780 ratio.
 */
export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative h-svh max-h-[222vw] min-h-[190vw] w-full overflow-hidden bg-cream-50 sm:aspect-1440/780 sm:h-auto sm:max-h-none sm:min-h-104"
    >
      <HeroMedia />

      {/* The empty area of the artwork: from below the navbar (top-21) down to
          the face on mobile / the rice packs on desktop. Text is centered in it.
          pointer-events-none or this layer swallows swipes on the carousel. */}
      <div className="pointer-events-none absolute inset-x-0 top-21 bottom-[120vw] z-10 flex items-center sm:bottom-[46%]">
        <Container>
          <HeroText />
        </Container>
      </div>
    </section>
  );
}
