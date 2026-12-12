// src/app/ceo/page.jsx
import Image from "next/image";
import Link from "next/link";
import "../../app/ceo/ceo.css";
import SeoSchema from "../components/SeoSchema";
import { ceoSchema, breadcrumbSchema } from "../lib/schema";

const NAME = "Roshaan Ahmad";
const ROLE = "Founder & CEO, UniSoft Pvt Ltd";

const STATS = [
  { value: "100+", label: "Projects delivered", icon: "ri-rocket-line" },
  { value: "30+", label: "Clients served", icon: "ri-user-heart-line" },
  { value: "3+", label: "Countries reached", icon: "ri-global-line" },
  { value: "3+", label: "Years of experience", icon: "ri-time-line" },
];

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/roshaan-ahmad-35056b41b/",
    icon: "ri-linkedin-fill",
    className: "ceoSocial--linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/Roshaan-ahmad",
    icon: "ri-github-fill",
    className: "ceoSocial--github",
  },
];

const PILLARS = [
  {
    number: "01",
    title: "Mission",
    icon: "ri-focus-3-line",
    description:
      "Help businesses solve meaningful problems through thoughtful software, practical automation and digital experiences that create lasting value.",
  },
  {
    number: "02",
    title: "Vision",
    icon: "ri-eye-2-line",
    description:
      "Build a future where useful technology is accessible to ambitious businesses, helping teams work smarter and serve their customers better.",
  },
  {
    number: "03",
    title: "Values",
    icon: "ri-shield-star-line",
    description:
      "Lead with integrity, stay curious, communicate clearly and measure success by the real value delivered to the people we work with.",
  },
];

const JOURNEY = [
  {
    year: "The beginning",
    title: "A curiosity for technology",
    description:
      "A passion for problem-solving and building useful digital experiences became the foundation for a career in technology.",
    icon: "ri-code-s-slash-line",
  },
  {
    year: "Professional growth",
    title: "From development to digital solutions",
    description:
      "Expanding beyond code into user experience, search visibility, business processes and the needs behind each project.",
    icon: "ri-line-chart-line",
  },
  {
    year: "Building UniSoft",
    title: "Turning ideas into a team mission",
    description:
      "Establishing UniSoft to bring software development and digital growth capabilities together under one technology partner.",
    icon: "ri-building-4-line",
  },
  {
    year: "The next chapter",
    title: "Exploring intelligent automation",
    description:
      "Continuing to explore AI, connected workflows and practical automation that help businesses reduce repetitive work.",
    icon: "ri-sparkling-2-line",
  },
];

const CAPABILITIES = [
  {
    category: "Engineering",
    icon: "ri-code-box-line",
    items: ["Full-stack web development", "React & Next.js", "Node.js & APIs", "Database design"],
  },
  {
    category: "Intelligent systems",
    icon: "ri-robot-2-line",
    items: ["AI agents & chatbots", "Workflow automation", "WhatsApp integrations", "Business process automation"],
  },
  {
    category: "Digital growth",
    icon: "ri-line-chart-line",
    items: ["Technical SEO", "Google & Meta Ads", "Analytics & optimization", "Digital strategy"],
  },
  {
    category: "Product experience",
    icon: "ri-layout-masonry-line",
    items: ["UI/UX design", "Responsive interfaces", "Product prototyping", "Conversion-focused design"],
  },
];

const PROJECTS = [
  {
    number: "01",
    type: "Web platform",
    title: "UniSoft Digital Platform",
    description:
      "A digital home for UniSoft, presenting its services, capabilities and ways for businesses to start a conversation.",
    stack: ["Next.js", "React", "SEO"],
    href: "https://unisoftpvt.com",
    linkLabel: "Visit UniSoft",
    visual: "projectVisual--blue",
    icon: "ri-window-line",
  },
  {
    number: "02",
    type: "Business intelligence",
    title: "MASAR Destination Dashboard",
    description:
      "A dashboard experience focused on operational visibility, live information and clear presentation of business data.",
    stack: ["HTML", "CSS", "JavaScript", "API integration"],
    href: null,
    linkLabel: null,
    visual: "projectVisual--violet",
    icon: "ri-dashboard-3-line",
  },
  {
    number: "03",
    type: "Education technology",
    title: "School Management Solutions",
    description:
      "Digital workflows for school operations, including student records, attendance processes and connected information.",
    stack: [".NET", "SQL Server", "Next.js"],
    href: null,
    linkLabel: null,
    visual: "projectVisual--cyan",
    icon: "ri-graduation-cap-line",
  },
];

const SECTION_LINKS = [
  ["About", "#about"],
  ["Journey", "#journey"],
  ["Expertise", "#expertise"],
  ["Projects", "#projects"],
];

