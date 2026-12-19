"use client";

import { useRef, useState } from "react";

import Image from "next/image";

import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

import {
  MapPin,
  RefreshCw,
  UserRound,
  Sparkles,
  Code2,
  BrainCircuit,
  GraduationCap,
  MoveHorizontal,
} from "lucide-react";

// ========================================
// PROFESSIONAL LINKS
// ========================================

const LINKEDIN_URL =
  "https://www.linkedin.com/in/manali-gandhi-44b465384/";

// ========================================
// PROFESSIONAL INTERESTS
// ========================================

const interests = [
  {
    icon: BrainCircuit,
    label: "Artificial Intelligence",
  },
  {
    icon: Code2,
    label: "Full Stack Development",
  },
  {
    icon: GraduationCap,
    label: "Research & Innovation",
  },
  {
    icon: Sparkles,
    label: "Continuous Learning",
  },
];

// ========================================
// CUSTOM LINKEDIN ICON
// ========================================

function LinkedInIcon({
  size = 16,
}: {
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >

      <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.75A1.75 1.75 0 1 1 6.5 4.25a1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.2c0-1.25-.45-2.1-1.6-2.1-1.25 0-1.9.85-1.9 2.1V19h-3V9h3v1.35A3.4 3.4 0 0 1 15.4 8.8c2.1 0 3.6 1.35 3.6 4.25Z" />

    </svg>
  );
}

// ========================================
// INTERACTIVE PROFESSIONAL IDENTITY CARD
// ========================================

