import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Research from "@/components/Research";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// ========================================
// OFFICIAL WEBSITE IDENTITY
// ========================================

const SITE_URL =
  "https://connect-with-manali.vercel.app/";

const SITE_NAME = "connectWithManali()";

const PROFILE_IMAGE =
  `${SITE_URL}images/manali-profile.jpg`;

// ========================================
// PROFESSIONAL PROFILE STRUCTURED DATA
// ========================================

const profileSchema = {
  "@context": "https://schema.org",

  "@type": "ProfilePage",

  "@id": `${SITE_URL}#profile`,

  url: SITE_URL,

  name:
    "Manali Gandhi (Manali Modi) | AI Engineer & Full Stack Developer",

  description:
    "Explore the official professional portfolio of Manali Gandhi, also known as Manali Modi, a Dubai-based AI Engineer and Full Stack Developer with an MSc in Artificial Intelligence from Heriot-Watt University.",

  // ========================================
  // PERSONAL BRAND IDENTITY
  // ========================================

  mainEntity: {
    "@type": "Person",

    "@id": `${SITE_URL}#person`,

    name: "Manali Gandhi",

    alternateName: "Manali Modi",

    url: SITE_URL,

    image: PROFILE_IMAGE,

    description:
      "Manali Gandhi, also known as Manali Modi, is an AI Engineer and Full Stack Developer based in Dubai, United Arab Emirates. She has five years of industry software development experience and holds an MSc in Artificial Intelligence from Heriot-Watt University.",

    jobTitle:
      "AI Engineer and Full Stack Developer",

    // ========================================
    // PROFESSIONAL LOCATION
    // ========================================

    address: {
      "@type": "PostalAddress",

      addressLocality: "Dubai",

      addressCountry: "AE",
    },

    // ========================================
    // ACADEMIC QUALIFICATIONS
    // ========================================

    alumniOf: [
      {
        "@type": "CollegeOrUniversity",

        name: "Heriot-Watt University",
      },

      {
        "@type": "CollegeOrUniversity",

        name: "Sarvajanik University",
      },

      {
        "@type": "CollegeOrUniversity",

        name: "Gujarat Technological University",
      },
    ],

    // ========================================
    // TECHNICAL EXPERTISE
    // ========================================

    knowsAbout: [
      "Artificial Intelligence",
      "Full Stack Development",
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Python",
      "JavaScript",
      "React.js",
      "Node.js",
      "REST API Development",
      "Database Management",
      "Large Language Models",
      "PyTorch",
      "Cloud Computing",
      "Blockchain Technology",
      "Speech Emotion Recognition",
      "Software Engineering",
    ],

    // ========================================
    // OFFICIAL PERSONAL PROFILE LINKS
    // ========================================

    sameAs: [
      "https://www.linkedin.com/in/manali-gandhi-44b465384/",

      "https://github.com/MLwithManali",

      "https://orcid.org/0009-0006-6602-1447",
    ],
  },

  // ========================================
  // OFFICIAL WEBSITE ASSOCIATION
  // ========================================

  isPartOf: {
    "@type": "WebSite",

    "@id": `${SITE_URL}#website`,

    name: SITE_NAME,

    url: SITE_URL,

    publisher: {
      "@id": `${SITE_URL}#person`,
    },
  },
};

// ========================================
// HOME PAGE
// ========================================

export default function Home() {
  return (
    <>
      {/* GOOGLE PERSONAL BRAND STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            profileSchema
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* WEBSITE NAVIGATION */}

      <Navbar />

      {/* ========================================
          RESPONSIVE MAIN PORTFOLIO WRAPPER
      ======================================== */}

      <main
        id="main-content"
        className="
          relative
          w-full
          max-w-full
          min-w-0
        "
      >
        <Hero />

        <About />

        <Skills />

        <Experience />

        <Projects />

        <Education />

        <Research />

        <Achievements />

        <Contact />
      </main>

      {/* WEBSITE FOOTER */}

      <Footer />
    </>
  );
}