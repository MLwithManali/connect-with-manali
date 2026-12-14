"use client";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  MapPin,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  const [filter, setFilter] =
    useState("All Experience");

  const [expanded, setExpanded] =
    useState<string[]>([]);

  const reduceMotion = useReducedMotion();

  const filters = [
    "All Experience",
    "Industry",
    "Academia",
  ];

  const filteredExperience = EXPERIENCE.filter(
    (item) =>
      filter === "All Experience" ||
      item.category === filter
  );

  const toggleExpanded = (id: string) => {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <section
      id="experience"
      className="section-container scroll-mt-0 pt-0 pb-20 lg:pb-28"
    >

      {/* Section heading — matches About and Skills */}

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

          <span className="h-px w-10 shrink-0 bg-olive" />

          <p className="text-xs font-medium uppercase tracking-[0.25em] text-olive">

            03 — My Professional Journey

          </p>

        </div>

        {/* Consistent heading typography */}

        <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">

          Experience that
          <br />

          shaped me

          <span className="text-olive">.</span>

        </h2>

        {/* Consistent italic subtitle */}

        <p className="accent-text mt-4 text-xl sm:text-2xl md:text-3xl">

          From building software to inspiring minds.

        </p>

        {/* Section description */}

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-forest/70 md:text-base">

          A journey across software engineering,
          higher education and technical mentorship,
          driven by curiosity and continuous growth.

        </p>

      </motion.div>

      {/* Experience filters */}

      <div
        role="group"
        aria-label="Filter professional experience"
        className="mt-10 flex flex-wrap gap-3"
      >

        {filters.map((item) => (

          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={`rounded-full border px-6 py-3
              text-sm font-medium transition-colors
              ${
                filter === item
                  ? "border-forest bg-forest text-white"
                  : "border-forest/15 bg-white hover:bg-sage"
              }`}
          >

            {item}

          </button>

        ))}

      </div>

      {/* Professional timeline */}

      <div className="relative mt-12">

        <div
          aria-hidden="true"
          className="absolute bottom-0 left-5 top-0 w-px bg-olive/30 md:left-7"
        />

        <div className="space-y-8">

          <AnimatePresence mode="popLayout">

            {filteredExperience.map((item, index) => {
              const Icon =
                item.category === "Industry"
                  ? BriefcaseBusiness
                  : GraduationCap;

              const isExpanded =
                expanded.includes(item.id);

              return (

                <motion.article
                  layout={!reduceMotion}
                  key={item.id}

                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 25 }
                  }

                  animate={{
                    opacity: 1,
                    y: 0,
                  }}

                  exit={{
                    opacity: 0,
                  }}

                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion
                      ? 0
                      : index * 0.08,
                  }}

                  className="relative pl-14 md:pl-24"
                >

                  {/* Timeline icon */}

                  <div className="absolute left-0 top-8 flex h-10 w-10 items-center justify-center rounded-full border-4 border-cream bg-forest text-white md:h-14 md:w-14">

                    <Icon
                      size={23}
                      strokeWidth={1.5}
                    />

                  </div>

                  {/* Experience card */}

                  <div
                    className={`${item.color}
                      rounded-[2rem]
                      border border-forest/10
                      p-6 md:p-10`}
                  >

                    {/* Category and date */}

                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <span className="rounded-full border border-forest/15 bg-cream/70 px-4 py-2 text-xs font-medium">

                        {item.category}

                      </span>

                      <div className="flex items-center gap-2 text-sm text-forest/75">

                        <CalendarDays size={16} />

                        {item.period}

                      </div>

                    </div>

                    {/* Professional role */}

                    <h3 className="mt-6 font-heading text-3xl font-bold leading-tight md:text-4xl">

                      {item.role}

                    </h3>

                    {"designation" in item && (

                      <p className="mt-1 text-sm text-olive">

                        {item.designation}

                      </p>

                    )}

                    {/* Company */}

                    <p className="mt-3 text-lg font-medium">

                      {item.company}

                    </p>

                    {/* Location */}

                    <div className="mt-2 flex items-center gap-2 text-sm text-forest/70">

                      <MapPin size={16} />

                      {item.location}

                    </div>

                    {/* Description */}

                    <p className="mt-6 max-w-3xl leading-relaxed text-forest/80">

                      {item.description}

                    </p>

                    {/* Achievement statistics */}

                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

                      {item.achievements.map(
                        (achievement) => (

                          <div
                            key={achievement.label}
                            className="rounded-2xl border border-forest/5 bg-cream/80 p-5"
                          >

                            <p className="font-heading text-3xl font-bold">

                              {achievement.value}

                            </p>

                            <p className="mt-2 text-xs leading-relaxed text-forest/75">

                              {achievement.label}

                            </p>

                          </div>

                        )
                      )}

                    </div>

                    {/* Professional skills */}

                    <div className="mt-6 flex flex-wrap gap-2">

                      {item.skills.map((skill) => (

                        <span
                          key={skill}
                          className="rounded-full border border-forest/15 bg-cream/50 px-4 py-2 text-xs font-medium sm:text-sm"
                        >

                          {skill}

                        </span>

                      ))}

                    </div>

                    {/* Responsibilities button */}

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`details-${item.id}`}
                      onClick={() =>
                        toggleExpanded(item.id)
                      }
                      className="mt-8 flex items-center gap-3 text-sm font-medium transition-colors hover:text-olive"
                    >

                      {isExpanded
                        ? "Hide responsibilities"
                        : "View responsibilities"}

                      <motion.span

                        animate={{
                          rotate: isExpanded
                            ? 180
                            : 0,
                        }}

                        transition={{
                          duration: reduceMotion
                            ? 0
                            : 0.3,
                        }}
                      >

                        <ChevronDown size={18} />

                      </motion.span>

                    </button>

                    {/* Expandable responsibilities */}

                    <AnimatePresence initial={false}>

                      {isExpanded && (

                        <motion.div
                          id={`details-${item.id}`}

                          initial={{
                            height: 0,
                            opacity: 0,
                          }}

                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}

                          exit={{
                            height: 0,
                            opacity: 0,
                          }}

                          transition={{
                            duration: reduceMotion
                              ? 0
                              : 0.3,
                          }}

                          className="overflow-hidden"
                        >

                          <ul className="mt-6 space-y-4 border-t border-forest/10 pt-6">

                            {item.responsibilities.map(
                              (responsibility) => (

                                <li
                                  key={responsibility}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-forest/80"
                                >

                                  <ArrowUpRight
                                    size={16}
                                    className="mt-1 shrink-0 text-olive"
                                  />

                                  {responsibility}

                                </li>

                              )
                            )}

                          </ul>

                        </motion.div>

                      )}

                    </AnimatePresence>

                  </div>

                </motion.article>

              );
            })}

          </AnimatePresence>

        </div>

      </div>

      {/* Closing statement */}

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
          duration: reduceMotion ? 0 : 0.5,
        }}

        className="mt-12 rounded-[2rem] bg-forest p-8 text-white md:p-12"
      >

        <h3 className="max-w-4xl font-heading text-3xl font-bold leading-tight md:text-5xl">

          Bringing software engineering and
          artificial intelligence together.

        </h3>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/75 md:text-lg">

          My professional journey continues with a focus
          on intelligent applications, innovative AI
          solutions and meaningful digital experiences.

        </p>

      </motion.div>

    </section>
  );
}