export default function IdentityCard() {

  const [flipped, setFlipped] =
    useState(false);

  const [photoFailed, setPhotoFailed] =
    useState(false);

  const [qrFailed, setQrFailed] =
    useState(false);

  const reduceMotion =
    useReducedMotion();

  const wasDragged =
    useRef(false);

  const displacement =
    useMotionValue(0);

  // ========================================
  // SPRING ANIMATION
  // ========================================

  const spring = useSpring(
    displacement,
    {
      stiffness: 120,
      damping: 10,
      mass: 0.9,
    }
  );

  const rotation = useTransform(
    spring,
    [-100, 0, 100],
    [-12, 0, 12]
  );

  // ========================================
  // CARD FLIP CONTROL
  // ========================================

  function flipCard() {
    setFlipped(
      (previous) => !previous
    );
  }

  return (

    <div
      className="
        relative flex w-full min-w-0
        flex-col items-center justify-center
        overflow-hidden rounded-[32px]
        bg-[#D5DEC1]/40
        px-3 pb-8 sm:px-5
      "
    >

      {/* ========================================
          BACKGROUND DECORATIONS
      ======================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-20 -top-20
          h-64 w-64 rounded-full
          bg-[#F4C6AA]/30
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-24 -left-24
          h-64 w-64 rounded-full
          bg-white/40
        "
      />

      {/* ========================================
          INTERACTIVE HANGING CARD
      ======================================== */}

      <motion.div

        onPointerDown={() => {
          wasDragged.current = false;
        }}

        onPanStart={() => {
          if (!reduceMotion) {
            wasDragged.current = true;
          }
        }}

        onPan={(_, info) => {
          if (reduceMotion) return;

          const movement = Math.max(
            -100,
            Math.min(100, info.offset.x)
          );

          displacement.set(movement);
        }}

        onPanEnd={() => {
          displacement.set(0);
        }}

        onPointerCancel={() => {
          displacement.set(0);
        }}

        style={{
          rotate: reduceMotion
            ? 0
            : rotation,

          transformOrigin: "top center",

          touchAction: "pan-y",
        }}

        className="
          relative z-10 flex w-full
          max-w-[270px] select-none
          flex-col items-center
        "
      >

        {/* ========================================
            LANYARD
        ======================================== */}

        <svg
          width="230"
          height="125"
          viewBox="0 0 230 125"
          aria-hidden="true"
          className="block max-w-full shrink-0"
        >

          <path
            d="M 65 -15 L 106 94 Q 115 110 124 94 L 165 -15"
            fill="none"
            stroke="#29352B"
            strokeWidth="22"
          />

          <path
            d="M 65 -15 L 106 94 Q 115 110 124 94 L 165 -15"
            fill="none"
            stroke="#65734D"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />

          <rect
            x="103"
            y="96"
            width="24"
            height="25"
            rx="5"
            fill="#B8BDB4"
            stroke="#65734D"
            strokeWidth="1.5"
          />

          <rect
            x="107"
            y="99"
            width="16"
            height="4"
            rx="2"
            fill="#FFFFFF"
            opacity="0.45"
          />

        </svg>

        {/* ========================================
            INTERACTIVE FLIP CARD
        ======================================== */}

        <button
          type="button"

          onClick={(event) => {

            if (
              event.detail !== 0 &&
              wasDragged.current
            ) {
              wasDragged.current = false;

              return;
            }

            flipCard();
          }}

          aria-label="Flip professional identity card"

          aria-pressed={flipped}

          aria-describedby="identity-card-instructions"

          className="
            relative block h-[490px]
            w-full max-w-[270px]
            cursor-pointer rounded-[24px]
            text-left outline-none
            focus-visible:ring-2
            focus-visible:ring-[#65734D]
            focus-visible:ring-offset-4
          "

          style={{
            perspective: "1200px",
            WebkitTapHighlightColor: "transparent",
          }}
        >

          <motion.span

            initial={false}

            animate={{
              rotateY: flipped ? 180 : 0,
            }}

            transition={{
              duration: reduceMotion ? 0 : 0.65,

              ease: [0.4, 0, 0.2, 1],
            }}

            className="relative block h-full w-full"

            style={{
              transformStyle: "preserve-3d",
            }}
          >

            {/* ========================================
                FRONT SIDE
            ======================================== */}

            <span

              aria-hidden={flipped}

              className="
                absolute inset-0 flex flex-col
                overflow-hidden rounded-[24px]
                border border-[#65734D]/20
                bg-white
                shadow-[0_20px_45px_rgba(41,53,43,0.18)]
              "

              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
              }}
            >

              {/* CARD HEADER */}

              <span
                className="
                  relative flex shrink-0
                  flex-col items-center
                  bg-[#D5DEC1]
                  px-5 pb-6 pt-5
                "
              >

                <span

                  aria-hidden="true"

                  className="
                    pointer-events-none absolute
                    right-0 top-0 h-20 w-20
                    rounded-bl-full bg-white/15
                  "
                />

                {/* CARD SLOT */}

                <span className="mb-4 h-2 w-10 rounded-full bg-[#65734D]/60" />

                {/* WEBSITE BRAND IDENTITY */}

                <span
                  className="
                    whitespace-nowrap
                    font-heading text-[13px]
                    font-bold tracking-tight
                    text-[#29352B]
                  "
                >

                  connect

                  <span className="text-[#65734D]">
                    With
                  </span>

                  Manali

                  <span className="ml-0.5 font-mono font-medium tracking-normal text-[#65734D]">
                    {"()"}
                  </span>

                </span>

                {/* ========================================
                    OPTIMIZED PROFESSIONAL PHOTOGRAPH
                ======================================== */}

                <span
                  className="
                    relative mt-5 flex
                    aspect-[3/4] w-[132px]
                    shrink-0 items-center
                    justify-center overflow-hidden
                    rounded-[16px] border-[3px]
                    border-white bg-white
                    shadow-[0_6px_20px_rgba(41,53,43,0.15)]
                  "
                >

                  {photoFailed ? (

                    <UserRound

                      size={60}

                      strokeWidth={1.2}

                      className="text-[#65734D]"

                    />

                  ) : (

                    <Image

                      src="/images/manali-profile.jpg"

                      alt="Professional portrait of Manali Gandhi"

                      width={132}

                      height={176}

                      loading="lazy"

                      decoding="async"

                      onError={() => {
                        setPhotoFailed(true);
                      }}

                      className="
                        pointer-events-none block
                        h-full w-full scale-[1.06]
                        object-cover object-center
                      "

                      draggable={false}

                    />

                  )}

                </span>

              </span>

              {/* ========================================
                  PROFESSIONAL INFORMATION
              ======================================== */}

              <span
                className="
                  flex min-h-0 flex-1
                  flex-col items-center
                  justify-between
                  px-4 pb-5 pt-5
                  text-center
                "
              >

                <span className="flex flex-col items-center">

                  <span
                    className="
                      font-heading text-[23px]
                      font-bold leading-tight
                      tracking-tight text-[#29352B]
                    "
                  >
                    Manali Gandhi
                  </span>

                  <span className="mt-3 text-xs font-semibold text-[#65734D]">
                    Full Stack Developer
                  </span>

                  <span className="mt-1 text-xs font-medium text-[#65734D]">
                    AI Engineer
                  </span>

                </span>

                {/* DIVIDER */}

                <span className="my-3 h-px w-full shrink-0 bg-[#D5DEC1]" />

                {/* PROFESSIONAL LOCATION */}

                <span className="flex items-center justify-center gap-1.5 text-xs text-[#29352B]/75">

                  <MapPin
                    size={13}
                    aria-hidden="true"
                  />

                  Dubai, UAE

                </span>

                {/* BRAND TAGLINE */}

                <span
                  className="
                    mt-3 rounded-full
                    bg-[#F4C6AA]
                    px-3 py-2
                    text-[9px] font-semibold
                    tracking-wider text-[#29352B]
                  "
                >

                  Explore. Interact. Connect.

                </span>

              </span>

            </span>

            {/* ========================================
                BACK SIDE
            ======================================== */}

            <span

              aria-hidden={!flipped}

              className="
                absolute inset-0 flex
                flex-col items-center
                overflow-hidden rounded-[24px]
                border border-[#65734D]
                bg-[#29352B]
                px-5 py-5 text-center
                shadow-[0_20px_45px_rgba(41,53,43,0.18)]
              "

              style={{
                backfaceVisibility: "hidden",

                WebkitBackfaceVisibility: "hidden",

                transform: "rotateY(180deg)",
              }}
            >

              {/* CARD SLOT */}

              <span className="mb-3 h-2 w-10 shrink-0 rounded-full bg-[#D5DEC1]/70" />

              <Sparkles
                size={24}
                aria-hidden="true"
                className="shrink-0 text-[#F4C6AA]"
              />

              {/* BACK CARD HEADING */}

              <span className="mt-3 font-heading text-2xl font-bold text-[#F4C6AA]">
                Beyond the code.
              </span>

              <span className="mt-2 font-serif text-sm italic leading-relaxed text-[#D5DEC1]">
                Building intelligent digital experiences.
              </span>

              <span className="my-4 h-px w-full shrink-0 bg-white/15" />

              {/* ========================================
                  PROFESSIONAL INTERESTS
              ======================================== */}

              <span className="flex w-full flex-col gap-3 text-left text-xs text-white/90">

                {interests.map((item) => {

                  const Icon = item.icon;

                  return (

                    <span
                      key={item.label}
                      className="flex items-center gap-3"
                    >

                      <Icon
                        size={17}
                        aria-hidden="true"
                        className="shrink-0 text-[#D5DEC1]"
                      />

                      {item.label}

                    </span>

                  );
                })}

              </span>

              {/* ========================================
                  LINKEDIN QR CODE
              ======================================== */}

              <span className="mt-auto flex shrink-0 flex-col items-center pt-3">

                {!qrFailed && (

                  <span className="flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-lg bg-white p-2">

                    <Image

                      src="/images/QR.png"

                      alt="QR code for Manali Gandhi's LinkedIn profile"

                      width={104}

                      height={104}

                      unoptimized

                      loading="lazy"

                      onError={() => {
                        setQrFailed(true);
                      }}

                      className="block h-full w-full object-contain"

                      draggable={false}

                    />

                  </span>

                )}

                {/* LINKEDIN QR INSTRUCTIONS */}

                <span className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#F4C6AA]">

                  <LinkedInIcon size={14} />

                  {qrFailed
                    ? "Connect with me on LinkedIn"
                    : "Scan to connect on LinkedIn"}

                </span>

                {/* BRAND SIGNATURE */}

                <span className="mt-2 whitespace-nowrap font-mono text-[10px] tracking-tight text-[#D5DEC1]">

                  connectWithManali() · 2026

                </span>

              </span>

            </span>

          </motion.span>

        </button>

      </motion.div>

      {/* ========================================
          INTERACTION CONTROLS
      ======================================== */}

      <div
        id="identity-card-instructions"
        className="relative z-10 mt-6 flex flex-col items-center gap-3"
      >

        {/* FLIP BUTTON */}

        <button

          type="button"

          onClick={flipCard}

          className="
            inline-flex items-center gap-2
            rounded-full
            border border-[#65734D]/20
            bg-white/50
            px-4 py-2
            text-xs font-medium text-[#29352B]
            transition-colors hover:bg-white
            focus-visible:ring-2
            focus-visible:ring-[#65734D]
            focus-visible:ring-offset-2
          "
        >

          <motion.span

            initial={false}

            animate={{
              rotate: flipped ? 180 : 0,
            }}

            transition={{
              duration: reduceMotion ? 0 : 0.4,
            }}

            className="inline-flex"
          >

            <RefreshCw
              size={14}
              aria-hidden="true"
            />

          </motion.span>

          {flipped
            ? "Show front"
            : "Flip card"}

        </button>

        {/* ========================================
            DIRECT LINKEDIN BUTTON
        ======================================== */}

        {flipped && (

          <a

            href={LINKEDIN_URL}

            target="_blank"

            rel="noopener noreferrer"

            className="
              inline-flex items-center gap-2
              rounded-full bg-[#29352B]
              px-4 py-2 text-xs font-medium
              text-white transition-colors
              hover:bg-[#65734D]
              focus-visible:ring-2
              focus-visible:ring-[#65734D]
              focus-visible:ring-offset-2
            "
          >

            <LinkedInIcon size={14} />

            Open LinkedIn

          </a>

        )}

        {/* ========================================
            SWING INSTRUCTIONS
        ======================================== */}

        {!reduceMotion && (

          <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-[#65734D]">

            <MoveHorizontal
              size={13}
              aria-hidden="true"
            />

            Drag gently to swing

          </p>

        )}

        {/* ========================================
            ACCESSIBILITY ANNOUNCEMENT
        ======================================== */}

        <span
          aria-live="polite"
          className="sr-only"
        >

          {flipped
            ? "Back of identity card displayed"
            : "Front of identity card displayed"}

        </span>

      </div>

    </div>
  );
}