const title = `${NAME} | Founder & CEO of UniSoft`;
const description =
  "Meet Roshaan Ahmad, Founder and CEO of UniSoft. Explore his approach to software development, AI automation, digital growth and building useful technology.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "https://unisoftpvt.com/ceo" },
  openGraph: {
    type: "profile",
    firstName: "Roshaan",
    lastName: "Ahmad",
    siteName: "UniSoft",
    title,
    description,
    url: "https://unisoftpvt.com/ceo",
    images: [
      {
        url: "https://unisoftpvt.com/assets/UniSoft_CEO_Roshaan.png",
        width: 420,
        height: 500,
        alt: `${NAME}, ${ROLE}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://unisoftpvt.com/assets/UniSoft_CEO_Roshaan.png"],
  },
};

function SectionHeading({ eyebrow, title, description, index }) {
  return (
    <div className="ceoSectionHeading">
      <div className="ceoEyebrow">
        <span className="ceoEyebrowDot" />
        {eyebrow}
        {index && <span className="ceoEyebrowIndex">{index}</span>}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ArrowIcon() {
  return <i className="ri-arrow-up-right-line" aria-hidden="true" />;
}

function ProjectCard({ project }) {
  return (
    <article className="ceoProjectCard">
      <div className={`ceoProjectVisual ${project.visual}`}>
        <div className="ceoProjectVisualTop">
          <span>{project.type}</span>
          <span>{project.number}</span>
        </div>
        <div className="ceoProjectMockup" aria-hidden="true">
          <div className="ceoMockupBar">
            <span />
            <span />
            <span />
          </div>
          <div className="ceoMockupBody">
            <div className="ceoMockupSidebar">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="ceoMockupContent">
              <span className="ceoMockupHeading" />
              <span className="ceoMockupLine" />
              <span className="ceoMockupLine ceoMockupLine--short" />
              <div className="ceoMockupTiles">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
        <div className="ceoProjectIcon">
          <i className={project.icon} aria-hidden="true" />
        </div>
      </div>

      <div className="ceoProjectInfo">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="ceoTagList">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        {project.href ? (
          <a
            className="ceoProjectLink"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.linkLabel}
            <ArrowIcon />
          </a>
        ) : (
          <span className="ceoProjectPrivate">Selected project experience</span>
        )}
      </div>
    </article>
  );
}

export default function CEOPage() {
  return (
    <>
      <SeoSchema schema={ceoSchema} />
      <SeoSchema
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: NAME, path: "/ceo" },
        ])}
      />

      <main className="ceoPage">
        <a className="ceoSkipLink" href="#main-content">
          Skip to content
        </a>

        <div className="ceoAtmosphere" aria-hidden="true">
          <span className="ceoOrb ceoOrb--one" />
          <span className="ceoOrb ceoOrb--two" />
          <span className="ceoGridPattern" />
        </div>

        <div className="ceoContainer" id="main-content">
          <section className="ceoHero" aria-labelledby="ceo-title">
            <div className="ceoHeroCopy ceoReveal ceoReveal--left">
              <div className="ceoAvailability">
                <span className="ceoAvailabilityPulse" />
                Founder-led. Technology-focused.
              </div>

              <p className="ceoHeroKicker">THE PERSON BEHIND UNISOFT</p>
              <h1 id="ceo-title">
                Building what&apos;s
                <span> next in digital.</span>
                <em>{NAME}</em>
              </h1>

              <p className="ceoHeroRole">{ROLE}</p>
              <p className="ceoHeroDescription">
                I bring technology and business thinking together to create
                digital products, intelligent workflows and experiences that
                help businesses move forward.
              </p>

              <div className="ceoHeroActions">
                <Link href="/contact" className="ceoButton ceoButton--primary">
                  Start a conversation <ArrowIcon />
                </Link>
                <a href="#about" className="ceoButton ceoButton--secondary">
                  Discover my story <i className="ri-arrow-down-line" aria-hidden="true" />
                </a>
              </div>

              <div className="ceoSocialRow" aria-label="Social profiles">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className={`ceoSocial ${social.className}`}
                    aria-label={`Visit ${NAME} on ${social.label}`}
                  >
                    <i className={social.icon} aria-hidden="true" />
                    <span>{social.label}</span>
                    <ArrowIcon />
                  </a>
                ))}
                <Link href="/portfolio" className="ceoSocial ceoSocial--portfolio">
                  <i className="ri-global-line" aria-hidden="true" />
                  <span>Portfolio</span>
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div className="ceoHeroVisual ceoReveal ceoReveal--right">
              <div className="ceoPortraitHalo ceoPortraitHalo--outer" />
              <div className="ceoPortraitHalo ceoPortraitHalo--inner" />
              <div className="ceoPortraitFrame">
                <Image
                  src="/assets/UniSoft_CEO_Roshaan.png"
                  alt={`${NAME}, Founder and CEO of UniSoft`}
                  width={420}
                  height={500}
                  priority
                  className="ceoPhoto"
                  sizes="(max-width: 760px) 78vw, (max-width: 1100px) 42vw, 440px"
                />
              </div>
              <div className="ceoFloatingCard ceoFloatingCard--top">
                <span className="ceoFloatingIcon"><i className="ri-lightbulb-flash-line" /></span>
                <span><strong>Think.</strong><small>Build with purpose.</small></span>
              </div>
              <div className="ceoFloatingCard ceoFloatingCard--bottom">
                <span className="ceoFloatingIcon ceoFloatingIcon--green"><i className="ri-code-s-slash-line" /></span>
                <span><strong>Make it real.</strong><small>Technology that works.</small></span>
              </div>
              <div className="ceoPortraitCaption">
                <span className="ceoCaptionLine" />
                <span>Leadership · Engineering · Innovation</span>
              </div>
            </div>
          </section>

          <nav className="ceoQuickNav ceoQuickNav--underHero" aria-label="CEO page navigation">
            <Link href="/" className="ceoBrand">
              <span className="ceoBrandMark">
                <i className="ri-flashlight-line" aria-hidden="true" />
              </span>
              <span>UniSoft<span className="ceoBrandDot">.</span></span>
            </Link>
            <div className="ceoQuickNavLinks">
              {SECTION_LINKS.map(([label, href]) => (
                <a href={href} key={href}>{label}</a>
              ))}
            </div>
            <Link href="/contact" className="ceoNavCta">
              Let&apos;s talk <ArrowIcon />
            </Link>
          </nav>

          <section className="ceoGallerySection ceoSection" id="gallery">
            <SectionHeading
              eyebrow="Inside the journey"
              title={<>A closer look at the person<br /><span>behind the work.</span></>}
              description="A personal gallery featuring the founder and the work behind UniSoft. More moments can be added as new photos become available."
              index="05"
            />
            <div className="ceoGalleryGrid">
              <figure className="ceoGalleryFeature">
                <Image
                  src="/assets/UniSoft_CEO_Roshaan.png"
                  alt="Roshaan Ahmad, Founder and CEO of UniSoft"
                  fill
                  sizes="(max-width: 760px) 100vw, 58vw"
                  className="ceoGalleryImage"
                />
                <figcaption>
                  <span>01 / Founder portrait</span>
                  <strong>Roshaan Ahmad</strong>
                </figcaption>
              </figure>
              <div className="ceoGallerySide">
                <div className="ceoGalleryNote ceoGalleryNote--blue">
                  <span className="ceoGalleryNoteIcon"><i className="ri-lightbulb-flash-line" /></span>
                  <span className="ceoGalleryNoteLabel">Ideas into impact</span>
                  <strong>Think clearly.<br />Build purposefully.</strong>
                  <small>Leadership · Engineering · Innovation</small>
                </div>
                <div className="ceoGalleryNote ceoGalleryNote--violet">
                  <span className="ceoGalleryNoteIcon"><i className="ri-building-2-line" /></span>
                  <span className="ceoGalleryNoteLabel">The UniSoft mindset</span>
                  <strong>Technology that<br />moves business forward.</strong>
                  <small>People · Products · Progress</small>
                </div>
              </div>
            </div>
          </section>

          <section className="ceoStats ceoReveal" aria-label="UniSoft highlights">
            {STATS.map((stat, index) => (
              <div className="ceoStat" key={stat.label}>
                <span className="ceoStatIcon"><i className={stat.icon} aria-hidden="true" /></span>
                <span className="ceoStatValue">{stat.value}</span>
                <span className="ceoStatLabel">{stat.label}</span>
                <span className="ceoStatIndex">0{index + 1}</span>
              </div>
            ))}
          </section>

          <section className="ceoSection ceoAboutSection" id="about">
            <div className="ceoAboutIntro ceoReveal ceoReveal--left">
              <SectionHeading
                eyebrow="A little about me"
                title={<>Technology is the tool.<br /><span>Impact is the goal.</span></>}
                description="Good technology should make complicated things feel simple. That belief shapes how I approach every product, partnership and problem."
                index="01"
              />
              <div className="ceoAboutText">
                <p>
                  I&apos;m {NAME}, Founder and CEO of UniSoft. My work sits at
                  the intersection of software engineering, digital growth and
                  business problem-solving.
                </p>
                <p>
                  I enjoy understanding how a business works, identifying
                  where technology can make a difference, and turning that
                  understanding into practical digital solutions. From web
                  platforms to AI-powered workflows, the focus stays on
                  usefulness, clarity and long-term value.
                </p>
                <p>
                  Through UniSoft, I&apos;m building a team and a technology
                  partner that helps businesses take their next step with
                  confidence.
                </p>
                <Link href="/about" className="ceoTextLink">
                  More about UniSoft <ArrowIcon />
                </Link>
              </div>
            </div>

            <div className="ceoPillars ceoReveal ceoReveal--right">
              {PILLARS.map((pillar) => (
                <article className="ceoPillar" key={pillar.title}>
                  <div className="ceoPillarTop">
                    <span className="ceoPillarIcon"><i className={pillar.icon} aria-hidden="true" /></span>
                    <span className="ceoPillarNumber">{pillar.number}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <span className="ceoPillarAccent" />
                </article>
              ))}
            </div>
          </section>

          <section className="ceoSection" id="journey">
            <SectionHeading
              eyebrow="The journey"
              title={<>Every meaningful thing<br /><span>starts with a first step.</span></>}
              description="A continuing journey of learning, building and finding better ways to solve real-world problems."
              index="02"
            />
            <div className="ceoTimeline ceoReveal">
              {JOURNEY.map((item, index) => (
                <article className="ceoTimelineItem" key={item.title}>
                  <div className="ceoTimelineRail">
                    <span className="ceoTimelineDot"><i className={item.icon} aria-hidden="true" /></span>
                    {index !== JOURNEY.length - 1 && <span className="ceoTimelineLine" />}
                  </div>
                  <div className="ceoTimelineCard">
                    <span className="ceoTimelineYear">{item.year}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="ceoTimelineCount">0{index + 1}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="ceoSection" id="expertise">
            <SectionHeading
              eyebrow="What I work on"
              title={<>Ideas need the right<br /><span>tools to become reality.</span></>}
              description="A connected set of capabilities for building digital products, improving operations and supporting sustainable growth."
              index="03"
            />
            <div className="ceoCapabilityGrid ceoReveal">
              {CAPABILITIES.map((capability, index) => (
                <article className="ceoCapabilityCard" key={capability.category}>
                  <div className="ceoCapabilityHeader">
                    <span className="ceoCapabilityIcon"><i className={capability.icon} aria-hidden="true" /></span>
                    <span className="ceoCapabilityNumber">0{index + 1}</span>
                  </div>
                  <h3>{capability.category}</h3>
                  <ul>
                    {capability.items.map((item) => (
                      <li key={item}><i className="ri-check-line" aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="ceoSection ceoProjectsSection" id="projects">
            <div className="ceoProjectsHeading">
              <SectionHeading
                eyebrow="Selected work"
                title={<>Turning ideas into<br /><span>working experiences.</span></>}
                description="A few examples of the platforms and solutions that reflect the kind of problems I enjoy working on."
                index="04"
              />
              <Link href="/portfolio" className="ceoButton ceoButton--secondary ceoAllProjects">
                Explore portfolio <ArrowIcon />
              </Link>
            </div>
            <div className="ceoProjectsGrid ceoReveal">
              {PROJECTS.map((project) => (
                <ProjectCard project={project} key={project.number} />
              ))}
            </div>
          </section>

          <section className="ceoClosing ceoReveal">
            <div className="ceoClosingGlow" aria-hidden="true" />
            <div className="ceoClosingContent">
              <span className="ceoClosingEyebrow"><i className="ri-sparkling-2-line" /> HAVE AN IDEA IN MIND?</span>
              <h2>Let&apos;s build something<br /><span>that moves you forward.</span></h2>
              <p>
                Whether you&apos;re starting from an idea or improving an
                existing operation, let&apos;s explore what technology can do.
              </p>
              <div className="ceoHeroActions">
                <Link href="/contact" className="ceoButton ceoButton--light">
                  Talk to UniSoft <ArrowIcon />
                </Link>
                <Link href="/services" className="ceoButton ceoButton--glass">
                  Explore our services <i className="ri-arrow-right-line" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="ceoClosingMark" aria-hidden="true">U<span>.</span></div>
          </section>

          <footer className="ceoPageFooter">
            <Link href="/" className="ceoBrand">
              <span className="ceoBrandMark"><i className="ri-flashlight-line" aria-hidden="true" /></span>
              <span>UniSoft<span className="ceoBrandDot">.</span></span>
            </Link>
            <p>Building useful technology for a changing world.</p>
            <div className="ceoFooterLinks">
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <span className="ceoFooterCopyright">© {new Date().getFullYear()} UniSoft Pvt Ltd. All rights reserved.</span>
          </footer>
        </div>
      </main>
    </>
  );
}
