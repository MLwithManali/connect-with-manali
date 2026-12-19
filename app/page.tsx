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
// WEBSITE URL
// ========================================

const SITE_URL =
  "https://connect-with-manali.vercel.app";

// ========================================
// GOOGLE PROFILE STRUCTURED DATA
// ========================================

const profileSchema = {
  "@context": "https://schema.org",

  "@type": "ProfilePage",

  "@id": `${SITE_URL}/#profile`,

  url: SITE_URL,

  name: "Manali Gandhi | Professional Portfolio",

  description:
    "Professional portfolio of Manali Gandhi, also known as Manali Modi, a Dubai-based AI Engineer and Full Stack Developer.",

  mainEntity: {
    "@type": "Person",

    "@id": `${SITE_URL}/#person`,

    name: "Manali Gandhi",

    alternateName: "Manali Modi",

    url: SITE_URL,

    description:
      "Manali Gandhi is an AI Engineer and Full Stack Developer based in Dubai, United Arab Emirates, with five years of industry software development experience and an MSc in Artificial Intelligence.",

    jobTitle:
      "AI Engineer and Full Stack Developer",

    address: {
      "@type": "PostalAddress",

      addressLocality: "Dubai",

      addressCountry: "AE",
    },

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

    sameAs: [
      "https://www.linkedin.com/in/manali-gandhi-44b465384/",

      "https://github.com/MLwithManali",
    ],
  },
};

// ========================================
// HOME PAGE
// ========================================

export default function Home() {
  return (
    <>

      {/* Google SEO structured data */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            profileSchema
          ).replace(/</g, "\\u003c"),
        }}
      />

      {/* Navigation */}

      <Navbar />

      {/* Portfolio sections */}

      <main>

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

      {/* Footer */}

      <Footer />

    </>
  );
}