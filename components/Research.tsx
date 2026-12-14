"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  BrainCircuit,
  Network,
  GraduationCap,
  Sparkles,
  ArrowDown,
  FlaskConical,
  CheckCircle,
} from "lucide-react";

import { RESEARCH } from "@/lib/research";

export default function Research() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="research"
      className="section-container scroll-mt-0 pt-0 pb-20 lg:pb-28"
    >
      {/* Section heading */}

      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 25 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
        }}
      >
        <div className="flex items-center gap-3">
          <span className="h-px w-10 shrink-0 bg-olive" />

          <p className="text-xs font-medium uppercase tracking-[0.25em] text-olive">
            06 — Research &amp; Innovation
          </p>
        </div>

        <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">
          Curiosity drives
          <br />
          discovery
          <span className="text-olive">.</span>
        </h2>

        <p className="accent-text mt-4 text-xl sm:text-2xl md:text-3xl">
          Exploring possibilities beyond conventional technology.
        </p>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-forest/70 md:text-base">
          My research explores artificial intelligence,
          deep learning and distributed systems,
          transforming theoretical knowledge into
          practical technological innovation.
        </p>
      </motion.div>

      {/* Research cards */}

      <div className="mt-12 space-y-7">
        {RESEARCH.map((research, index) => {
          const isDark =
            research.color === "bg-forest";

          const Icon =
            research.icon === "ai"
              ? BrainCircuit
              : Network;

          return (
            <motion.article
              key={research.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 30 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              className={`
                relative overflow-hidden
                rounded-[2rem]
                border border-forest/10
                p-7 md:p-12
                ${research.color}
                ${isDark ? "text-white" : "text-forest"}
              `}
            >
              <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">

                {/* Left side */}

                <div>
                  <div className="flex items-center justify-between gap-4">

                    <div
                      className={`
                        flex h-16 w-16 items-center
                        justify-center rounded-2xl
                        ${
                          isDark
                            ? "bg-white/10"
                            : "bg-cream/80"
                        }
                      `}
                    >
                      <Icon
                        size={34}
                        strokeWidth={1.5}
                      />
                    </div>

                    <span className="font-heading text-6xl font-bold opacity-15">
                      {research.number}
                    </span>
                  </div>

                  {/* Research category and year */}

                  <div className="mt-7 flex flex-wrap gap-2">

                    <span className="rounded-full border border-current/20 px-4 py-2 text-xs font-medium">
                      Academic Research
                    </span>

                    <span className="rounded-full border border-current/20 px-4 py-2 text-xs font-medium">
                      {research.year}
                    </span>

                  </div>

                  {/* Research title */}

                  <h3 className="mt-6 font-heading text-3xl font-bold leading-tight md:text-5xl">
                    {research.title}
                  </h3>

                  <p
                    className={`
                      mt-3 text-lg
                      ${isDark ? "text-sage" : "text-olive"}
                    `}
                  >
                    {research.subtitle}
                  </p>

                  {/* Academic information */}

                  <div className="mt-6 flex items-start gap-3">

                    <GraduationCap
                      size={23}
                      className="shrink-0"
                    />

                    <div>
                      <p className="text-sm font-medium">
                        {research.qualification}
                      </p>

                      <p className="mt-1 text-sm opacity-70">
                        {research.university}
                      </p>
                    </div>

                  </div>

                  {/* Research description */}

                  <p className="mt-6 text-sm leading-relaxed opacity-80 md:text-base">
                    {research.description}
                  </p>

                  {/* Research highlight */}

                  <div
                    className={`
                      mt-8 rounded-2xl p-6
                      ${
                        isDark
                          ? "bg-white/10"
                          : "bg-cream/75"
                      }
                    `}
                  >
                    <p className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-75">
                      <Sparkles size={16} />

                      Research Highlight
                    </p>

                    <p
                      className={`
                        mt-4 font-heading text-4xl
                        font-bold md:text-6xl
                        ${isDark ? "text-peach" : ""}
                      `}
                    >
                      {research.highlight}
                    </p>

                    <p className="mt-2 text-sm opacity-75">
                      {research.highlightLabel}
                    </p>

                  </div>

                  {/* Research technologies */}

                  <div className="mt-8">

                    <p className="text-xs uppercase tracking-widest opacity-70">
                      Research Technologies
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">

                      {research.technologies.map(
                        (technology) => (
                          <span
                            key={technology}
                            className={`
                              rounded-full border
                              px-3 py-2
                              text-xs font-medium
                              sm:text-sm
                              ${
                                isDark
                                  ? "border-white/20 bg-white/5"
                                  : "border-forest/10 bg-cream/60"
                              }
                            `}
                          >
                            {technology}
                          </span>
                        )
                      )}

                    </div>

                  </div>
                </div>

                {/* Right side */}

                <div
                  className={`
                    rounded-[1.5rem] p-6 md:p-8
                    ${
                      isDark
                        ? "bg-white/5"
                        : "bg-cream/60"
                    }
                  `}
                >
                  <div className="flex items-center gap-3">

                    <FlaskConical size={23} />

                    <h4 className="font-heading text-xl font-bold leading-tight">
                      Research Architecture
                    </h4>

                  </div>

                  {/* Research architecture diagram */}

                  <div className="mt-7">

                    {research.architecture.map(
                      (stage, stageIndex) => (
                        <div key={stage}>

                          <motion.div
                            initial={
                              reduceMotion
                                ? false
                                : { opacity: 0, y: 10 }
                            }
                            whileInView={{
                              opacity: 1,
                              y: 0,
                            }}
                            viewport={{ once: true }}
                            transition={{
                              duration: reduceMotion
                                ? 0
                                : 0.3,
                              delay: reduceMotion
                                ? 0
                                : stageIndex * 0.08,
                            }}
                            className={`
                              rounded-xl border
                              px-4 py-4 text-center
                              text-sm font-medium
                              ${
                                isDark
                                  ? "border-white/15 bg-white/10"
                                  : "border-forest/10 bg-white"
                              }
                            `}
                          >
                            {stage}
                          </motion.div>

                          {stageIndex <
                            research.architecture.length - 1 && (
                            <div className="flex justify-center py-2 opacity-50">

                              <ArrowDown size={18} />

                            </div>
                          )}

                        </div>
                      )
                    )}

                  </div>

                  {/* Key contributions */}

                  <h4 className="mt-9 font-heading text-xl font-bold leading-tight">
                    Key Contributions
                  </h4>

                  <ul className="mt-5 space-y-4">

                    {research.contributions.map(
                      (contribution) => (
                        <li
                          key={contribution}
                          className="flex items-start gap-3 text-sm leading-relaxed"
                        >
                          <CheckCircle
                            size={17}
                            className={`
                              mt-0.5 shrink-0
                              ${
                                isDark
                                  ? "text-sage"
                                  : "text-olive"
                              }
                            `}
                          />

                          <span className="opacity-80">
                            {contribution}
                          </span>

                        </li>
                      )
                    )}

                  </ul>

                </div>

              </div>

            </motion.article>
          );
        })}
      </div>
    </section>
  );
}