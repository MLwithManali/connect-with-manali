"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import Image from "next/image";

import {
  X,
  Send,
  Mail,
  Download,
  ArrowLeft,
  ArrowUpRight,
  RotateCcw,
  CheckCircle,
} from "lucide-react";

import {
  getPortfolioFallback,
} from "@/lib/portfolio-knowledge";

// ========================================
// TYPES
// ========================================

type Message = {
  role: "assistant" | "user";
  content: string;
  source?: "portfolio";
};

type Props = {
  open: boolean;
  onClose: () => void;
};

// ========================================
// CONFIGURATION
// ========================================

const CV = "/documents/Manali-Gandhi-Resume.pdf";

// ========================================
// CLICKABLE PROFESSIONAL CONTACT LINKS
// ========================================

const CONTACT_LINK_PATTERN =
  /(manaligandhiuae@gmail\.com|https:\/\/www\.linkedin\.com\/in\/manali-gandhi-44b465384\/?|https:\/\/github\.com\/MLwithManali\/?)/gi;

function renderAssistantContent(content: string) {
  return content
    .split(CONTACT_LINK_PATTERN)
    .map((part, index) => {
      const normalized = part
        .toLowerCase()
        .replace(/\/$/, "");

      let href: string | undefined;

      if (
        normalized === "manaligandhiuae@gmail.com"
      ) {
        href = "mailto:manaligandhiuae@gmail.com";
      } else if (
        normalized ===
        "https://www.linkedin.com/in/manali-gandhi-44b465384"
      ) {
        href =
          "https://www.linkedin.com/in/manali-gandhi-44b465384/";
      } else if (
        normalized ===
        "https://github.com/mlwithmanali"
      ) {
        href = "https://github.com/MLwithManali";
      }

      if (!href) {
        return part;
      }

      const external = href.startsWith("https://");

      return (
        <a
          key={index}
          href={href}
          target={external ? "_blank" : undefined}
          rel={
            external
              ? "noopener noreferrer"
              : undefined
          }
          className="
            font-medium
            text-forest
            underline
            decoration-olive
            underline-offset-4
            hover:text-olive
            [overflow-wrap:anywhere]
          "
        >
          {part}
        </a>
      );
    });
}

// ========================================
// WELCOME MESSAGE
// ========================================

const WELCOME: Message = {
  role: "assistant",

  content:
    "Hi! 👋 I'm Manali's professional AI assistant. Explore her experience, skills, education and AI projects, or send her a message about a career opportunity.",
};

// ========================================
// SUGGESTED QUESTIONS
// ========================================

const TOPICS = [
  {
    label: "About Manali",

    question: "Tell me about Manali",

    answer:
      "Manali Gandhi is a Full Stack Developer and AI Engineer based in Dubai, UAE. She has five years of industry software development experience, a background in teaching and technical mentorship, and an MSc in Artificial Intelligence from Heriot-Watt University, Dubai.",

    related: [1, 2, 3],
  },

  {
    label: "Work experience",

    question: "What is her work experience?",

    answer:
      "Manali worked as a Full Stack Developer at Opus Technologies from 2015 to 2020. She also taught computer engineering as a lecturer at Jayvantrai Harrai Desai Polytechnic and an Assistant Professor at Uka Tarsadia University.",

    related: [2, 4, 3],
  },

  {
    label: "Technical skills",

    question: "What are her technical skills?",

    answer:
      "Her skills include Python, JavaScript, React, Node.js, Express.js, SQL, machine learning, deep learning, NLP, PyTorch and LLM integration.",

    related: [4, 5, 1],
  },

  {
    label: "Education",

    question: "What are her qualifications?",

    answer:
      "Manali completed an MSc in Artificial Intelligence at Heriot-Watt University, Dubai, in 2026. She also holds an M.Tech, a B.E. and a Diploma in Computer Engineering.",

    related: [5, 2, 4],
  },

  {
    label: "AI projects",

    question: "Tell me about her AI projects",

    answer:
      "Her projects include MedTrust AI, a healthcare information application, and speech emotion recognition research. DubaiBiz AI and PropIntel AI are described as planned full stack AI projects in her CV.",

    related: [5, 2, 1],
  },

  {
    label: "Research work",

    question: "Tell me about her research",

    answer:
      "Her MSc dissertation explored two-stream speech emotion recognition using ResNet-101, BiLSTM and attention, with a reported best test accuracy of 83.33% on the SAVEE dataset. Her M.Tech research explored blockchain consensus.",

    related: [4, 3, 2],
  },
];

