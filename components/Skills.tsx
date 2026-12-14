"use client";

import { motion, useReducedMotion } from "motion/react";
import { SKILL_GROUPS } from "@/lib/data";

const categoryStyles = {
  ai: {
    background: "bg-sage",
    layout: "md:col-span-2",
  },
  frontend: {
    background: "bg-peach/80",
    layout: "",
  },
  backend: {
    background: "bg-white",
    layout: "",
  },
  database: {
    background: "bg-white",
    layout: "",
  },
  tools: {
    background: "bg-sage/50",
    layout: "",
  },
};

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="section-container scroll-mt-0 pt-0 pb-8 lg:pb-12"
    >

      {/* Section heading — matches About */}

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
          duration: reduceMotion ? 0 : 0.6,
        }}
      >

        <div className="flex items-center gap-3">

          <span className="h-px w-10 shrink-0 bg-olive" />

          <p className="text-xs font-medium uppercase tracking-[0.25em] text-olive">

            02 — My Technical Toolkit

          </p>

        </div>

        {/* Same heading typography as About */}

        <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">

          Intelligence meets
          <br />

          engineering

          <span className="text-olive">.</span>

        </h2>

        {/* Same italic subtitle typography as About */}

        <p className="accent-text mt-4 text-xl sm:text-2xl md:text-3xl">

          The technologies behind my work.

        </p>

        {/* Section description */}

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-forest/70 md:text-base">

          Bringing together artificial intelligence,
          software engineering and modern development
          technologies to build meaningful digital
          experiences.

        </p>

      </motion.div>

      {/* Technical skills grid */}

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">

        {SKILL_GROUPS.map((group, index) => {
          const design = categoryStyles[group.id];
          const featured = group.id === "ai";

          return (

            <motion.article
              key={group.id}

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
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion
                  ? 0
                  : index * 0.07,
              }}

              className={`
                relative min-w-0 overflow-hidden
                rounded-[2rem]
                border border-forest/10
                p-6 md:p-8
                transition-shadow duration-300
                hover:shadow-[0_8px_30px_rgba(41,53,43,0.06)]
                ${design.background}
                ${design.layout}
              `}
            >

              {/* Subtle background decoration */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/15"
              />

              {/* Category title */}

              <h3
                className={`
                  relative font-heading font-bold
                  leading-tight text-forest

                  ${
                    featured
                      ? "text-2xl md:text-3xl"
                      : "text-xl md:text-2xl"
                  }
                `}
              >

                {group.title}

              </h3>

              {/* Category description */}

              <p className="relative mt-3 max-w-2xl text-sm leading-relaxed text-forest/75">

                {group.description}

              </p>

              {/* Skill labels */}

              <div className="relative mt-5 flex flex-wrap items-center gap-2">

                {group.skills.map((skill) => (

                  <span
                    key={skill}
                    className="
                      max-w-full
                      rounded-xl
                      border border-forest/10
                      bg-cream/90
                      px-3.5 py-2
                      text-xs font-medium
                      leading-relaxed text-forest
                      transition-colors duration-200
                      hover:border-forest
                      hover:bg-forest
                      hover:text-white
                      sm:text-sm
                    "
                  >

                    {skill}

                  </span>

                ))}

              </div>

            </motion.article>

          );
        })}

      </div>

    </section>
  );
}