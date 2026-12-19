"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";

import {
  ArrowUpRight,
  ArrowDown,
  Download,
  MapPin,
  RotateCcw,
  Play,
  Pause,
} from "lucide-react";

type Clip = "intro" | "hi" | "idle";

type PlaybackResult =
  | "played"
  | "deferred"
  | "failed"
  | "cancelled";

// Character video files

const CLIPS = [
  {
    id: "intro",
    src: "/videos/manali-intro.mp4",
    brightness: 1,
  },
  {
    id: "hi",
    src: "/videos/manali-hi.mp4",
    brightness: 1.02,
  },
  {
    id: "idle",
    src: "/videos/manali-idle.mp4",
    brightness: 1.13,
  },
] as const;

// Professional statistics

const STATS = [
  {
    value: "5+",
    label: "Years of industry experience",
    color: "bg-peach",
  },
  {
    value: "MSc AI",
    label: "Heriot-Watt University, Dubai",
    color: "bg-sage",
  },
];

// Compact video controls

const CONTROL_CLASS =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full " +
  "border border-forest/10 bg-cream/95 text-forest shadow-sm " +
  "transition-colors hover:bg-white";

// Audio configuration

function configureAudio(
  video: HTMLVideoElement,
  clip: Clip
) {
  // Only the movement video is silent.
  // Introduction and greeting always retain sound.

  video.defaultMuted = clip === "idle";
  video.muted = clip === "idle";
  video.volume = 1;
}

