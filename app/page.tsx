import Image from "next/image";
import { EnquiryForm, SiteNav } from "./site-controls";

const phones = [
  { label: "+91 89833 64836", number: "+918983364836" },
  { label: "+91 74984 03671", number: "+917498403671" },
];
const whatsappUrl = `https://wa.me/${phones[0].number.slice(1)}`;

const services = [
  {
    title: "Architecture & turnkey interiors",
    description:
      "Residential and commercial spaces, planned and executed from concept through completion.",
  },
  {
    title: "Modular carpentry & ceilings",
    description:
      "Functional modular work, custom carpentry, and false ceiling solutions.",
  },
  {
    title: "uPVC windows & glazing",
    description:
      "uPVC window systems, glass glazing, and railing installations.",
  },
  {
    title: "Commercial partitions",
    description: "Aluminium office partitions for evolving workspaces.",
  },
  {
    title: "Structural demolition",
    description:
      "Structural demolition contracting, subject to project assessment and applicable permissions.",
  },
];

const projects = [
  {
    title: "Living, beautifully",
    category: "Residential",
    image: "/images/residential.png",
    alt: "Illustration of a pastel living room with full-height windows",
    large: true,
  },
  {
    title: "Workspaces reimagined",
    category: "Commercial",
    image: "/images/commercial.png",
    alt: "Illustration of an office with glass partitions",
  },
  {
    title: "Frame the view",
    category: "Windows & glazing",
    image: "/images/windows.png",
    alt: "Illustration of a white uPVC window installation",
  },
];

const steps = [
  {
    title: "Let’s connect",
    description: "Share your space, needs, and goals.",
  },
  {
    title: "Plan & design",
    description: "Explore a solution suited to your project.",
  },
  {
    title: "Build & refine",
    description: "Move from plans to careful execution.",
  },
  {
    title: "Final handover",
    description: "Review the finished work together.",
  },
];

function Brand() {
  return (
    <a className="brand" href="#home">
      <span className="mark" aria-hidden="true">
        G<span>✦</span>
      </span>
      <span>
        GLASSA <b>DECOR</b>
        <small>ARCHITECTURE · INTERIORS · GLAZING</small>
      </span>
    </a>
  );
}

export default function HomePage() {
  return (
    <>
      <header className="header">
        <Brand />
        <SiteNav whatsappUrl={whatsappUrl} />
      </header>
      <main>
        <section className="hero" id="home">
          <Image
            src="/images/residential.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="hero-photo"
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow light">Pune · Design &amp; build studio</p>
            <h1>
              Spaces that feel
              <br />
              <em>beautifully yours.</em>
            </h1>
            <p>
              Architecture, interiors, windows and glazing, from first concept
              to final detail.
            </p>
            <div className="hero-actions">
              <a className="btn gold" href="#services">
                Explore our services ↗
              </a>
              <a className="btn outline" href="#contact">
                Start your project
              </a>
            </div>
          </div>
        </section>

        <section className="intro section">
          <h2>
            Design with purpose.
            <br />
            <em>Built with care.</em>
          </h2>
          <div>
            <p>
              We bring architecture, interior execution, and specialist glazing
              together for homes and workspaces.
            </p>
            <a className="text-link" href="#about">
              Discover our approach ↗
            </a>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-head">
            <h2>Services</h2>
          </div>
          <div className="service-grid">
            {services.map(({ title, description }) => (
              <article className="service-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
            <article className="service-card highlight">
              <h3>Have something in mind?</h3>
              <a href="#contact">Discuss a project ↗</a>
            </article>
          </div>
        </section>

        <section className="portfolio section" id="projects">
          <div className="section-head">
            <h2>
              Design <em>inspiration</em>
            </h2>
            <p>Illustrative design concepts for homes, offices, and glazing.</p>
          </div>
          <div className="project-grid">
            {projects.map(({ title, category, image, alt, large }) => (
              <article
                className={large ? "project large" : "project"}
                key={title}
              >
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes={
                    large
                      ? "(max-width: 600px) 88vw, 47vw"
                      : "(max-width: 600px) 88vw, 39vw"
                  }
                />
                <div>
                  <span>{category}</span>
                  <h3>{title}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-image">
            <Image
              src="/images/windows.png"
              alt="Architectural glazing design illustration"
              fill
              sizes="(max-width: 900px) 88vw, 39vw"
            />
          </div>
          <div className="about-copy">
            <p className="eyebrow">About the studio</p>
            <h2>
              Form meets <em>function.</em>
            </h2>
            <p>
              From our studio at KK Market in Balaji Nagar, we serve Pune and
              surrounding areas with architecture, interior design, uPVC
              windows, glazing, and specialist contracting.
            </p>
            <a className="btn dark" href="#contact">
              Work with us ↗
            </a>
          </div>
        </section>

        <section className="process section">
          <h2>
            From idea to <em>handover</em>
          </h2>
          <ol className="steps">
            {steps.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact section" id="contact">
          <div>
            <h2>
              Tell us about <em>your project.</em>
            </h2>
            <p>Reach the Glassa Decor team directly on WhatsApp or by phone.</p>
            <address className="contact-info">
              <p>KK Market, Balaji Nagar, Pune</p>
              <ul>
                {phones.map(({ label, number }) => (
                  <li key={number}>
                    <a href={`tel:${number}`}>{label}</a>
                  </li>
                ))}
              </ul>
            </address>
          </div>
          <EnquiryForm whatsappUrl={whatsappUrl} />
        </section>
      </main>
      <footer>
        <Brand />
        <p>© {new Date().getFullYear()} Glassa Decor. Pune, Maharashtra.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
      <a
        className="whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Glassa Decor on WhatsApp"
      >
        WhatsApp ↗
      </a>
    </>
  );
}