// ========================================
// CONTACT FORM
// ========================================

const EMPTY_ENQUIRY = {
  name: "",
  email: "",
  company: "",
  message: "",
};

const INPUT =
  "w-full rounded-xl border border-forest/15 bg-white px-3 py-3 text-base text-forest outline-none focus:border-olive focus:ring-2 focus:ring-olive/20 sm:text-sm";

const ACTION =
  "flex items-center justify-center gap-2 rounded-xl border border-forest/15 bg-white px-3 py-3 text-sm font-medium transition-colors hover:bg-sage disabled:opacity-50";

function normalize(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[.!?]+$/, "");
}

// ========================================
// MAIN AI ASSISTANT COMPONENT
// ========================================

export default function AIAssistant({
  open,
  onClose,
}: Props) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const scrollRef =
    useRef<HTMLDivElement>(null);

  const chatRequest =
    useRef<AbortController | null>(null);

  const enquiryPending = useRef(false);

  // Conversation state.

  const [messages, setMessages] =
    useState<Message[]>([WELCOME]);

  const [question, setQuestion] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [mode, setMode] =
    useState<"chat" | "enquiry">("chat");

  const [ended, setEnded] =
    useState(false);

  const [showAll, setShowAll] =
    useState(false);

  // Enquiry state.

  const [enquiry, setEnquiry] =
    useState(EMPTY_ENQUIRY);

  const [sending, setSending] =
    useState(false);

  const [sent, setSent] =
    useState(false);

  const [status, setStatus] =
    useState("");

  // ========================================
  // RELATED SUGGESTED TOPICS
  // ========================================

  const lastQuestion = [...messages]
    .reverse()
    .find((item) => item.role === "user")
    ?.content;

  const topic = TOPICS.find(
    (item) =>
      normalize(item.question) ===
        normalize(lastQuestion ?? "") ||

      normalize(item.label) ===
        normalize(lastQuestion ?? "")
  );

  const suggestions =
    showAll || messages.length === 1
      ? TOPICS
      : (topic?.related ?? [0, 2, 4]).map(
          (index) => TOPICS[index]
        );

  // ========================================
  // OPEN AND CLOSE DIALOG
  // ========================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // ========================================
  // AUTOMATIC CONVERSATION SCROLL
  // ========================================

  useEffect(() => {
    const area = scrollRef.current;

    if (!open || !area) {
      return;
    }

    area.scrollTop =
      mode === "enquiry" ||
      messages.length === 1
        ? 0
        : area.scrollHeight;
  }, [
    open,
    mode,
    messages,
    loading,
    ended,
    showAll,
    sent,
  ]);

  // Cancel active chat request when unmounted.

  useEffect(
    () => () => {
      chatRequest.current?.abort();
    },
    []
  );

  // ========================================
  // RESET CONVERSATION
  // ========================================

  function resetConversation() {
    if (enquiryPending.current) {
      return;
    }

    chatRequest.current?.abort();

    chatRequest.current = null;

    setMessages([WELCOME]);

    setQuestion("");

    setLoading(false);

    setMode("chat");

    setEnded(false);

    setShowAll(false);

    setEnquiry(EMPTY_ENQUIRY);

    setStatus("");

    setSent(false);
  }

  // ========================================
  // CLOSE ASSISTANT
  // ========================================

  function closeAssistant() {
    if (enquiryPending.current) {
      return;
    }

    resetConversation();

    onClose();
  }

  // ========================================
  // END CONVERSATION
  // ========================================

  function endConversation() {
    if (chatRequest.current || ended) {
      return;
    }

    setMessages((previous) => [
      ...previous,

      {
        role: "assistant",

        content:
          "Thank you for visiting Manali's portfolio! Feel free to start a new conversation, download her CV or send her a message.",
      },
    ]);

    setEnded(true);
  }

  // ========================================
  // ASK THE AI ASSISTANT
  // ========================================

  async function ask(text: string) {
    const value = text.trim();

    if (!value || chatRequest.current) {
      return;
    }

    const next: Message[] = [
      ...messages,

      {
        role: "user",
        content: value,
      },
    ];

    setMessages(next);

    setQuestion("");

    setEnded(false);

    setShowAll(false);

    // Handle conversation-ending messages.

    if (
      /^(thanks|thank you|thanks a lot|bye|goodbye|that's all|that is all)$/.test(
        normalize(value)
      )
    ) {
      setMessages([
        ...next,

        {
          role: "assistant",

          content:
            "Thank you for stopping by! You're welcome to explore more, download Manali's CV or get in touch.",
        },
      ]);

      setEnded(true);

      return;
    }

    // Handle basic greetings.

    if (
      /^(hi|hello|hey)$/.test(
        normalize(value)
      )
    ) {
      setMessages([
        ...next,

        {
          role: "assistant",

          content:
            "Hello! How can I help you explore Manali's professional profile?",
        },
      ]);

      setShowAll(true);

      return;
    }

    // Create a new AI request.

    const controller =
      new AbortController();

    chatRequest.current = controller;

    setLoading(true);

    try {
      // Send recent conversation history.

      const history = next
        .slice(-12)
        .map(({ role, content }) => ({
          role,

          content: content.slice(0, 1500),
        }));

      if (history[0]?.role === "assistant") {
        history.shift();
      }

      // Call the assistant API.

      const response = await fetch(
        "/api/assistant",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            messages: history,
          }),

          signal: controller.signal,
        }
      );

      const data = await response.json();

      // Validate the AI response.

      if (
        !response.ok ||
        typeof data.reply !== "string" ||
        !data.reply.trim()
      ) {
        console.warn(
          "Assistant response status:",
          response.status
        );

        throw new Error(
          "Assistant unavailable"
        );
      }

      if (controller.signal.aborted) {
        return;
      }

      // Display the AI response.

      setMessages((previous) => [
        ...previous,

        {
          role: "assistant",

          content: data.reply.trim(),

          ...(data.source === "portfolio"
            ? {
                source: "portfolio" as const,
              }
            : {}),
        },
      ]);
    } catch {
      if (controller.signal.aborted) {
        return;
      }

      // Local fallback.
      // Provides related verified information
      // even when the assistant API fails.

      const previousQuestion =
        messages
          .slice()
          .reverse()
          .find(
            (item) => item.role === "user"
          )?.content ?? "";

      const reply: Message = {
        role: "assistant",

        content: getPortfolioFallback(
          value,
          previousQuestion
        ),

        source: "portfolio",
      };

      setMessages((previous) => [
        ...previous,
        reply,
      ]);
    } finally {
      if (chatRequest.current === controller) {
        chatRequest.current = null;

        setLoading(false);
      }
    }
  }

  // ========================================
  // OPEN CONTACT FORM
  // ========================================

  function openEnquiry() {
    setStatus("");

    setMode("enquiry");
  }

  // ========================================
  // SEND PROFESSIONAL ENQUIRY
  // ========================================

  async function sendEnquiry(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (enquiryPending.current || sent) {
      return;
    }

    enquiryPending.current = true;

    setSending(true);

    setStatus("");

    try {
      const response = await fetch(
        "/api/contact",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(enquiry),

          signal: AbortSignal.timeout(30000),
        }
      );

      const data = await response.json();

      if (
        !response.ok ||
        data.success !== true
      ) {
        throw new Error(
          "Message not confirmed"
        );
      }

      setSent(true);

      setEnquiry(EMPTY_ENQUIRY);
    } catch {
      setStatus(
        "We couldn't confirm delivery. Please check your details and wait before trying again."
      );
    } finally {
      enquiryPending.current = false;

      setSending(false);
    }
  }

  // ========================================
  // CHATBOT INTERFACE
  // ========================================

  return (
    <dialog
      ref={dialogRef}
      id="manali-ai-chat"
      aria-labelledby="manali-ai-title"
      onCancel={(event) => {
        event.preventDefault();

        closeAssistant();
      }}
      className="
        fixed inset-auto bottom-0 right-0 m-0
        h-[92dvh] max-h-[92dvh]
        w-full max-w-none overflow-hidden
        rounded-t-[28px]
        border border-forest/10
        bg-cream p-0 text-forest shadow-2xl
        backdrop:bg-forest/25
        sm:bottom-6 sm:right-6
        sm:h-[680px]
        sm:max-h-[calc(100dvh-48px)]
        sm:w-[440px]
        sm:rounded-[28px]
      "
    >
      <div className="flex h-full min-h-0 flex-col">

        {/* Assistant header */}

        <header
          className="
            flex shrink-0 items-center
            gap-3 bg-forest p-4 text-white
          "
        >
          <div
            className="
              relative h-12 w-12 shrink-0
              overflow-hidden rounded-full bg-sage
            "
          >
            <Image
              src="/images/character-original.jpg"
              alt=""
              fill
              sizes="48px"
              className="object-cover object-top"
            />
          </div>

          <div className="min-w-0 flex-1">

            <h2
              id="manali-ai-title"
              className="
                font-heading text-xl font-bold
              "
            >
              Manali AI
            </h2>

            <p className="mt-0.5 text-xs text-sage">
              Professional career assistant
            </p>

          </div>

          {/* Reset conversation */}

          <button
            type="button"
            disabled={sending}
            onClick={resetConversation}
            aria-label="Start new chat"
            title="New chat"
            className="
              rounded-full bg-white/10 p-2
              transition-colors hover:bg-white/20
              disabled:opacity-40
            "
          >
            <RotateCcw size={18} />
          </button>

          {/* Close chatbot */}

          <button
            type="button"
            disabled={sending}
            onClick={closeAssistant}
            aria-label="Close AI assistant"
            className="
              rounded-full bg-white/10 p-2
              transition-colors hover:bg-white/20
              disabled:opacity-40
            "
          >
            <X size={20} />
          </button>

        </header>

        {mode === "chat" ? (
          <>

            {/* Conversation area */}

            <div
              ref={scrollRef}
              className="
                min-h-0 flex-1 space-y-4
                overflow-y-auto px-4 py-5
              "
            >
              <div
                role="log"
                aria-label="Conversation"
                aria-live="polite"
                className="space-y-4"
              >

                {/* Chat messages */}

                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`
                        max-w-[92%]
                        whitespace-pre-wrap
                        break-words
                        rounded-2xl
                        px-4 py-3
                        text-sm leading-relaxed
                        ${
                          message.role === "user"
                            ? "rounded-br-sm bg-forest text-white"
                            : "rounded-bl-sm bg-sage/65 text-forest"
                        }
                      `}
                    >

                      {/* Identify fallback responses */}

                      {message.source === "portfolio" && (
                        <p
                          className="
                            mb-2 text-xs
                            font-semibold text-olive
                          "
                        >
                          Portfolio answer · Live AI unavailable
                        </p>
                      )}

                      {/* Render approved clickable links */}

                      {message.role === "assistant"
                        ? renderAssistantContent(
                            message.content
                          )
                        : message.content}

                    </div>
                  </div>
                ))}

                {/* Thinking status */}

                {loading && (
                  <p
                    role="status"
                    className="text-xs text-olive"
                  >
                    Manali AI is thinking...
                  </p>
                )}

              </div>

              {/* Suggested questions */}

              {!loading && !ended && (
                <div>

                  <p
                    className="
                      mb-2 text-xs
                      font-semibold text-olive
                    "
                  >
                    {messages.length === 1
                      ? "What would you like to explore?"
                      : "You may also want to ask"}
                  </p>

                  <div className="grid grid-cols-2 gap-2">

                    {suggestions.map((item) => (
                      <button
                        type="button"
                        key={item.label}
                        onClick={() =>
                          void ask(item.question)
                        }
                        className="
                          flex min-h-11
                          items-center
                          justify-between
                          gap-1 rounded-xl
                          border border-forest/10
                          bg-white
                          px-3 py-2.5
                          text-left text-xs
                          font-medium
                          transition-colors
                          hover:bg-peach/50
                        "
                      >
                        {item.label}

                        <ArrowUpRight
                          size={13}
                          className="
                            shrink-0 text-olive
                          "
                        />
                      </button>
                    ))}

                  </div>

                  {messages.length > 1 && (
                    <div
                      className="
                        mt-3 flex flex-wrap
                        items-center
                        justify-between gap-2
                      "
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setShowAll(!showAll)
                        }
                        className="
                          text-xs font-medium
                          text-olive underline
                          underline-offset-4
                        "
                      >
                        {showAll
                          ? "Show fewer topics"
                          : "More questions"}
                      </button>

                      <button
                        type="button"
                        onClick={endConversation}
                        className="
                          text-xs text-forest/75
                          hover:text-forest
                        "
                      >
                        End conversation
                      </button>

                    </div>
                  )}

                </div>
              )}

              {/* Conversation ended */}

              {ended && (
                <div
                  className="
                    grid gap-2 rounded-2xl
                    border border-forest/10
                    bg-white p-4
                  "
                >
                  <button
                    type="button"
                    onClick={resetConversation}
                    className="
                      flex items-center
                      justify-center gap-2
                      rounded-xl bg-forest
                      px-4 py-3 text-sm
                      font-medium text-white
                    "
                  >
                    <RotateCcw size={16} />

                    Start new conversation
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEnded(false);

                      setShowAll(true);
                    }}
                    className={ACTION}
                  >
                    Continue conversation
                  </button>

                  <button
                    type="button"
                    onClick={closeAssistant}
                    className={ACTION}
                  >
                    Close chat
                  </button>

                </div>
              )}

            </div>

            {/* Quick professional actions */}

            <div
              className="
                flex shrink-0 flex-wrap gap-2
                border-t border-forest/10
                px-4 py-3
              "
            >
              <button
                type="button"
                onClick={openEnquiry}
                className="
                  inline-flex items-center gap-2
                  rounded-full bg-peach
                  px-3 py-2.5
                  text-xs font-semibold
                "
              >
                <Mail size={15} />

                {sent
                  ? "View sent enquiry"
                  : "Send a message"}
              </button>

              <a
                href={CV}
                download
                className="
                  inline-flex items-center gap-2
                  rounded-full
                  border border-forest/15
                  px-3 py-2.5
                  text-xs font-medium
                "
              >
                <Download size={15} />

                Download CV
              </a>

            </div>

            {/* Question input */}

            {!ended && (
              <form
                onSubmit={(event) => {
                  event.preventDefault();

                  void ask(question);
                }}
                className="
                  flex shrink-0 items-center
                  gap-2 border-t
                  border-forest/10 p-3
                "
              >
                <input
                  aria-label="Ask Manali AI a question"
                  placeholder="Ask about Manali..."
                  value={question}
                  onChange={(event) =>
                    setQuestion(event.target.value)
                  }
                  maxLength={1000}
                  className={INPUT}
                  disabled={loading}
                  autoComplete="off"
                />

                <button
                  type="submit"
                  disabled={
                    loading || !question.trim()
                  }
                  aria-label="Send question"
                  className="
                    flex h-11 w-11 shrink-0
                    items-center justify-center
                    rounded-xl bg-forest
                    text-white
                    disabled:opacity-40
                  "
                >
                  <Send size={19} />
                </button>

              </form>
            )}

            {/* Portfolio information notice */}

            <p
              className="
                shrink-0 px-4 pb-3
                text-center text-xs text-forest/65
              "
            >
              Answers based on Manali&apos;s public portfolio
            </p>

          </>
        ) : (

          /* ========================================
             PROFESSIONAL ENQUIRY SECTION
             ======================================== */

          <div
            ref={scrollRef}
            className="
              min-h-0 flex-1
              overflow-y-auto p-5
            "
          >
            <button
              type="button"
              disabled={sending}
              onClick={() => setMode("chat")}
              className="
                mb-5 inline-flex items-center
                gap-2 text-sm font-medium
                text-olive disabled:opacity-50
              "
            >
              <ArrowLeft size={16} />

              Back to conversation
            </button>

            {sent ? (

              /* Message successfully sent */

              <div
                className="
                  rounded-2xl
                  border border-forest/10
                  bg-sage/40 p-5
                "
              >
                <div
                  className="
                    mb-4 inline-flex
                    rounded-full bg-sage
                    p-3 text-forest
                  "
                >
                  <CheckCircle size={30} />
                </div>

                <h3
                  className="
                    font-heading text-2xl
                    font-bold
                  "
                >
                  Thank you!
                </h3>

                <p
                  role="status"
                  className="
                    mt-2 text-sm leading-relaxed
                  "
                >
                  Your message has been sent to Manali.
                  She can reply directly to the email you
                  provided.
                </p>

                <div className="mt-6 grid gap-2">

                  <button
                    type="button"
                    onClick={resetConversation}
                    className="
                      flex items-center
                      justify-center gap-2
                      rounded-xl bg-forest
                      px-4 py-3
                      text-sm font-medium
                      text-white
                    "
                  >
                    <RotateCcw size={16} />

                    Start new conversation
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode("chat")}
                    className={ACTION}
                  >
                    Continue conversation
                  </button>

                  <a
                    href={CV}
                    download
                    className={ACTION}
                  >
                    <Download size={16} />

                    Download CV
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);

                      setEnquiry(EMPTY_ENQUIRY);

                      setStatus("");
                    }}
                    className={ACTION}
                  >
                    <Mail size={16} />

                    Send another message
                  </button>

                  <button
                    type="button"
                    onClick={closeAssistant}
                    className="
                      mt-2 text-sm text-olive
                      underline underline-offset-4
                    "
                  >
                    Close chat
                  </button>

                </div>

              </div>

            ) : (

              /* Professional contact form */

              <>
                <h3
                  className="
                    font-heading
                    text-2xl font-bold
                  "
                >
                  Connect with Manali
                </h3>

                <p
                  className="
                    mt-2 text-sm leading-relaxed
                    text-forest/75
                  "
                >
                  Share your career opportunity or enquiry.
                  Your message and contact details will be
                  emailed directly to Manali when you select
                  Send message.
                </p>

                <form
                  onSubmit={sendEnquiry}
                  className="mt-5 space-y-4"
                >
                  <fieldset
                    disabled={sending}
                    className="space-y-4"
                  >

                    {/* Name field */}

                    <label className="block text-sm font-medium">
                      Your name

                      <input
                        required
                        maxLength={100}
                        autoComplete="name"
                        value={enquiry.name}
                        onChange={(event) =>
                          setEnquiry({
                            ...enquiry,

                            name: event.target.value,
                          })
                        }
                        className={`mt-2 ${INPUT}`}
                      />
                    </label>

                    {/* Email field */}

                    <label className="block text-sm font-medium">
                      Your email

                      <input
                        required
                        type="email"
                        maxLength={254}
                        autoComplete="email"
                        value={enquiry.email}
                        onChange={(event) =>
                          setEnquiry({
                            ...enquiry,

                            email: event.target.value,
                          })
                        }
                        className={`mt-2 ${INPUT}`}
                      />
                    </label>

                    {/* Company field */}

                    <label className="block text-sm font-medium">
                      Company (optional)

                      <input
                        maxLength={150}
                        autoComplete="organization"
                        value={enquiry.company}
                        onChange={(event) =>
                          setEnquiry({
                            ...enquiry,

                            company: event.target.value,
                          })
                        }
                        className={`mt-2 ${INPUT}`}
                      />
                    </label>

                    {/* Message field */}

                    <label className="block text-sm font-medium">
                      Your message

                      <textarea
                        required
                        rows={4}
                        maxLength={2000}
                        value={enquiry.message}
                        onChange={(event) =>
                          setEnquiry({
                            ...enquiry,

                            message: event.target.value,
                          })
                        }
                        className={`mt-2 resize-y ${INPUT}`}
                      />
                    </label>

                    {/* Send professional enquiry */}

                    <button
                      type="submit"
                      disabled={sending}
                      className="
                        flex w-full
                        items-center justify-center
                        gap-2 rounded-full
                        bg-forest
                        px-5 py-3
                        text-sm font-semibold
                        text-white
                        transition-colors
                        hover:bg-olive
                        disabled:opacity-50
                      "
                    >
                      <Mail size={17} />

                      {sending
                        ? "Sending..."
                        : "Send message"}
                    </button>

                  </fieldset>
                </form>

                {/* Error status */}

                {status && (
                  <p
                    role="status"
                    className="
                      mt-4 rounded-xl
                      bg-peach/50 p-4 text-sm
                    "
                  >
                    {status}
                  </p>
                )}

              </>
            )}

          </div>
        )}

      </div>
    </dialog>
  );
}