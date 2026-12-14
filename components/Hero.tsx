"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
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

const stats = [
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

const WAVE_DELAY = 5000;

// Enable audio for all videos.

function configureAudio(video: HTMLVideoElement) {
  video.defaultMuted = false;
  video.muted = false;
  video.volume = 1;
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const videos = useRef<
    Record<Clip, HTMLVideoElement | null>
  >({
    intro: null,
    hi: null,
    idle: null,
  });

  const activeRef = useRef<Clip>("intro");

  const busyRef = useRef(false);
  const requestRef = useRef(0);
  const visibleRef = useRef(false);
  const pausedRef = useRef(false);
  const awaitingStartRef = useRef(false);
  const reducedRef = useRef(false);

  const [active, setActive] =
    useState<Clip>("intro");

  const [playing, setPlaying] =
    useState(false);

  const [awaitingStart, setAwaitingStart] =
    useState(false);

  const [busy, setBusy] =
    useState(false);

  const [error, setError] =
    useState("");

  const [showWave, setShowWave] =
    useState(false);

  const [dubaiTime, setDubaiTime] =
    useState("");

  // Live Dubai local time.

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat(
      "en-US",
      {
        timeZone: "Asia/Dubai",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }
    );

    const update = () => {
      setDubaiTime(formatter.format(new Date()));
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

  // Check whether playback is available.

  const canPlay = useCallback(() => {
    return (
      visibleRef.current &&
      !document.hidden &&
      !pausedRef.current
    );
  }, []);

  // Play a selected video from the beginning.

  const playClip = useCallback(
    async (next: Clip): Promise<boolean> => {
      const video = videos.current[next];

      if (!video || busyRef.current) {
        return false;
      }

      const request = ++requestRef.current;

      const old = activeRef.current;
      const previous = videos.current[old];

      busyRef.current = true;

      setBusy(true);
      setError("");
      setShowWave(false);

      try {
        video.loop = next === "idle";

        // All three videos have audio enabled.

        configureAudio(video);

        if (video.readyState > 0) {
          video.currentTime = 0;
        }

        // Prevent overlapping videos and audio.

        if (old !== next) {
          previous?.pause();
        }

        if (
          canPlay() &&
          (next !== "idle" || !reducedRef.current)
        ) {

          console.info("[Hero] Starting video", {
            clip: next,
            muted: video.muted,
            volume: video.volume,
            readyState: video.readyState,
          });

          await video.play();

          console.info("[Hero] Playback started", {
            clip: next,
            muted: video.muted,
            volume: video.volume,
            paused: video.paused,
          });

        } else if (next === "idle") {
          video.pause();
        } else {
          return false;
        }

        if (request !== requestRef.current) {
          return false;
        }

        activeRef.current = next;

        setActive(next);

        if (!canPlay()) {
          video.pause();
        }

        setPlaying(!video.paused);

        if (next === "intro") {
          awaitingStartRef.current = false;
          setAwaitingStart(false);
        }

        return true;

      } catch (error) {
        if (request === requestRef.current) {

          console.warn(
            `[Hero] ${next} playback failed:`,
            error
          );

          setPlaying(
            Boolean(previous && !previous.paused)
          );

        }

        return false;

      } finally {
        if (request === requestRef.current) {
          busyRef.current = false;
          setBusy(false);
        }
      }
    },
    [canPlay]
  );

  // Return to idle movement video.

  const returnToIdle = useCallback(async () => {
    const success = await playClip("idle");

    if (!success && !busyRef.current) {
      setError(
        "Animation unavailable. Please check the video files."
      );
    }
  }, [playClip]);

  // Automatically start introduction with audio.

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let disposed = false;
    let initialized = false;

    reducedRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const waitForPlay = () => {
      awaitingStartRef.current = true;

      setAwaitingStart(true);
      setPlaying(false);
    };

    const initialize = async () => {
      if (
        disposed ||
        initialized ||
        busyRef.current ||
        !canPlay()
      ) {
        return;
      }

      initialized = true;

      // Accessibility: respect reduced motion.

      if (reducedRef.current) {

        console.info(
          "[Hero] Reduced motion is enabled. Waiting for Play."
        );

        waitForPlay();

        return;
      }

      // Introduction must always play first.

      const success = await playClip("intro");

      if (disposed) return;

      // Never mute the introduction.
      // Wait for user interaction if audible autoplay fails.

      if (!success) {
        videos.current.intro?.pause();

        waitForPlay();
      }
    };

    const syncPlayback = () => {
      if (disposed) return;

      // Pause when character is outside the viewport
      // or the browser tab is hidden.

      if (!canPlay()) {

        if (!busyRef.current) {
          for (const video of Object.values(
            videos.current
          )) {
            video?.pause();
          }
        }

        return;
      }

      if (!initialized) {
        void initialize();
        return;
      }

      if (
        busyRef.current ||
        awaitingStartRef.current
      ) {
        return;
      }

      const current =
        videos.current[activeRef.current];

      if (
        current &&
        current.paused &&
        !current.ended &&
        (
          activeRef.current !== "idle" ||
          !reducedRef.current
        )
      ) {

        configureAudio(current);

        void current.play().catch((error) => {
          if (!disposed) {
            console.warn(
              "[Hero] Resume playback failed:",
              error
            );
          }
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {

        visibleRef.current =
          entry.isIntersecting;

        syncPlayback();

      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(container);

    // Start immediately when the character
    // is already visible on website opening.

    const rect =
      container.getBoundingClientRect();

    visibleRef.current =
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.top < window.innerHeight;

    if (visibleRef.current) {
      syncPlayback();
    }

    document.addEventListener(
      "visibilitychange",
      syncPlayback
    );

    return () => {
      disposed = true;

      requestRef.current += 1;
      busyRef.current = false;

      observer.disconnect();

      document.removeEventListener(
        "visibilitychange",
        syncPlayback
      );

      for (const video of Object.values(
        videos.current
      )) {
        video?.pause();
      }
    };

  }, [canPlay, playClip]);

  // Display waving emoji after five idle seconds.

  useEffect(() => {
    if (
      active !== "idle" ||
      awaitingStart ||
      busy ||
      showWave ||
      (!playing && !reducedRef.current)
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (
        canPlay() &&
        !busyRef.current &&
        !awaitingStartRef.current &&
        activeRef.current === "idle"
      ) {
        setShowWave(true);
      }
    }, WAVE_DELAY);

    return () => {
      window.clearTimeout(timer);
    };

  }, [
    active,
    awaitingStart,
    busy,
    playing,
    showWave,
    canPlay,
  ]);

  // Clicking waving emoji plays greeting.

  const handleWaveClick = async () => {
    if (
      busyRef.current ||
      awaitingStartRef.current ||
      activeRef.current !== "idle"
    ) {
      return;
    }

    visibleRef.current = true;
    pausedRef.current = false;

    const success = await playClip("hi");

    if (!success) {
      await returnToIdle();

      setError(
        "Greeting unavailable. Please try again."
      );

      setShowWave(true);
    }
  };

  // Introduction and greeting return to idle.

  const handleEnded = (clip: Clip) => {
    if (
      clip !== activeRef.current ||
      clip === "idle" ||
      busyRef.current
    ) {
      return;
    }

    awaitingStartRef.current = false;

    setAwaitingStart(false);

    void returnToIdle();
  };

  // Replay full introduction with sound.

  const replayIntro = async () => {
    if (busyRef.current) return;

    visibleRef.current = true;
    pausedRef.current = false;

    const success = await playClip("intro");

    if (!success) {
      setError(
        "Couldn't play the introduction. Please try again."
      );
    }
  };

  // Clicking the character starts introduction.

  const handleCharacterClick = () => {
    if (awaitingStartRef.current) {
      void replayIntro();
      return;
    }

    const current =
      videos.current[activeRef.current];

    if (
      activeRef.current !== "idle" &&
      current &&
      !current.paused &&
      !current.ended
    ) {
      return;
    }

    void replayIntro();
  };

  // Play and pause control.

  const togglePlayback = async () => {
    if (busyRef.current) return;

    if (awaitingStartRef.current) {
      await replayIntro();
      return;
    }

    const video =
      videos.current[activeRef.current];

    if (!video) return;

    if (!video.paused) {

      pausedRef.current = true;

      video.pause();

      return;
    }

    pausedRef.current = false;

    try {
      if (video.ended) {
        video.currentTime = 0;
      }

      configureAudio(video);

      await video.play();

      setPlaying(true);
      setError("");

    } catch (error) {

      console.warn(
        "[Hero] Resume playback failed:",
        error
      );

      setError(
        "Playback unavailable. Please try again."
      );
    }
  };

  const controlClass =
    "flex h-11 w-11 shrink-0 items-center " +
    "justify-center rounded-full border " +
    "border-forest/10 bg-cream/95 text-forest " +
    "shadow-sm transition-colors hover:bg-white " +
    "disabled:cursor-wait disabled:opacity-50";

  const message =
    error ||
    (
      awaitingStart
        ? "Click the character or play button to start the introduction with sound."
        : active === "intro"
          ? "Introduction"
          : active === "hi"
            ? "Greeting"
            : showWave
              ? "Select the waving hand to play the greeting."
              : "Interactive character ready."
    );

  return (
    <section
      id="home"
      className="section-container py-8 lg:py-12"
    >

      {/* Main hero frame */}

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

              Gandhi<span className="text-olive">.</span>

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
              to build meaningful, scalable digital solutions.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm text-olive">

              <MapPin
                size={17}
                aria-hidden="true"
              />

              Dubai, United Arab Emirates

            </div>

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

          {/* Interactive character */}

          <div
            ref={containerRef}
            className="relative min-w-0"
          >

            <div className="relative h-[340px] sm:h-[450px] lg:h-[540px]">

              {/* Seamless video edges */}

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

                {/* Preloaded video layers */}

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

                    muted={false}

                    loop={clip.id === "idle"}

                    playsInline

                    preload="auto"

                    aria-hidden="true"

                    onPlaying={() => {
                      if (
                        activeRef.current === clip.id
                      ) {
                        setPlaying(true);
                      }
                    }}

                    onPause={() => {
                      if (
                        activeRef.current === clip.id
                      ) {
                        setPlaying(false);
                      }
                    }}

                    onEnded={() => {
                      handleEnded(clip.id);
                    }}

                    onError={(event) => {

                      console.warn(
                        `[Hero] Video file error: ${clip.id}`,
                        event.currentTarget.error
                      );

                      if (
                        activeRef.current === clip.id
                      ) {
                        setPlaying(false);

                        setError(
                          "Video unavailable. Please check the file."
                        );
                      }
                    }}

                    style={{
                      filter: `brightness(${clip.brightness})`,
                    }}

                    className={`
                      pointer-events-none
                      absolute inset-0
                      h-full w-full
                      object-cover object-center
                      transition-opacity
                      duration-[250ms]
                      ease-in-out
                      motion-reduce:transition-none

                      ${
                        active === clip.id
                          ? "opacity-100"
                          : "opacity-0"
                      }
                    `}
                  />

                ))}

              </div>

              {/* Character interaction */}

              <button
                type="button"
                onClick={handleCharacterClick}
                disabled={busy}

                aria-label={
                  awaitingStart
                    ? "Play Manali's introduction with sound"
                    : "Replay Manali's introduction"
                }

                title={
                  awaitingStart
                    ? "Play introduction with sound"
                    : "Replay introduction"
                }

                className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-2 focus-visible:outline-olive disabled:cursor-wait"
              />

              {/* Waving emoji */}

              {showWave &&
                !awaitingStart &&
                active === "idle" && (

                  <button
                    type="button"
                    onClick={handleWaveClick}
                    disabled={busy}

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

            {/* Play/Pause and Replay controls */}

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

              <div className="flex shrink-0 items-center gap-2">

                {/* Play / Pause */}

                <button
                  type="button"
                  onClick={togglePlayback}
                  disabled={busy}

                  aria-label={
                    awaitingStart
                      ? "Play introduction with sound"
                      : playing
                        ? "Pause animation"
                        : "Play animation"
                  }

                  title={
                    awaitingStart
                      ? "Play introduction with sound"
                      : playing
                        ? "Pause"
                        : "Play"
                  }

                  className={controlClass}
                >

                  {playing && !awaitingStart ? (
                    <Pause size={18} />
                  ) : (
                    <Play size={18} />
                  )}

                </button>

                {/* Replay introduction */}

                <button
                  type="button"
                  onClick={replayIntro}
                  disabled={busy}

                  aria-label="Replay full introduction"
                  title="Replay introduction"

                  className={controlClass}
                >

                  <RotateCcw size={18} />

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Professional information cards */}

      <div className="mt-5 grid gap-3 sm:grid-cols-3">

        {stats.map((stat) => (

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

        {/* Dubai location and local time */}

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
            {dubaiTime ? ` · ${dubaiTime}` : ""}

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