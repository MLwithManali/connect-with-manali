"use client";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  LayoutDashboard,
  Building2,
  HeartPulse,
  AudioLines,
  Network,
  ChevronDown,
  Code2,
  Sparkles,
} from "lucide-react";

import { PROJECTS } from "@/lib/projects";

const projectIcons = {
  business: LayoutDashboard,
  property: Building2,
  health: HeartPulse,
  audio: AudioLines,
  blockchain: Network,
};

const filters = [
  "All Projects",
  "Full Stack",
  "Artificial Intelligence",
  "Research",
];

export default function Projects() {
  const [filter, setFilter] =
    useState("All Projects");

  const [expanded, setExpanded] =
    useState<string[]>([]);

  const reduceMotion = useReducedMotion();

  const filteredProjects = PROJECTS.filter(
    (project) =>
      filter === "All Projects" ||
      project.category === filter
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
      id="projects"
      className="section-container scroll-mt-0 pt-0 pb-20 lg:pb-28"
    >

      {/* Section heading */}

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

            04 — Selected Work

          </p>

        </div>

        {/* Consistent main heading typography */}

        <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">

          Ideas into
          <br />

          impact

          <span className="text-olive">.</span>

        </h2>

        {/* Consistent italic subtitle */}

        <p className="accent-text mt-4 text-xl sm:text-2xl md:text-3xl">

          Where innovation meets implementation.

        </p>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-forest/70 md:text-base">

          Exploring the intersection of software
          engineering, artificial intelligence and
          research through meaningful projects
          and intelligent digital solutions.

        </p>

      </motion.div>

      {/* Project filters */}

      <div
        role="group"
        aria-label="Filter projects"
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

      {/* Project cards */}

      <div className="relative mt-12 grid items-start gap-6 md:grid-cols-2">

        <AnimatePresence mode="popLayout">

          {filteredProjects.map((project, index) => {

            const Icon =
              projectIcons[project.icon];

            const isDark =
              project.color === "bg-forest";

            const isExpanded =
              expanded.includes(project.id);

            return (

              <motion.article
                key={project.id}
                layout={!reduceMotion}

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

                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }

                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion
                    ? 0
                    : index * 0.05,
                }}

                className={`group relative min-w-0 overflow-hidden
                  rounded-[2rem] border border-forest/10
                  p-6 md:p-9
                  ${project.color}
                  ${
                    isDark
                      ? "text-white"
                      : "text-forest"
                  }`}
              >

                {/* Card header */}

                <div className="flex items-start justify-between gap-4">

                  <div
                    className={`flex h-16 w-16 items-center
                      justify-center rounded-2xl
                      ${
                        isDark
                          ? "bg-white/10"
                          : "bg-cream/80"
                      }`}
                  >

                    <Icon
                      size={32}
                      strokeWidth={1.5}
                    />

                  </div>

                  <span
                    className={`font-heading text-5xl font-bold
                      ${
                        isDark
                          ? "text-white/15"
                          : "text-forest/15"
                      }`}
                  >

                    {project.number}

                  </span>

                </div>

                {/* Project metadata */}

                <div className="mt-7 flex flex-wrap gap-2">

                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium
                      ${
                        isDark
                          ? "border-white/20"
                          : "border-forest/15 bg-cream/60"
                      }`}
                  >

                    {project.category}

                  </span>

                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium
                      ${
                        isDark
                          ? "border-white/20"
                          : "border-forest/15"
                      }`}
                  >

                    {project.status}

                  </span>

                  <span className="px-2 py-1.5 text-xs opacity-70">

                    {project.year}

                  </span>

                </div>

                {/* Project title */}

                <h3 className="mt-6 font-heading text-3xl font-bold leading-tight md:text-4xl">

                  {project.title}

                </h3>

                <p
                  className={`mt-2 text-sm font-medium
                    ${
                      isDark
                        ? "text-sage"
                        : "text-olive"
                    }`}
                >

                  {project.subtitle}

                </p>

                {/* Project description */}

                <p className="mt-5 text-sm leading-relaxed opacity-80 md:text-base">

                  {project.description}

                </p>

                {/* Project highlight */}

                <div
                  className={`mt-7 rounded-2xl p-5
                    ${
                      isDark
                        ? "bg-white/10"
                        : "bg-cream/75"
                    }`}
                >

                  <div className="flex items-center gap-2">

                    <Sparkles
                      size={17}
                      className={
                        isDark
                          ? "text-peach"
                          : "text-olive"
                      }
                    />

                    <span className="text-xs uppercase tracking-widest opacity-70">

                      Project highlight

                    </span>

                  </div>

                  <p
                    className={`mt-3 font-heading text-3xl
                      font-bold md:text-4xl
                      ${
                        isDark
                          ? "text-peach"
                          : ""
                      }`}
                  >

                    {project.highlight}

                  </p>

                  <p className="mt-2 text-xs opacity-75">

                    {project.highlightLabel}

                  </p>

                </div>

                {/* Technology stack */}

                <div className="mt-7">

                  <p className="text-xs font-medium uppercase tracking-widest opacity-70">

                    Technology stack

                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">

                    {project.technologies.map((technology) => (

                      <span
                        key={technology}
                        className={`rounded-full border
                          px-3 py-2 text-xs font-medium sm:text-sm
                          ${
                            isDark
                              ? "border-white/20 bg-white/5"
                              : "border-forest/10 bg-cream/60"
                          }`}
                      >

                        {technology}

                      </span>

                    ))}

                  </div>

                </div>

                {/* Expandable project details */}

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`project-${project.id}`}
                  onClick={() =>
                    toggleExpanded(project.id)
                  }
                  className="mt-8 flex w-full items-center
                    justify-between border-t border-current/10
                    pt-5 text-sm font-medium"
                >

                  {isExpanded
                    ? "Hide project details"
                    : "Explore project details"}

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

                    <ChevronDown size={20} />

                  </motion.span>

                </button>

                <AnimatePresence initial={false}>

                  {isExpanded && (

                    <motion.div
                      id={`project-${project.id}`}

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

                      <p className="mt-6 text-xs font-medium uppercase tracking-widest opacity-70">

                        {project.status === "Planned Project"
                          ? "Planned Features"
                          : "Key Features"}

                      </p>

                      <ul className="mt-4 space-y-3">

                        {project.features.map((feature) => (

                          <li
                            key={feature}
                            className="flex items-start gap-3 text-sm leading-relaxed"
                          >

                            <ArrowUpRight
                              size={16}
                              className={`mt-0.5 shrink-0
                                ${
                                  isDark
                                    ? "text-peach"
                                    : "text-olive"
                                }`}
                            />

                            {feature}

                          </li>

                        ))}

                      </ul>

                    </motion.div>

                  )}

                </AnimatePresence>

                {/* Project repository link */}

                {project.github && (

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium"
                  >

                    <Code2 size={18} />

                    View source code

                    <ArrowUpRight size={15} />

                  </a>

                )}

              </motion.article>

            );

          })}

        </AnimatePresence>

      </div>

      {/* GitHub profile banner */}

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

        className="mt-10 flex flex-col items-start
          justify-between gap-6 rounded-[2rem]
          border border-forest/10 bg-white p-8
          md:flex-row md:items-center md:p-10"
      >

        <div className="flex items-start gap-5">

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sage">

            <Code2 size={28} />

          </div>

          <div>

            <h3 className="font-heading text-2xl font-bold leading-tight">

              Always learning. Always building.

            </h3>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-forest/70">

              Explore my GitHub profile for code,
              experiments and ongoing development work.

            </p>

          </div>

        </div>

        <a
          href="https://github.com/MLwithManali"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center
            gap-3 rounded-full bg-forest px-6 py-4
            text-sm font-medium text-white
            transition-colors hover:bg-olive"
        >

          Explore GitHub

          <ArrowUpRight size={18} />

        </a>

      </motion.div>

    </section>
  );
}