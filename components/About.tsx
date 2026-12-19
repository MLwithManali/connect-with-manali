"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Code2,
  BrainCircuit,
  GraduationCap,
  Users,
  Sparkles,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import IdentityCard from "@/components/IdentityCard";

// ========================================
// PROFESSIONAL HIGHLIGHTS
// ========================================

const highlights = [
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Building scalable, responsive and meaningful full stack applications.",
    color: "bg-peach",
    number: "01",
    href: "#projects",
    action: "Explore projects",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Exploring machine learning, deep learning, NLP and intelligent automation.",
    color: "bg-sage",
    number: "02",
    href: "#research",
    action: "Explore research",
  },
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    description:
      "MSc in Artificial Intelligence from Heriot-Watt University, Dubai.",
    color: "bg-white",
    number: "03",
    href: "#education",
    action: "Explore education",
  },
  {
    icon: Users,
    title: "Mentorship & Leadership",
    description:
      "Supporting future engineers through teaching, mentoring and technical guidance.",
    color: "bg-forest text-white",
    number: "04",
    href: "#experience",
    action: "Explore experience",
  },
];

// ========================================
// ABOUT COMPONENT
// ========================================

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="section-container scroll-mt-0 pt-0 pb-16 md:pb-20 lg:pb-24"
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
          <span
            aria-hidden="true"
            className="h-px w-10 shrink-0 bg-olive"
          />

          <p className="text-xs font-medium uppercase tracking-[0.25em] text-olive">
            01 — Get to know me
          </p>
        </div>

        <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">
          More than
          <br />
          just code
          <span className="text-olive">.</span>
        </h2>

        <p className="accent-text mt-4 text-xl sm:text-2xl md:text-3xl">
          Where creativity meets intelligence.
        </p>
      </motion.div>

      {/* Introduction and identity card */}

      <div className="mt-10 grid items-stretch gap-6 lg:mt-12 lg:grid-cols-[1.25fr_0.75fr]">

        {/* Personal introduction */}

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
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="relative flex min-w-0 flex-col justify-center overflow-hidden rounded-4xl border border-forest/10 bg-white p-6 sm:p-8 md:p-10 lg:p-12"
        >
          {/* Decorative background */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-sage/20"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-peach/15"
          />

          <div className="relative">
            <motion.div
              whileHover={
                reduceMotion
                  ? undefined
                  : { rotate: 8, scale: 1.05 }
              }
              className="mb-6 inline-flex rounded-2xl bg-sage p-4 text-forest"
            >
              <Sparkles
                size={28}
                aria-hidden="true"
              />
            </motion.div>

            <h3 className="font-heading text-3xl font-bold text-forest md:text-4xl">
              Hello again! 👋
            </h3>

            {/* Professional identity and biography */}

            <div className="mt-6 space-y-5 text-base leading-relaxed text-forest/80">
              <p>
                I&apos;m{" "}
                <strong className="font-semibold text-forest">
                  Manali Gandhi
                </strong>
                , also known as{" "}
                <strong className="font-semibold text-forest">
                  Manali Modi
                </strong>
                , a Full Stack Developer and AI Engineer
                based in Dubai, United Arab Emirates.
              </p>

              <p>
                With five years of industry experience
                in software development and a background
                in higher education, I bring together
                technical expertise, creativity and a
                passion for solving real-world problems.
              </p>

              <p>
                My MSc in Artificial Intelligence from
                Heriot-Watt University has strengthened
                my expertise in machine learning,
                deep learning, natural language processing
                and intelligent systems.
              </p>

              <p>
                I believe technology should not only
                be powerful, but also meaningful,
                accessible and human-centred.
              </p>
            </div>

            {/* Location and call to action */}

            <div className="mt-7 border-t border-forest/10 pt-6">
              <div className="flex items-center gap-2 text-sm font-medium text-olive">
                <MapPin
                  size={18}
                  aria-hidden="true"
                />

                Based in Dubai, UAE
              </div>

              <motion.a
                href="#projects"
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -3 }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.97 }
                }
                className="group mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-olive focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-4"
              >
                Discover my work

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Interactive professional identity card */}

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
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.1,
          }}
          className="flex min-w-0 flex-col overflow-hidden rounded-4xl border border-forest/5 bg-sage/40"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 pb-4 pt-6 sm:px-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-olive">
              My professional identity
            </span>

            <span className="rounded-full border border-olive/20 px-3 py-1 text-[9px] font-medium uppercase tracking-wider text-olive">
              Interactive
            </span>
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-center">
            <IdentityCard />
          </div>
        </motion.div>
      </div>

      {/* Professional highlights heading */}

      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 15 }
        }
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
        }}
        className="mb-5 mt-10 flex flex-wrap items-center justify-between gap-3"
      >
        <h3 className="font-heading text-xl font-bold text-forest md:text-2xl">
          What defines me
          <span className="text-olive">.</span>
        </h3>

        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-olive">
          Four dimensions of my journey
        </span>
      </motion.div>

      {/* Professional highlight cards */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.a
              key={item.title}
              href={item.href}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -6 }
              }
              whileTap={
                reduceMotion
                  ? undefined
                  : { scale: 0.98 }
              }
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                delay: reduceMotion
                  ? 0
                  : index * 0.07,
              }}
              className={`${item.color} group relative flex min-h-62.5 min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[1.75rem] border border-forest/5 p-6 transition-shadow hover:shadow-lg focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-4`}
            >
              {/* Decorative circle */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-125 motion-reduce:transform-none"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <motion.div
                    whileHover={
                      reduceMotion
                        ? undefined
                        : { rotate: -8, scale: 1.1 }
                    }
                  >
                    <Icon
                      size={34}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </motion.div>

                  <span
                    aria-hidden="true"
                    className="font-mono text-[10px] tracking-widest opacity-60"
                  >
                    {item.number}
                  </span>
                </div>

                <h4 className="mt-7 font-heading text-xl font-bold leading-tight">
                  {item.title}
                </h4>

                <p className="mt-3 text-sm leading-relaxed opacity-85">
                  {item.description}
                </p>
              </div>

              {/* Navigation label */}

              <div className="relative mt-6 flex items-center justify-between gap-2 border-t border-current/10 pt-4">
                <span className="text-xs font-medium opacity-80">
                  {item.action}
                </span>

                <ArrowUpRight
                  size={19}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none"
                />
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Personal philosophy */}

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
        className="relative mt-6 overflow-hidden rounded-4xl bg-sage/50 px-6 py-12 text-center md:px-16 md:py-14"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-0 select-none font-serif text-[160px] leading-none text-olive/10 md:left-12"
        >
          “
        </span>

        <div className="relative">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-olive">
            My philosophy
          </p>

          <blockquote className="accent-text mx-auto mt-5 max-w-4xl text-2xl leading-relaxed sm:text-3xl md:text-4xl">
            “Technology is at its best when intelligence,
            creativity and human purpose come together.”
          </blockquote>

          <div className="mt-7 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-olive/40"
            />

            <p className="font-heading text-sm font-bold text-forest">
              Manali Gandhi
            </p>

            <span
              aria-hidden="true"
              className="h-px w-8 bg-olive/40"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}