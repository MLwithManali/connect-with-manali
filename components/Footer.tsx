"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Heart,
} from "lucide-react";

const COPYRIGHT_YEAR = 2026;

const EXPLORE_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

const DISCOVER_LINKS = [
  { label: "Education", href: "#education" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/manali-gandhi-44b465384/",
    icon: BriefcaseBusiness,
    color: "bg-sage",
  },
  {
    label: "GitHub",
    href: "https://github.com/MLwithManali",
    icon: Code2,
    color: "bg-peach",
  },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <footer className="relative -mt-12 bg-cream text-forest md:-mt-20">

      <div className="section-container border-t border-forest/10">

        {/* Main footer */}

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
          className="grid gap-8 py-8 sm:grid-cols-2 md:py-10 lg:grid-cols-[1.5fr_0.8fr_0.8fr_auto] lg:gap-10"
        >

          {/* Brand identity */}

          <div className="min-w-0 sm:col-span-2 lg:col-span-1">

            <a
              href="#home"
              aria-label="Connect with Manali — Home"
              className="
                inline-block whitespace-nowrap
                font-heading font-bold
                text-xl tracking-tight text-forest
                sm:text-2xl xl:text-3xl
              "
            >

              connect

              <span className="text-olive">
                With
              </span>

              Manali

              <span className="ml-0.5 font-mono font-medium tracking-normal text-[#65734D]">
                {"()"}
              </span>

            </a>

            {/* Brand tagline */}

            <p className="accent-text mt-2 text-lg">
              Explore. Interact. Connect.
            </p>

            {/* Professional title */}

            <p className="mt-4 text-sm font-medium md:text-base">
              Full Stack Developer &amp; AI Engineer
            </p>

            {/* Professional description */}

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-forest/75">
              Building intelligent digital experiences
              through technology, creativity and
              continuous learning.
            </p>

            {/* Social links */}

            <div className="mt-5 flex flex-wrap items-center gap-2.5">

              {SOCIAL_LINKS.map((link) => {
                const Icon = link.icon;

                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} (opens in a new tab)`}
                    whileHover={
                      reduceMotion
                        ? undefined
                        : { y: -3 }
                    }
                    whileTap={
                      reduceMotion
                        ? undefined
                        : { scale: 0.96 }
                    }
                    className={`
                      inline-flex items-center gap-2
                      rounded-full px-4 py-2.5
                      text-xs font-medium
                      transition-colors duration-300
                      hover:bg-forest hover:text-white
                      motion-reduce:transition-none
                      ${link.color}
                    `}
                  >

                    <Icon
                      size={15}
                      aria-hidden="true"
                    />

                    {link.label}

                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                    />

                  </motion.a>
                );
              })}

            </div>

          </div>

          {/* Explore navigation */}

          <nav aria-label="Explore portfolio">

            <h2 className="font-heading text-base font-bold leading-tight">
              Explore
            </h2>

            <ul className="mt-4 space-y-2.5">

              {EXPLORE_LINKS.map((link) => (

                <li key={link.href}>

                  <a
                    href={link.href}
                    className="
                      inline-block text-sm
                      text-forest/75
                      transition-colors
                      hover:text-olive
                      hover:underline
                      underline-offset-4
                      motion-reduce:transition-none
                    "
                  >
                    {link.label}
                  </a>

                </li>

              ))}

            </ul>

          </nav>

          {/* Discover navigation */}

          <nav aria-label="Discover portfolio">

            <h2 className="font-heading text-base font-bold leading-tight">
              Discover
            </h2>

            <ul className="mt-4 space-y-2.5">

              {DISCOVER_LINKS.map((link) => (

                <li key={link.href}>

                  <a
                    href={link.href}
                    className="
                      inline-block text-sm
                      text-forest/75
                      transition-colors
                      hover:text-olive
                      hover:underline
                      underline-offset-4
                      motion-reduce:transition-none
                    "
                  >
                    {link.label}
                  </a>

                </li>

              ))}

            </ul>

          </nav>

          {/* Back to top */}

          <div className="sm:col-span-2 lg:col-span-1">

            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -3 }
              }
              whileTap={
                reduceMotion
                  ? undefined
                  : { scale: 0.96 }
              }
              className="
                group inline-flex
                items-center gap-3
                lg:flex-col lg:gap-2.5
              "
            >

              <span
                className="
                  flex h-14 w-14
                  items-center justify-center
                  rounded-full bg-sage text-forest
                  transition-colors duration-300
                  group-hover:bg-forest
                  group-hover:text-white
                  motion-reduce:transition-none
                "
              >

                <ArrowUp
                  size={23}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="
                    transition-transform
                    group-hover:-translate-y-0.5
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                  "
                />

              </span>

              <span className="text-xs font-medium text-forest/75">
                Back to top
              </span>

            </motion.button>

          </div>

        </motion.div>

        {/* Bottom footer */}

        <div
          className="
            flex flex-col items-start gap-3
            border-t border-forest/10
            py-5 text-xs text-forest/75
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >

          {/* Copyright */}

          <p>
            © {COPYRIGHT_YEAR} Manali Gandhi.
            All rights reserved.
          </p>

          {/* Made with love in Dubai */}

          <p className="flex items-center gap-1.5">

            Made with

            <motion.span
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.2, 1] }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="inline-flex"
            >

              <Heart
                size={14}
                strokeWidth={1.6}
                className="fill-peach text-olive"
                aria-label="love"
              />

            </motion.span>

            in Dubai, UAE.

          </p>

        </div>

      </div>

    </footer>
  );
}