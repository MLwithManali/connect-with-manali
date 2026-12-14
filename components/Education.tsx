"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  GraduationCap,
  BookOpen,
  Award,
  MapPin,
  CalendarDays,
  ArrowUpRight,
  BrainCircuit,
  Sparkles,
} from "lucide-react";

import {
  EDUCATION,
  CERTIFICATIONS,
} from "@/lib/education";

export default function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="education"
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

            05 — Academic Journey

          </p>

        </div>

        {/* Consistent main heading typography */}

        <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">

          Never stop
          <br />

          learning

          <span className="text-olive">.</span>

        </h2>

        {/* Consistent italic subtitle */}

        <p className="accent-text mt-4 text-xl sm:text-2xl md:text-3xl">

          Knowledge is the foundation of innovation.

        </p>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-forest/70 md:text-base">

          From computer engineering to artificial
          intelligence, my academic journey reflects
          a continuous passion for technology,
          research and lifelong learning.

        </p>

      </motion.div>

      {/* Education cards */}

      <div className="mt-12 grid gap-6 md:grid-cols-2">

        {EDUCATION.map((item, index) => {
          const isDark = item.color === "bg-forest";

          return (

            <motion.article
              key={item.id}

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

              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -5 }
              }

              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion
                  ? 0
                  : index * 0.1,
              }}

              className={`relative min-w-0 overflow-hidden
                rounded-[2rem] border border-forest/10
                p-7 md:p-10
                ${item.color}
                ${item.featured ? "md:col-span-2" : ""}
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

                  {item.featured ? (

                    <BrainCircuit
                      size={34}
                      strokeWidth={1.5}
                    />

                  ) : (

                    <GraduationCap
                      size={34}
                      strokeWidth={1.5}
                    />

                  )}

                </div>

                <span
                  className={`font-heading text-5xl
                    font-bold md:text-7xl
                    ${
                      isDark
                        ? "text-white/20"
                        : "text-forest/20"
                    }`}
                >

                  {item.year}

                </span>

              </div>

              {/* Degree level */}

              <div className="mt-6 flex flex-wrap gap-2">

                <span
                  className={`rounded-full border
                    px-3 py-1.5 text-xs font-medium
                    ${
                      isDark
                        ? "border-white/20"
                        : "border-forest/15 bg-cream/60"
                    }`}
                >

                  {item.level}

                </span>

                {item.featured && (

                  <span className="inline-flex items-center gap-2 rounded-full bg-forest px-3 py-1.5 text-xs text-white">

                    <Sparkles size={13} />

                    Latest Qualification

                  </span>

                )}

              </div>

              {/* Degree details */}

              <p className="mt-6 text-sm font-medium opacity-75">

                {item.degree}

              </p>

              <h3
                className={`mt-2 font-heading font-bold leading-tight
                  ${
                    item.featured
                      ? "text-4xl md:text-6xl"
                      : "text-3xl md:text-4xl"
                  }`}
              >

                {item.field}

              </h3>

              <p className="mt-4 text-lg font-medium">

                {item.university}

              </p>

              {item.affiliation && (

                <p className="mt-1 text-sm opacity-70">

                  {item.affiliation}

                </p>

              )}

              <div className="mt-4 flex flex-wrap items-center gap-5 text-sm opacity-75">

                <span className="inline-flex items-center gap-2">

                  <MapPin size={16} />

                  {item.location}

                </span>

                <span className="inline-flex items-center gap-2">

                  <CalendarDays size={16} />

                  {item.year}

                </span>

              </div>

              <p className="mt-6 max-w-3xl leading-relaxed opacity-80">

                {item.description}

              </p>

              {/* Academic subjects */}

              <div className="mt-7">

                <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest opacity-75">

                  <BookOpen size={15} />

                  Areas of Study

                </p>

                <div className="mt-4 flex flex-wrap gap-2">

                  {item.subjects.map((subject) => (

                    <span
                      key={subject}
                      className={`rounded-full border
                        px-3 py-2 text-xs font-medium sm:text-sm
                        ${
                          isDark
                            ? "border-white/20 bg-white/5"
                            : "border-forest/10 bg-cream/60"
                        }`}
                    >

                      {subject}

                    </span>

                  ))}

                </div>

              </div>

              {/* Research project */}

              {item.research && (

                <div
                  className={`mt-7 rounded-2xl p-5
                    ${
                      isDark
                        ? "bg-white/10"
                        : "bg-cream/75"
                    }`}
                >

                  <p className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-70">

                    <Sparkles size={16} />

                    Dissertation Research

                  </p>

                  <p className="mt-3 text-lg font-semibold">

                    {item.research}

                  </p>

                </div>

              )}

            </motion.article>

          );

        })}

      </div>

      {/* Certifications heading */}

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

        className="mt-20"
      >

        <div className="flex items-center gap-3">

          <span className="h-px w-10 shrink-0 bg-olive" />

          <p className="text-xs font-medium uppercase tracking-[0.25em] text-olive">

            Professional Development

          </p>

        </div>

        <h3 className="mt-5 font-heading text-4xl font-bold leading-tight md:text-5xl">

          Beyond the classroom

          <span className="text-olive">.</span>

        </h3>

        <p className="accent-text mt-4 text-xl md:text-2xl">

          Learning is a lifelong commitment.

        </p>

      </motion.div>

      {/* Certification cards */}

      <div className="mt-9 grid gap-6 md:grid-cols-2">

        {CERTIFICATIONS.map((certificate, index) => (

          <motion.article
            key={certificate.id}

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
                : { y: -5 }
            }

            transition={{
              duration: reduceMotion ? 0 : 0.4,
              delay: reduceMotion
                ? 0
                : index * 0.1,
            }}

            className={`rounded-[2rem] border
              border-forest/10 p-7 md:p-9
              ${certificate.color}`}
          >

            <div className="flex items-center justify-between">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream/80">

                <Award
                  size={30}
                  strokeWidth={1.5}
                />

              </div>

              <span className="rounded-full border border-forest/15 bg-cream/60 px-4 py-2 text-xs font-medium">

                {certificate.duration}

              </span>

            </div>

            <p className="mt-6 text-xs uppercase tracking-widest text-forest/65">

              {certificate.type}

            </p>

            <h4 className="mt-3 font-heading text-2xl font-bold leading-tight md:text-3xl">

              {certificate.title}

            </h4>

            <p className="mt-3 text-sm font-medium">

              {certificate.organisation}

            </p>

            <p className="mt-5 text-sm leading-relaxed text-forest/75">

              {certificate.description}

            </p>

          </motion.article>

        ))}

      </div>

      {/* Academic summary */}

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

        className="mt-10 rounded-[2rem] bg-forest p-8 text-white md:p-12"
      >

        <div className="grid gap-8 sm:grid-cols-3">

          <div>

            <p className="font-heading text-5xl font-bold text-peach">

              4

            </p>

            <p className="mt-2 text-sm text-white/75">

              Academic Qualifications

            </p>

          </div>

          <div>

            <p className="font-heading text-5xl font-bold text-sage">

              2

            </p>

            <p className="mt-2 text-sm text-white/75">

              Master&apos;s Degrees

            </p>

          </div>

          <div>

            <p className="font-heading text-5xl font-bold text-peach">

              2

            </p>

            <p className="mt-2 text-sm text-white/75">

              Research Dissertations

            </p>

          </div>

        </div>

        <div className="mt-8 flex flex-col justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center">

          <p className="text-sm leading-relaxed text-white/75">

            A journey driven by curiosity,
            dedication and continuous growth.

          </p>

          <a
            href="/documents/Manali-Gandhi-Resume.pdf"
            download
            className="inline-flex items-center gap-3 self-start rounded-full bg-cream px-6 py-3 text-sm font-medium text-forest transition-colors hover:bg-peach"
          >

            Download CV

            <ArrowUpRight size={17} />

          </a>

        </div>

      </motion.div>

    </section>
  );
}