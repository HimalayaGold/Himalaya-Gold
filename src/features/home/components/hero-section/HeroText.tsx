"use client";

import { motion } from "framer-motion";
import { SLOGAN_FLOURISHES, SLOGAN_VIEWBOX, SLOGAN_WORDS } from "./sloganPaths";

/** Real text for screen readers and search engines. The drawing below is decorative. */
const SLOGAN = "ভালোবাসার সাথে প্রতি পাতে";

/** Soft start and soft landing, like a hand moving a pen. */
const EASE_PEN: [number, number, number, number] = [0.5, 0, 0.2, 1];

/**
 * The slogan is "written" in this order (seconds). The top curve and line one
 * finish together, because the curve ends at the last letter of that line.
 */
const TIMELINE = {
  bigHeart: { delay: 0.2, duration: 0.6 },
  topCurve: { delay: 0.65, duration: 1 },
  lineOne: { delay: 0.45, duration: 1.2 },
  smallHeart: { delay: 1.45, duration: 0.45 },
  bottomCurve: { delay: 1.75, duration: 0.75 },
  lineTwo: { delay: 2.15, duration: 0.9 },
  heartbeat: { delay: 2.95, duration: 1.1 },
} as const;

/**
 * Area the masks cover. It must be spelled out, x and y included: by default a
 * mask starts 10% to the left and above, which cuts off the right and bottom.
 * The margin keeps rounded ends from being clipped.
 */
const MASK_AREA = {
  x: -10,
  y: -10,
  width: SLOGAN_VIEWBOX.width + 20,
  height: SLOGAN_VIEWBOX.height + 20,
  maskUnits: "userSpaceOnUse",
} as const;

/** Width of the soft edge on the text reveal, in SVG units. */
const FEATHER = 80;

interface RevealMaskProps {
  id: string;
  timing: { delay: number; duration: number };
}

interface PenMaskProps extends RevealMaskProps {
  /** The line the pen follows. */
  pen: string;
  /** Wider than the shape's thickest point, so the mask uncovers all of it. */
  penWidth: number;
}

/**
 * Uncovers a shape along the pen line. Animating the stroke of the shape itself
 * would lose its thick-to-thin look, so we draw a fat line in a mask instead.
 */
function PenMask({ id, pen, penWidth, timing }: PenMaskProps) {
  return (
    <mask id={id} {...MASK_AREA}>
      <motion.path
        d={pen}
        fill="none"
        stroke="white"
        strokeWidth={penWidth}
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ ...timing, ease: EASE_PEN }}
      />
    </mask>
  );
}

interface WipeMaskProps extends RevealMaskProps {
  /** Left and right edge of the text line, so the reveal starts at its first letter. */
  from: number;
  to: number;
}

/** Uncovers a line of text from left to right with a soft edge. */
function WipeMask({ id, timing, from, to }: WipeMaskProps) {
  const { y, height } = MASK_AREA;
  const width = to - from;
  return (
    <mask id={id} {...MASK_AREA}>
      <motion.g
        initial={{ x: -(width + FEATHER) }}
        animate={{ x: 0 }}
        transition={{ ...timing, ease: EASE_PEN }}
      >
        <rect x={from} y={y} width={width} height={height} fill="white" />
        <rect x={to} y={y} width={FEATHER} height={height} fill="url(#slogan-feather)" />
      </motion.g>
    </mask>
  );
}

interface HeartProps {
  shape: string;
  maskId: string;
}

/** A heart that beats twice, like a real one, once the slogan is complete. */
function Heart({ shape, maskId }: HeartProps) {
  return (
    <motion.g
      initial={{ scale: 1 }}
      animate={{ scale: [1, 1.22, 1, 1.14, 1] }}
      transition={{ ...TIMELINE.heartbeat, ease: "easeInOut" }}
    >
      <path d={shape} fillRule="evenodd" mask={`url(#${maskId})`} />
    </motion.g>
  );
}

/**
 * Hero slogan, matching the one printed on every pack: "ভালোবাসার সাথে প্রতি পাতে"
 * ("With love, on every plate"), in brand red.
 *
 * It is written on screen once, on load: the heart is drawn, its curve flows over
 * the first line, the small heart leads into the second line, then both hearts beat.
 *
 * Width follows the viewport because the artwork does too: the slogan must always
 * fit the empty area above the packs.
 */
export function HeroText() {
  const { bigHeart, topCurve, smallHeart, bottomCurve } = SLOGAN_FLOURISHES;

  return (
    <h1 className="mx-auto w-[90vw] max-w-md text-brick-500 sm:mx-0 sm:w-[40vw] sm:max-w-none lg:w-[44vw] lg:max-w-[43rem]">
      <span lang="bn" className="sr-only">
        {SLOGAN}
      </span>

      <svg
        viewBox={`0 0 ${SLOGAN_VIEWBOX.width} ${SLOGAN_VIEWBOX.height}`}
        fill="currentColor"
        aria-hidden="true"
        className="block h-auto w-full overflow-visible"
      >
        <defs>
          <linearGradient id="slogan-feather">
            <stop offset="0" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <PenMask
            id="slogan-big-heart"
            pen={bigHeart.pen}
            penWidth={24}
            timing={TIMELINE.bigHeart}
          />
          <PenMask
            id="slogan-top-curve"
            pen={topCurve.pen}
            penWidth={16}
            timing={TIMELINE.topCurve}
          />
          <PenMask
            id="slogan-small-heart"
            pen={smallHeart.pen}
            penWidth={14}
            timing={TIMELINE.smallHeart}
          />
          <PenMask
            id="slogan-bottom-curve"
            pen={bottomCurve.pen}
            penWidth={10}
            timing={TIMELINE.bottomCurve}
          />
          <WipeMask id="slogan-line-one" timing={TIMELINE.lineOne} from={0} to={540} />
          <WipeMask id="slogan-line-two" timing={TIMELINE.lineTwo} from={410} to={738} />
        </defs>

        <Heart shape={bigHeart.shape} maskId="slogan-big-heart" />
        <path d={topCurve.shape} mask="url(#slogan-top-curve)" />
        <g mask="url(#slogan-line-one)">
          {SLOGAN_WORDS.lineOne.map((word) => (
            <path key={word} d={word} />
          ))}
        </g>

        <Heart shape={smallHeart.shape} maskId="slogan-small-heart" />
        <path d={bottomCurve.shape} mask="url(#slogan-bottom-curve)" />
        <g mask="url(#slogan-line-two)">
          {SLOGAN_WORDS.lineTwo.map((word) => (
            <path key={word} d={word} />
          ))}
        </g>
      </svg>
    </h1>
  );
}
