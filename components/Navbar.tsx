"use client";

import { useEffect, useRef, useState } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import AIAssistant from "@/components/AIAssistant";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const [assistantOpen, setAssistantOpen] =
    useState(false);

  const [activeSection, setActiveSection] =
    useState("#home");

  const [scrollProgress, setScrollProgress] =
    useState(0);

  const [isScrolled, setIsScrolled] =
    useState(false);

  const headerRef = useRef<HTMLElement>(null);

  const menuButtonRef =
    useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();

  // Scroll progress and active section tracking

  useEffect(() => {
    let frameId = 0;

    function updateNavigation() {
      const scrollTop = window.scrollY;

      const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        scrollHeight > 0
          ? (scrollTop / scrollHeight) * 100
          : 0;

      setScrollProgress(
        Math.min(100, Math.max(0, progress))
      );

      setIsScrolled(scrollTop > 20);

      const headerHeight =
        headerRef.current?.offsetHeight ?? 80;

      const offset = headerHeight + 80;

      let currentSection = "#home";

      for (const link of navLinks) {
        const section = document.getElementById(
          link.href.slice(1)
        );

        if (!section) continue;

        if (
          section.getBoundingClientRect().top <= offset
        ) {
          currentSection = link.href;
        }
      }

      if (
        scrollHeight > 0 &&
        scrollTop >= scrollHeight - 10
      ) {
        currentSection = "#contact";
      }

      setActiveSection(currentSection);
    }

    function handleScroll() {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(
        updateNavigation
      );
    }

    updateNavigation();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    return () => {
      cancelAnimationFrame(frameId);

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );
    };
  }, []);

  // Close mobile menu when Escape is pressed

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isOpen]);

  // Close mobile menu when switching to desktop

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1280px)"
    );

    function handleDesktopChange(
      event: MediaQueryListEvent
    ) {
      if (event.matches) {
        setIsOpen(false);
      }
    }

    mediaQuery.addEventListener(
      "change",
      handleDesktopChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleDesktopChange
      );
    };
  }, []);

  // Smooth section navigation

  function navigateTo(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const section = document.getElementById(
      href.slice(1)
    );

    if (!section) return;

    event.preventDefault();

    setIsOpen(false);
    setActiveSection(href);

    const navHeight =
      headerRef.current
        ?.querySelector("nav")
        ?.getBoundingClientRect().height ?? 80;

    const top =
      href === "#home"
        ? 0
        : section.getBoundingClientRect().top +
          window.scrollY -
          navHeight -
          16;

    window.history.replaceState(
      null,
      "",
      href
    );

    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <header
      ref={headerRef}
      className={`
        sticky top-0 z-50
        border-b border-forest/10
        bg-cream/95 backdrop-blur-xl
        transition-shadow duration-300
        ${
          isScrolled
            ? "shadow-[0_4px_24px_rgba(41,53,43,0.06)]"
            : "shadow-none"
        }
      `}
    >

      {/* Main navigation */}

      <nav
        aria-label="Main navigation"
        className="
          section-container
          flex h-20 items-center
          justify-between gap-3 sm:gap-5
        "
      >

        {/* Brand identity */}

        <motion.a
          href="#home"
          onClick={(event) =>
            navigateTo(event, "#home")
          }
          aria-label="Connect with Manali — Home"
          whileHover={
            reduceMotion
              ? undefined
              : { scale: 1.04 }
          }
          whileTap={
            reduceMotion
              ? undefined
              : { scale: 0.97 }
          }
          className="
            flex min-w-0 flex-col
            items-start gap-1
            text-forest
            focus-visible:outline-olive
          "
        >

          {/* Brand name */}

          <span
            className="
              whitespace-nowrap
              font-heading font-bold
              text-base leading-none
              tracking-tight
              sm:text-xl
              2xl:text-2xl
            "
          >
            connect
            <span className="text-olive">
              With
            </span>
            Manali
            <span className="ml-0.5 font-mono font-medium tracking-normal text-olive">
              {"()"}
            </span>
          </span>

          {/* Brand tagline */}

          <span
            className="
              whitespace-nowrap
              text-[10px] font-medium
              leading-tight text-olive
              sm:text-xs
            "
          >
            Explore. Interact. Connect.
          </span>

        </motion.a>

        {/* Desktop navigation */}

        <div
          className="
            hidden items-center
            gap-4 xl:flex 2xl:gap-5
          "
        >

          {navLinks.map((link) => {
            const isActive =
              activeSection === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) =>
                  navigateTo(event, link.href)
                }
                aria-current={
                  isActive ? "location" : undefined
                }
                className={`
                  group relative whitespace-nowrap
                  py-2 text-[15px] 2xl:text-base
                  font-medium
                  transition-colors duration-200
                  ${
                    isActive
                      ? "text-olive"
                      : "text-forest hover:text-olive"
                  }
                `}
              >

                {link.label}

                {/* Active navigation underline */}

                <span
                  aria-hidden="true"
                  className={`
                    absolute bottom-0 left-0
                    h-[2px] rounded-full
                    bg-olive
                    transition-all duration-300
                    ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }
                  `}
                />

                {/* Active navigation dot */}

                {isActive && (
                  <motion.span
                    layoutId={
                      reduceMotion
                        ? undefined
                        : "active-navigation-dot"
                    }
                    aria-hidden="true"
                    className="
                      absolute -bottom-2 left-1/2
                      h-1 w-1 -translate-x-1/2
                      rounded-full bg-olive
                    "
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

              </a>
            );
          })}

        </div>

        {/* Desktop Let's Talk — AI assistant */}

        <motion.button
          type="button"
          onClick={() => setAssistantOpen(true)}
          aria-haspopup="dialog"
          aria-controls="manali-ai-chat"
          aria-expanded={assistantOpen}
          whileHover={
            reduceMotion
              ? undefined
              : { y: -2 }
          }
          whileTap={
            reduceMotion
              ? undefined
              : { scale: 0.97 }
          }
          className={`
            group hidden shrink-0
            items-center gap-2
            rounded-full px-6 py-3
            text-sm text-white
            transition-colors duration-300
            xl:flex
            ${
              assistantOpen
                ? "bg-olive"
                : "bg-forest hover:bg-olive"
            }
          `}
        >

          Let&apos;s Talk

          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="
              transition-transform duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              motion-reduce:transform-none
            "
          />

        </motion.button>

        {/* Mobile menu button */}

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={
            isOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() =>
            setIsOpen((previous) => !previous)
          }
          className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-full bg-sage text-forest
            transition-colors
            hover:bg-olive hover:text-white
            xl:hidden
          "
        >

          <AnimatePresence
            mode="wait"
            initial={false}
          >

            <motion.span
              key={isOpen ? "close" : "menu"}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, rotate: -45 }
              }
              animate={{
                opacity: 1,
                rotate: 0,
              }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: 45 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.18,
              }}
              className="
                flex items-center justify-center
              "
            >

              {isOpen
                ? <X size={22} />
                : <Menu size={22} />
              }

            </motion.span>

          </AnimatePresence>

        </button>

      </nav>

      {/* Mobile navigation panel */}

      <div
        id="mobile-menu"
        className="xl:hidden"
      >

        <AnimatePresence initial={false}>

          {isOpen && (

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { height: 0, opacity: 0 }
              }
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: "easeInOut",
              }}
              className="
                absolute left-0 right-0 top-20
                overflow-hidden
                border-t border-sage
                bg-cream shadow-lg
              "
            >

              <nav
                aria-label="Mobile navigation"
                className="
                  max-h-[calc(100dvh-80px)]
                  overflow-y-auto
                  px-6 py-6
                "
              >

                <p
                  className="
                    mb-4 text-xs font-semibold
                    uppercase tracking-[0.2em]
                    text-olive
                  "
                >
                  Explore my world
                </p>

                <div className="grid gap-1">

                  {navLinks.map((link, index) => {
                    const isActive =
                      activeSection === link.href;

                    return (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        onClick={(event) =>
                          navigateTo(event, link.href)
                        }
                        aria-current={
                          isActive
                            ? "location"
                            : undefined
                        }
                        initial={
                          reduceMotion
                            ? false
                            : {
                                opacity: 0,
                                x: -12,
                              }
                        }
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          duration: reduceMotion
                            ? 0
                            : 0.25,
                          delay: reduceMotion
                            ? 0
                            : index * 0.035,
                        }}
                        className={`
                          flex items-center
                          justify-between
                          rounded-xl px-4 py-3
                          text-base font-medium
                          transition-colors
                          ${
                            isActive
                              ? "bg-sage text-forest"
                              : "text-forest hover:bg-sage/50"
                          }
                        `}
                      >

                        <span>{link.label}</span>

                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className={
                            isActive
                              ? "text-forest"
                              : "text-olive"
                          }
                        />

                      </motion.a>
                    );
                  })}

                </div>

                {/* Mobile Let's Talk — AI assistant */}

                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setAssistantOpen(true);
                  }}
                  aria-haspopup="dialog"
                  aria-controls="manali-ai-chat"
                  aria-expanded={assistantOpen}
                  className="
                    mt-6 flex w-full
                    items-center justify-center gap-2
                    rounded-full
                    bg-forest px-6 py-4
                    text-sm font-medium text-white
                    transition-colors
                    hover:bg-olive
                  "
                >

                  Let&apos;s Talk

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                  />

                </button>

              </nav>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

      {/* Scroll progress indicator */}

      <div
        aria-hidden="true"
        className="
          absolute bottom-0 left-0
          h-[2px] w-full bg-sage/40
        "
      >

        <div
          className="
            h-full w-full origin-left bg-olive
          "
          style={{
            transform: `scaleX(${scrollProgress / 100})`,
          }}
        />

      </div>

      {/* AI Assistant popup */}

      <AIAssistant
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />

    </header>
  );
}