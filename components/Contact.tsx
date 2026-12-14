"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  MapPin,
  Code2,
  BriefcaseBusiness,
  Sparkles,
} from "lucide-react";

const EMAIL = "manaligandhiuae@gmail.com";

const CONTACT_LINKS = [
  {
    title: "LinkedIn",
    description: "Let's connect professionally",
    href: "https://www.linkedin.com/in/manali-gandhi-44b465384/",
    icon: BriefcaseBusiness,
  },
  {
    title: "GitHub",
    description: "Explore my code and projects",
    href: "https://github.com/MLwithManali",
    icon: Code2,
  },
];

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="section-container scroll-mt-0 pt-0 pb-20 md:pb-28"
    >
      {/* Section label */}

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
        className="mb-8 flex items-center gap-3"
      >

        <span className="h-px w-10 shrink-0 bg-olive" />

        <p className="text-xs font-medium uppercase tracking-[0.25em] text-olive">
          08 — Let&apos;s Connect
        </p>

      </motion.div>

      {/* Main contact container */}

      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 35 }
        }
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
        }}
        className="relative overflow-hidden rounded-[32px] bg-forest p-7 text-white md:rounded-[48px] md:p-14 lg:p-20"
      >

        {/* Decorative background */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-sage/5"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-48 h-96 w-96 rounded-full bg-peach/5"
        />

        {/* Opportunity label */}

        <div className="relative mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-sage">

          <Sparkles size={14} />

          Open to exciting opportunities

        </div>

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">

          {/* Left content */}

          <div className="min-w-0">

            <h2 className="font-heading text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">

              <motion.span
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="block"
              >
                Let&apos;s build
              </motion.span>

              <motion.span
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="block"
              >
                something
              </motion.span>

              <motion.span
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -5 }
                }
                className="block text-peach"
              >
                meaningful
              </motion.span>

              <span className="block">
                together.
              </span>

            </h2>

            {/* Subtitle */}

            <p className="mt-4 font-accent text-xl italic leading-relaxed text-sage sm:text-2xl md:text-3xl">
              Great ideas begin with a conversation.
            </p>

            {/* Introduction */}

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
              Have a project in mind, an exciting career
              opportunity, or simply want to connect?
              I&apos;m always interested in meaningful
              conversations, innovative ideas and
              opportunities to create something impactful.
            </p>

          </div>

          {/* Right content */}

          <div className="flex min-w-0 flex-col gap-4">

            {CONTACT_LINKS.map((item) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4 }
                  }
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.98 }
                  }
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-5 transition-colors hover:bg-white/[0.13]"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sage text-forest">

                    <Icon size={22} />

                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="font-heading font-semibold leading-tight">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-white/65">
                      {item.description}
                    </p>

                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-peach transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </motion.a>
              );
            })}

            {/* Location */}

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-5">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-peach text-forest">

                <MapPin size={22} />

              </div>

              <div>

                <h3 className="font-heading font-semibold leading-tight">
                  Based in Dubai
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-white/65">
                  United Arab Emirates
                </p>

              </div>

            </div>

            {/* Rotating Say Hello badge */}

            <div className="mt-6 flex justify-center lg:justify-end">

              <motion.a
                href={`mailto:${EMAIL}`}
                aria-label="Say hello by email"
                whileHover={
                  reduceMotion
                    ? undefined
                    : { scale: 1.08 }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.95 }
                }
                className="relative flex h-36 w-36 items-center justify-center rounded-full bg-peach text-forest"
              >

                <motion.svg
                  viewBox="0 0 140 140"
                  className="absolute inset-0 h-full w-full"
                  animate={
                    reduceMotion
                      ? undefined
                      : { rotate: 360 }
                  }
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  aria-hidden="true"
                >

                  <defs>

                    <path
                      id="contact-circle-text"
                      d="M 70,70 m -51,0 a 51,51 0 1,1 102,0 a 51,51 0 1,1 -102,0"
                    />

                  </defs>

                  <text
                    fill="#29352B"
                    fontSize="10.5"
                    fontWeight="600"
                    letterSpacing="2.1"
                  >

                    <textPath href="#contact-circle-text">
                      SAY HELLO • LET&apos;S CONNECT • SAY HELLO •
                    </textPath>

                  </text>

                </motion.svg>

                <ArrowUpRight
                  size={38}
                  strokeWidth={1.5}
                />

              </motion.a>

            </div>

          </div>

        </div>

        {/* Bottom message */}

        <div className="relative mt-12 border-t border-white/15 pt-7 md:mt-16">

          <div className="flex flex-col gap-3 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">

            <span className="flex items-center gap-2">

              <span className="relative flex h-2.5 w-2.5">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60 motion-reduce:animate-none" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sage" />

              </span>

              Open to work and collaboration

            </span>

            <span className="italic">
              From Dubai, with creativity and code.
            </span>

          </div>

        </div>

      </motion.div>

    </section>
  );
}