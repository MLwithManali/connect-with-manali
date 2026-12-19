"use client";

import { useEffect, useRef, useState } from "react";

import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import {
  Briefcase,
  Code2,
  Monitor,
  Users,
  FolderOpen,
  GraduationCap,
  Database,
  Award,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { ACHIEVEMENTS } from "@/lib/research";

// ========================================
// ACHIEVEMENT ICONS
// ========================================

const achievementIcons = {
  briefcase: Briefcase,
  code: Code2,
  monitor: Monitor,
  users: Users,
  folder: FolderOpen,
  graduation: GraduationCap,
  database: Database,
  award: Award,
};

// ========================================
// ACCESSIBLE ANIMATED COUNTER
// ========================================

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const reduceMotion = useReducedMotion();

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || reduceMotion) return;

    let animationFrame: number;

    const duration = 1600;
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(eased * value));

      if (progress < 1) {
        animationFrame =
          requestAnimationFrame(updateCounter);
      }
    };

    animationFrame =
      requestAnimationFrame(updateCounter);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isInView, value, reduceMotion]);

  return (
    <span ref={ref}>
      {/* Visual counter animation */}

      <span aria-hidden="true">
        {reduceMotion ? value : count}
        {suffix}
      </span>

      {/* Stable value for screen readers */}

      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}

// ========================================
// MAIN ACHIEVEMENTS COMPONENT
// ========================================

export default function Achievements() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const reduceMotion = useReducedMotion();

  const [progress, setProgress] = useState(0);

  // ========================================
  // HORIZONTAL SCROLLING
  // ========================================

  const scrollCards = (
    direction: "left" | "right"
  ) => {
    const container = scrollRef.current;

    if (!container) return;

    const distance = Math.min(
      container.clientWidth * 0.8,
      650
    );

    container.scrollBy({
      left:
        direction === "left"
          ? -distance
          : distance,

      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  // ========================================
  // SCROLL PROGRESS
  // ========================================

  const updateProgress = () => {
    const container = scrollRef.current;

    if (!container) return;

    const maximum =
      container.scrollWidth -
      container.clientWidth;

    const percentage =
      maximum > 0
        ? (container.scrollLeft / maximum) * 100
        : 0;

    setProgress(
      Math.max(0, Math.min(100, percentage))
    );
  };

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="overflow-hidden scroll-mt-0 pt-0 pb-20 lg:pb-28"
    >
      {/* ========================================
          SECTION HEADING
      ======================================== */}

      <div className="section-container">
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-10 shrink-0 bg-olive"
            />

            <p className="text-xs font-medium uppercase tracking-[0.25em] text-olive">
              07 — Milestones &amp; Achievements
            </p>
          </div>

          <h2
            id="achievements-heading"
            className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl"
          >
            Numbers that
            <br />
            tell my story
            <span className="text-olive">.</span>
          </h2>

          <p className="accent-text mt-4 text-xl sm:text-2xl md:text-3xl">
            Every milestone represents a journey.
          </p>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-2xl text-sm leading-relaxed text-forest/70 md:text-base">
              A collection of meaningful achievements
              across software development, academic
              teaching, technical mentorship and
              continuous professional growth.
            </p>

            {/* ========================================
                NAVIGATION BUTTONS
            ======================================== */}

            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => scrollCards("left")}
                aria-label="Previous achievements"
                aria-controls="achievement-cards"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-forest/20 transition-colors hover:bg-sage"
              >
                <ArrowLeft
                  size={21}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollCards("right")}
                aria-label="Next achievements"
                aria-controls="achievement-cards"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white transition-colors hover:bg-olive"
              >
                <ArrowRight
                  size={21}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ========================================
          HORIZONTAL ACHIEVEMENT CARDS
      ======================================== */}

      <div className="section-container mt-12">
        <div
          id="achievement-cards"
          ref={scrollRef}
          onScroll={updateProgress}
          tabIndex={0}
          role="region"
          aria-label="Scrollable professional achievements"
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ACHIEVEMENTS.map(
            (achievement, index) => {
              const Icon =
                achievementIcons[achievement.icon];

              const isDark =
                achievement.color === "bg-forest";

              return (
                <motion.article
                  key={achievement.id}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 20 }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4 }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion
                      ? 0
                      : (index % 4) * 0.06,
                  }}
                  className={`
                    flex min-h-[310px]
                    w-[85%] max-w-[350px] shrink-0
                    snap-start flex-col
                    rounded-[2rem] border
                    border-forest/10 p-7
                    sm:w-[320px] md:p-9
                    ${achievement.color}
                    ${
                      isDark
                        ? "text-white"
                        : "text-forest"
                    }
                  `}
                >
                  {/* CARD ICON */}

                  <div className="flex items-center justify-between">
                    <div
                      className={`
                        flex h-14 w-14
                        items-center justify-center
                        rounded-2xl
                        ${
                          isDark
                            ? "bg-white/10"
                            : "bg-cream/80"
                        }
                      `}
                    >
                      <Icon
                        size={28}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <span
                      aria-hidden="true"
                      className={`
                        text-sm
                        ${
                          isDark
                            ? "text-white/90"
                            : "text-forest/90"
                        }
                      `}
                    >
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>
                  </div>

                  {/* ACCESSIBLE ANIMATED NUMBER */}

                  <p
                    className={`
                      mt-8 font-heading
                      text-6xl font-bold md:text-7xl
                      ${isDark ? "text-peach" : ""}
                    `}
                  >
                    <AnimatedCounter
                      value={achievement.value}
                      suffix={achievement.suffix}
                    />
                  </p>

                  {/* ACHIEVEMENT TITLE */}

                  <h3 className="mt-4 font-heading text-xl font-bold leading-tight">
                    {achievement.label}
                  </h3>

                  {/* ACHIEVEMENT DESCRIPTION */}

                  <p
                    className={`
                      mt-4 text-sm leading-relaxed
                      ${
                        isDark
                          ? "text-white/90"
                          : "text-forest/90"
                      }
                    `}
                  >
                    {achievement.description}
                  </p>
                </motion.article>
              );
            }
          )}
        </div>

        {/* ========================================
            ACCESSIBLE SCROLL PROGRESS
        ======================================== */}

        <div className="mt-3 flex items-center gap-5">
          <div
            role="progressbar"
            aria-label="Achievement scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-sage"
          >
            <div
              aria-hidden="true"
              className="h-full rounded-full bg-olive transition-[width] duration-200"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          <span className="text-xs text-olive">
            Scroll to explore
          </span>
        </div>

        {/* ========================================
            CLOSING MESSAGE
        ======================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
          }}
          className="mt-12 flex flex-col items-center gap-5 rounded-[2rem] border border-forest/10 bg-white p-8 text-center md:p-12"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage">
            <Sparkles
              size={28}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>

          <h3 className="font-heading text-3xl font-bold leading-tight md:text-4xl">
            The journey continues.
          </h3>

          <p className="accent-text text-xl md:text-2xl">
            Learn. Build. Innovate. Repeat.
          </p>

          <p className="max-w-xl text-sm leading-relaxed text-forest/70 md:text-base">
            Every experience is an opportunity
            to learn something new, solve meaningful
            problems and create a positive impact
            through technology.
          </p>
        </motion.div>
      </div>
    </section>
  );
}