export default function Hero() {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const videos = useRef<
    Record<Clip, HTMLVideoElement | null>
  >({
    intro: null,
    hi: null,
    idle: null,
  });

  // Playback references

  const activeRef = useRef<Clip>("intro");
  const requestRef = useRef(0);
  const startingRef = useRef(false);
  const visibleRef = useRef(false);
  const pausedRef = useRef(false);
  const reducedRef = useRef(false);
  const awaitingIntroRef = useRef(true);

  // Component state

  const [active, setActive] =
    useState<Clip>("intro");

  const [playing, setPlaying] =
    useState(false);

  const [awaitingIntro, setAwaitingIntro] =
    useState(true);

  const [showWave, setShowWave] =
    useState(false);

  const [error, setError] =
    useState("");

  const [dubaiTime, setDubaiTime] =
    useState("");

  // ========================================
  // DUBAI LOCAL TIME
  // ========================================

  useEffect(() => {
    const formatter =
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dubai",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });

    const update = () => {
      setDubaiTime(
        formatter.format(new Date())
      );
    };

    update();

    const timer = window.setInterval(
      update,
      1000
    );

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  // ========================================
  // PLAYBACK CONDITIONS
  // ========================================

  const canPlay = useCallback(
    () =>
      visibleRef.current &&
      !document.hidden &&
      !pausedRef.current,
    []
  );

  const markIntroPending = useCallback(
    (pending: boolean) => {
      awaitingIntroRef.current = pending;
      setAwaitingIntro(pending);
    },
    []
  );

  // ========================================
  // MAIN VIDEO PLAYER
  // ========================================

  const playClip = useCallback(
    async (
      clip: Clip,
      restart = true,
      manual = false
    ): Promise<PlaybackResult> => {
      const video = videos.current[clip];

      if (!video) {
        return "failed";
      }

      const request = ++requestRef.current;

      startingRef.current = true;

      setPlaying(false);
      setError("");
      setShowWave(false);

      try {
        // Stop all other videos.

        for (const [id, other] of Object.entries(
          videos.current
        )) {
          if (id !== clip) {
            other?.pause();
          }
        }

        activeRef.current = clip;
        setActive(clip);

        // Configure correct audio.

        configureAudio(video, clip);

        // Only movement video loops.

        video.loop = clip === "idle";

        // Restart from the beginning when required.

        if (
          (restart || video.ended) &&
          video.readyState > 0
        ) {
          video.currentTime = 0;
        }

        // Respect visibility and reduced-motion settings.

        if (
          !canPlay() ||
          (
            clip === "idle" &&
            reducedRef.current &&
            !manual
          )
        ) {
          video.pause();

          setPlaying(false);

          return "deferred";
        }

        // Attempt playback immediately.

        await video.play();

        // Ignore outdated playback requests.

        if (request !== requestRef.current) {
          return "cancelled";
        }

        if (!canPlay()) {
          video.pause();
        }

        setPlaying(!video.paused);

        return "played";

      } catch (err) {
        if (request !== requestRef.current) {
          return "cancelled";
        }

        console.warn(
          `[Hero] Could not play ${clip}:`,
          err instanceof Error
            ? `${err.name}: ${err.message}`
            : err
        );

        setPlaying(false);

        return "failed";

      } finally {
        if (request === requestRef.current) {
          startingRef.current = false;
        }
      }
    },
    [canPlay]
  );

  // ========================================
  // AUTOMATIC MOVEMENT VIDEO
  // ========================================

  const returnToIdle = useCallback(
    async () => {
      const result =
        await playClip("idle");

      if (result === "failed") {
        setError(
          "Animation unavailable. Please try replaying."
        );
      }
    },
    [playClip]
  );

  // ========================================
  // INTRODUCTION WITH SOUND
  // ========================================

  const startIntroduction = useCallback(
    async () => {
      markIntroPending(true);

      // Always attempt the introduction with sound.

      const result =
        await playClip("intro");

      if (result === "played") {
        markIntroPending(false);

      } else if (
        result === "failed" ||
        result === "deferred"
      ) {
        // If Chrome blocks the spoken introduction,
        // automatically start the movement video.
        //
        // Keep the spoken introduction pending until
        // the visitor interacts with the hero.

        await returnToIdle();
      }
    },
    [
      markIntroPending,
      playClip,
      returnToIdle,
    ]
  );

  // ========================================
  // AUTOMATIC PLAYBACK ON WEBSITE LOAD
  // ========================================

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let disposed = false;
    let initialized = false;

    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    reducedRef.current =
      mediaQuery.matches;

    const syncPlayback = () => {
      if (disposed) return;

      // Pause videos when the hero is outside
      // the viewport or browser tab is hidden.

      if (!canPlay()) {
        Object.values(
          videos.current
        ).forEach((video) => {
          video?.pause();
        });

        return;
      }

      // Initialize automatic playback.

      if (!initialized) {
        initialized = true;

        if (reducedRef.current) {
          void returnToIdle();
        } else {
          void startIntroduction();
        }

        return;
      }

      if (startingRef.current) {
        return;
      }

      const current =
        videos.current[activeRef.current];

      // Resume playback when the hero becomes visible.

      if (
        current?.paused &&
        !current.ended &&
        !(
          activeRef.current === "idle" &&
          reducedRef.current
        )
      ) {
        if (
          activeRef.current === "intro" &&
          awaitingIntroRef.current
        ) {
          void startIntroduction();

        } else {
          void playClip(
            activeRef.current,
            false
          );
        }
      }
    };

    // Observe hero visibility.

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          visibleRef.current =
            entry.isIntersecting;

          syncPlayback();
        },
        {
          threshold: 0.2,
        }
      );

    // Respond to reduced-motion changes.

    const updateMotionPreference = () => {
      reducedRef.current =
        mediaQuery.matches;

      if (
        reducedRef.current &&
        activeRef.current === "idle"
      ) {
        videos.current.idle?.pause();

      } else {
        syncPlayback();
      }
    };

    observer.observe(container);

    document.addEventListener(
      "visibilitychange",
      syncPlayback
    );

    mediaQuery.addEventListener(
      "change",
      updateMotionPreference
    );

    // Determine initial visibility immediately.

    const rect =
      container.getBoundingClientRect();

    visibleRef.current =
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.top < window.innerHeight;

    syncPlayback();

    // Cleanup.

    return () => {
      disposed = true;

      requestRef.current += 1;

      startingRef.current = false;

      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        syncPlayback
      );

      mediaQuery.removeEventListener(
        "change",
        updateMotionPreference
      );

      Object.values(
        videos.current
      ).forEach((video) => {
        video?.pause();
      });
    };
  }, [
    canPlay,
    playClip,
    returnToIdle,
    startIntroduction,
  ]);

  // ========================================
  // WAVING HAND ANIMATION
  // ========================================

  useEffect(() => {
    if (
      active !== "idle" ||
      awaitingIntro ||
      !playing ||
      showWave
    ) {
      return;
    }

    const timer = window.setTimeout(
      () => {
        if (
          canPlay() &&
          activeRef.current === "idle"
        ) {
          setShowWave(true);
        }
      },
      5000
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    active,
    awaitingIntro,
    playing,
    showWave,
    canPlay,
  ]);

  // ========================================
  // REPLAY INTRODUCTION
  // ========================================

  const replayIntro = () => {
    pausedRef.current = false;
    visibleRef.current = true;

    void startIntroduction();
  };

  // ========================================
  // FIRST VISITOR INTERACTION
  // ========================================

  const handleHomepageClick = (
    event: MouseEvent<HTMLElement>
  ) => {
    if (
      !event.isTrusted ||
      !awaitingIntroRef.current ||
      reducedRef.current ||
      !canPlay()
    ) {
      return;
    }

    // Do not interfere with navigation links,
    // buttons, forms or other interactive elements.

    if (
      event.target instanceof Element &&
      event.target.closest(
        "a, button, input, textarea, select, [role='button']"
      )
    ) {
      return;
    }

    // Start the complete introduction with sound.

    replayIntro();
  };

  // ========================================
  // CHARACTER INTERACTION
  // ========================================

  const handleCharacterClick = () => {
    if (
      awaitingIntroRef.current ||
      activeRef.current === "idle"
    ) {
      replayIntro();

    } else if (
      videos.current[activeRef.current]?.paused
    ) {
      pausedRef.current = false;

      void playClip(
        activeRef.current,
        false
      );
    }
  };

  // ========================================
  // HI VIDEO
  // ========================================

  const handleWaveClick = async () => {
    if (
      activeRef.current !== "idle" ||
      awaitingIntroRef.current
    ) {
      return;
    }

    pausedRef.current = false;

    const result =
      await playClip("hi");

    if (result === "failed") {
      await returnToIdle();

      setError(
        "Greeting unavailable. Please try again."
      );
    }
  };

  // ========================================
  // VIDEO COMPLETION
  // ========================================

  const handleEnded = (clip: Clip) => {
    if (
      clip === "idle" ||
      clip !== activeRef.current ||
      !videos.current[clip]?.ended
    ) {
      return;
    }

    markIntroPending(false);

    // Return to movement after the
    // introduction or greeting ends.

    void returnToIdle();
  };

  // ========================================
  // PLAY / PAUSE BUTTON
  // ========================================

  const togglePlayback = () => {
    const current =
      videos.current[activeRef.current];

    if (!current) return;

    if (!current.paused) {
      pausedRef.current = true;

      requestRef.current += 1;

      startingRef.current = false;

      current.pause();

      setPlaying(false);

      return;
    }

    pausedRef.current = false;

    if (awaitingIntroRef.current) {
      replayIntro();

    } else {
      void playClip(
        activeRef.current,
        false,
        true
      );
    }
  };

  const playLabel = playing
    ? "Pause animation"
    : awaitingIntro
      ? "Play introduction with sound"
      : "Play animation";

  const message =
    error ||
    (
      awaitingIntro
        ? "Select the character or replay icon to hear the introduction."
        : active === "intro"
          ? "Introduction"
          : active === "hi"
            ? "Greeting"
            : showWave
              ? "Select the waving hand to play the greeting."
              : "Interactive character ready."
    );

  // ========================================
  // HERO SECTION
  // ========================================

  return (
    <section
      id="home"
      onClick={handleHomepageClick}
      className="section-container py-8 lg:py-12"
    >
      {/* Main hero card */}

      <div className="overflow-hidden rounded-[2.25rem] border border-forest/5 bg-sage px-6 pt-10 sm:px-10 lg:rounded-[3rem] lg:px-12 lg:pt-12">

        <div className="grid items-center gap-5 lg:grid-cols-[1fr_0.95fr]">

          {/* Personal information */}

          <div className="relative z-10 min-w-0 lg:pb-12">

            <p className="text-lg font-medium text-olive">
              Hello, I&apos;m
            </p>

            <h1 className="mt-3 text-[clamp(3.15rem,7vw,6.25rem)] font-bold leading-[0.95] tracking-tight text-forest">
              Manali
              <br />
              Gandhi
              <span className="text-olive">
                .
              </span>
            </h1>

            <p className="accent-text mt-6 text-2xl leading-snug sm:text-3xl">
              Building intelligent digital experiences.
            </p>

            <p className="mt-5 text-base font-semibold text-forest sm:text-lg">
              Full Stack Developer | AI Engineer
            </p>

            <p className="mt-3 max-w-lg text-base leading-relaxed text-forest/75">
              I combine software engineering,
              artificial intelligence and creativity
              to build meaningful, scalable
              digital solutions.
            </p>

            {/* Location */}

            <div className="mt-5 flex items-center gap-2 text-sm text-olive">

              <MapPin
                size={17}
                aria-hidden="true"
              />

              Dubai, United Arab Emirates

            </div>

            {/* Main actions */}

            <div className="mt-7 flex flex-wrap gap-3">

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-olive"
              >
                Explore My Work

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </a>

              <a
                href="/documents/Manali-Gandhi-Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-forest/25 px-5 py-3.5 text-sm font-medium text-forest transition-colors hover:bg-cream"
              >
                Download CV

                <Download
                  size={18}
                  aria-hidden="true"
                />
              </a>

            </div>

          </div>

          {/* ========================================
              INTERACTIVE CHARACTER
          ======================================== */}

          <div
            ref={containerRef}
            className="relative min-w-0"
          >

            <div className="relative h-[340px] sm:h-[450px] lg:h-[540px]">

              {/* Seamless background edges */}

              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 4.5%, black 96.5%, transparent 100%)",

                  maskComposite: "intersect",

                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 4.5%, black 96.5%, transparent 100%)",

                  WebkitMaskComposite: "source-in",
                }}
              >

                {/* All three character videos */}

                {CLIPS.map((clip) => (

                  <video
                    key={clip.id}

                    ref={(element) => {
                      videos.current[clip.id] =
                        element;
                    }}

                    src={clip.src}

                    poster={
                      clip.id !== "hi"
                        ? "/images/character-original.jpg"
                        : undefined
                    }

                    muted={clip.id === "idle"}

                    loop={clip.id === "idle"}

                    playsInline

                    preload="auto"

                    aria-hidden="true"

                    onPlaying={() => {
                      if (
                        activeRef.current ===
                        clip.id
                      ) {
                        setPlaying(true);
                      }
                    }}

                    onPause={() => {
                      if (
                        activeRef.current ===
                          clip.id &&
                        videos.current[clip.id]
                          ?.paused
                      ) {
                        setPlaying(false);
                      }
                    }}

                    onEnded={() => {
                      handleEnded(clip.id);
                    }}

                    onError={(event) => {
                      console.warn(
                        "[Hero] Video error:",
                        clip.id,
                        event.currentTarget.error
                      );

                      if (
                        activeRef.current ===
                        clip.id
                      ) {
                        setPlaying(false);

                        setError(
                          "Video unavailable. Please check the file."
                        );
                      }
                    }}

                    style={{
                      filter:
                        `brightness(${clip.brightness})`,
                    }}

                    className={
                      "pointer-events-none absolute inset-0 h-full w-full " +
                      "object-cover object-center transition-opacity duration-[250ms] " +
                      "ease-in-out motion-reduce:transition-none " +
                      (
                        active === clip.id
                          ? "opacity-100"
                          : "opacity-0"
                      )
                    }
                  />

                ))}

              </div>

              {/* Invisible character interaction area */}

              <button
                type="button"

                onClick={handleCharacterClick}

                aria-label={
                  awaitingIntro
                    ? "Play Manali's introduction with sound"
                    : "Play Manali's character"
                }

                title={
                  awaitingIntro
                    ? "Play introduction with sound"
                    : "Interact with Manali"
                }

                className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-2 focus-visible:outline-olive"
              />

              {/* Waving hand button */}

              {showWave &&
                !awaitingIntro &&
                active === "idle" && (

                  <button
                    type="button"

                    onClick={handleWaveClick}

                    aria-label="Play short greeting"

                    title="Say hi"

                    className="absolute right-[12%] top-[18%] z-20 flex h-12 w-12 items-center justify-center rounded-full border border-forest/10 bg-peach text-2xl shadow-md transition-transform hover:scale-110 focus-visible:outline-olive animate-bounce motion-reduce:animate-none sm:h-14 sm:w-14 sm:text-3xl"

                    style={{
                      animationDuration: "650ms",
                      animationIterationCount: 1,
                    }}
                  >

                    <span aria-hidden="true">
                      👋
                    </span>

                  </button>

                )}

            </div>

            {/* ========================================
                COMPACT PLAYBACK CONTROLS
            ======================================== */}

            <div className="relative z-20 flex flex-wrap items-center justify-end gap-3 pb-6">

              <p
                aria-live="polite"
                className="sr-only"
              >
                {message}
              </p>

              {error && (

                <p className="mr-auto text-sm text-forest/75">
                  {error}
                </p>

              )}

              <div className="flex flex-wrap items-center gap-2">

                {/* Play and pause */}

                <button
                  type="button"

                  onClick={togglePlayback}

                  aria-label={playLabel}

                  title={playLabel}

                  className={CONTROL_CLASS}
                >

                  {playing ? (

                    <Pause
                      size={18}
                      aria-hidden="true"
                    />

                  ) : (

                    <Play
                      size={18}
                      aria-hidden="true"
                    />

                  )}

                </button>

                {/* Replay introduction */}

                <button
                  type="button"

                  onClick={replayIntro}

                  aria-label="Replay full introduction"

                  title="Replay introduction"

                  className={CONTROL_CLASS}
                >

                  <RotateCcw
                    size={18}
                    aria-hidden="true"
                  />

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ========================================
          PROFESSIONAL STATISTICS
      ======================================== */}

      <div className="mt-5 grid gap-3 sm:grid-cols-3">

        {STATS.map((stat) => (

          <div
            key={stat.label}

            className={`${stat.color} rounded-3xl border border-forest/5 px-6 py-5`}
          >

            <p className="font-heading text-3xl font-bold">
              {stat.value}
            </p>

            <p className="mt-1.5 text-sm text-forest/75">
              {stat.label}
            </p>

          </div>

        ))}

        {/* Dubai location and live local time */}

        <div className="rounded-3xl border border-forest/5 bg-white px-6 py-5">

          <div className="flex items-center gap-2">

            <p className="font-heading text-3xl font-bold">
              Dubai, UAE
            </p>

            <span
              aria-hidden="true"

              className="h-2.5 w-2.5 shrink-0 rounded-full bg-olive"
            />

          </div>

          <p className="mt-1.5 text-sm text-forest/75">
            Local time

            {dubaiTime
              ? ` · ${dubaiTime}`
              : ""}
          </p>

        </div>

      </div>

      {/* Scroll indicator */}

      <a
        href="#about"

        className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-olive"
      >

        <ArrowDown
          size={18}
          aria-hidden="true"
        />

        Scroll to explore

      </a>

    </section>
  );
}