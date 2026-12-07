
import { motion } from "framer-motion";
import {
  Mail,
  ArrowUpRight,
  Download,
  Code2,
  Database,
  Server,
  BriefcaseBusiness,
  GraduationCap,
  ExternalLink,
  MapPin
} from "lucide-react";

import { SiGithub } from "@icons-pack/react-simple-icons";

// const skills = {
//   "Backend Development": ["Node.js", "Express.js", "REST APIs", "JavaScript", "JWT"],
//   "Frontend Development": ["React.js", "Vue.js", "HTML5", "CSS3", "JavaScript"],
//   "Database": ["PostgreSQL", "MySQL", "SQL", "Query Optimization"],
//   "Tools & Concepts": ["Git", "GitHub", "Postman", "Jest", "Agile", "CI/CD"]
// };

const skills = {
  "Programming Languages": [
    "JavaScript (ES6+)",
    "Java",
    "SQL",
    "HTML5",
    "CSS3"
  ],

  "Backend Development": [
    "Node.js",
    "Express.js",
    "REST APIs",
    "JWT Authentication",
    "Middleware",
    "API Integration"
  ],

  "Frontend Development": [
    "React.js",
    "Vue.js",
    "Responsive Design"
  ],

  "Databases": [
    "PostgreSQL",
    "MySQL",
    "SQL Queries",
    "Database Design",
    "Query Optimization"
  ],

  "Tools & Testing": [
    "Git",
    "GitHub",
    "Postman",
    "Jest",
    "npm"
  ],

  "Core Concepts": [
    "Authentication & Authorization",
    "CRUD Operations",
    "Pagination & Filtering",
    "Asynchronous JavaScript",
    "Agile & Scrum",
    "CI/CD Fundamentals"
  ]
};

const projects = [
  {
    number: "01",
    name: "Wind Forecast Intelligence",
    description:
      "A decision-support application for UK wind energy forecasting, featuring forecast accuracy analysis, actual generation comparisons and performance metrics.",
    tech: ["React", "Python", "FastAPI", "Pandas"],
    github: "https://github.com/sakshiii-02/wind-forecast-intelligence",
    demo: "https://wind-forecast-intelligence-three.vercel.app/",
    label: "Live Project"
  },
  {
    number: "02",
    name: "Smart Logistics API",
    description:
      "A full-stack logistics application with shipment management, REST APIs, authentication, pagination, search and status filtering.",
    tech: ["Node.js", "Express.js", "React.js", "PostgreSQL", "Socket.IO", "JWT"],
    github: "https://github.com/sakshiii-02/smart-logistics-api",
    demo: "",
    label: "In Development"
  }
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <a className="logo" href="#home">SP<span>.</span></a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact" className="nav-contact">Let's Talk <ArrowUpRight size={15}/></a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero container" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="availability">
          <span className="status-dot"></span>
          Open to opportunities
        </div>

        <p className="hero-intro">HELLO, I'M SAKSHI PANDAV</p>
        <h1>
          Building full-stack
          <br />
          solutions for
          <br />
          <span>real-world problems.</span>
        </h1>

        <p className="hero-description">
          Full Stack Developer with 2 years of professional experience building
          production-grade applications and business-critical modules using
          Node.js, Express.js, JavaScript, Vue.js and PostgreSQL.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="button button-primary">
            Explore My Work <ArrowUpRight size={17}/>
          </a>
          <a
            href="/Pandav_Sakshi_Resume.pdf"
            download
            className="button button-secondary"
          >
            Download Resume <Download size={16}/>
          </a>
        </div>

        <div className="social-links">
          <a href="https://github.com/sakshiii-02" target="_blank" rel="noreferrer">
            <SiGithub size={19} />
          </a>

          <a href="https://www.linkedin.com/in/sakshi-2a193930b" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>

          <a href="mailto:sakshipandav0203@gmail.com">
            <Mail size={19} />
          </a>

          <span className="social-divider"></span>
          <span className="location">
            <MapPin size={14} /> India
          </span>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="hero-monogram">SP<span>.</span></div>
        <div className="floating-card card-top">
          <Code2 size={18}/> Clean Code
        </div>
        <div className="floating-card card-bottom">
          <Database size={18}/> Backend & APIs
        </div>
        <div className="visual-caption">DEVELOPER / ENGINEER</div>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section className="section container" id="about">
      <SectionHeading eyebrow="01 / ABOUT ME" title="A little about me"
        description="Turning ideas into reliable digital solutions." />

      <div className="about-grid">
        <div className="about-main">
          <h3>I'm a developer who enjoys solving real-world problems through technology.</h3>
          <p>
            Currently working as a Software Developer at FirstCry.com,
            where I build and enhance business-critical modules for logistics
            operations, including QWIK Deliveries, Rider Incentives and Finance.
            My work involves developing backend APIs, building frontend
            interfaces, integrating third-party services and optimizing
            database operations.
          </p>

          <p>
            I enjoy solving real-world engineering challenges, improving
            application performance and building reliable solutions that
            support large-scale business operations.
          </p>
        </div>
        <div className="about-stats">
          <div className="stat-card">
            <BriefcaseBusiness />
            <strong>2 Years</strong>
            <span>Professional experience</span>
          </div>
          <div className="stat-card">
            <Code2 />
            <strong>Full Stack</strong>
            <span>Development experience</span>
          </div>
          <div className="stat-card">
            <Database />
            <strong>REST APIs</strong>
            <span>Backend & database work</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const icons = [
    Code2,
    Server,
    Code2,
    Database,
    BriefcaseBusiness,
    GraduationCap
  ];
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <SectionHeading eyebrow="02 / MY TOOLKIT" title="Skills & technologies"
          description="Technologies I use to build and deliver applications." />

        <div className="skills-grid">
          {Object.entries(skills).map(([category, items], index) => {
            const Icon = icons[index];
            return (
              <div className="skill-card" key={category}>
                <Icon className="skill-icon" size={25}/>
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map(item => <span key={item}>{item}</span>)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section container" id="experience">
      <SectionHeading eyebrow="03 / EXPERIENCE" title="Where I've worked"
        description="My professional journey so far." />

      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-marker"></div>
          <div className="experience-card">
            <div className="experience-top">
              <div>
                <span className="experience-date">DEC 2024 — PRESENT</span>
                <h3>Software Developer</h3>
                <h4>BrainBees Solutions Pvt. Ltd. · FirstCry.com</h4>
              </div>
              <span className="work-type">Full-time</span>
            </div>
            <div className="experience-highlights">
  <div className="highlight-card">
    <span className="highlight-number">01</span>
    <h4>QWIK Deliveries</h4>
    <p>
      Built frontend features and backend APIs for order assignment,
      delivery tracking and operational workflows supporting
      3-hour deliveries.
    </p>
    <span className="highlight-impact">3-hour delivery workflow</span>
  </div>

  <div className="highlight-card">
    <span className="highlight-number">02</span>
    <h4>Rider Incentives</h4>
    <p>
      Developed frontend and backend functionality for incentive
      calculations and payout workflows.
    </p>
    <span className="highlight-impact">~6,000 riders supported</span>
  </div>

  <div className="highlight-card">
    <span className="highlight-number">03</span>
    <h4>Finance Module</h4>
    <p>
      Developed hub-level finance-closure reporting interfaces
      and backend functionality for internal operations teams.
    </p>
    <span className="highlight-impact">Finance reporting</span>
  </div>
            </div>

            <h4 className="contributions-heading">Other Engineering Contributions</h4>

            <ul className="experience-details">
              <li>
                <strong>Reverse Pickup & Order Assignment:</strong>{" "}
                Implemented backend workflows for rider-based reverse pickups,
                shipment status validation and incentive-related updates.
              </li>
              <li>
                <strong>Route Optimization:</strong>{" "}
                Integrated a third-party routing API to support optimized
                delivery routes and rider route planning.
              </li>
              <li>
                <strong>Database & Production Optimization:</strong>{" "}
                Optimized PostgreSQL queries and investigated production
                issues using application logs, API responses and database records.
              </li>
            </ul>

            <div className="skill-tags">
              {["Node.js", "Express.js", "Vue.js", "PostgreSQL", "REST APIs"].map(x => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects I've built"
          description="A selection of projects demonstrating my technical skills." />

        <div className="projects-grid">
          {projects.map(project => (
            <motion.article
              className="project-card"
              key={project.number}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-label">{project.label}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="skill-tags">
                {project.tech.map(x => <span key={x}>{x}</span>)}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <SiGithub size={17} /> GitHub <ArrowUpRight size={15}/>
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Live Demo <ExternalLink size={15}/>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section container" id="education">
      <SectionHeading eyebrow="05 / EDUCATION" title="Academic background"
        description="The foundation behind my technical journey." />
      <div className="education-grid">
        <div className="education-card">
          <GraduationCap />
          <span>MAR 2024 — AUG 2024</span>
          <h3>PG Diploma in Advanced Computing</h3>
          <p>C-DAC ACTS, Pune</p>
          <strong>73.13% · A Grade</strong>
        </div>
        <div className="education-card">
          <GraduationCap />
          <span>2019 — 2023</span>
          <h3>Bachelor of Engineering</h3>
          <p>Sipna College of Engineering & Technology, Amravati</p>
          <strong>7.64 CGPA</strong>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-content">
        <SectionHeading eyebrow="06 / GET IN TOUCH" title="Let's build something great."
          description="I'm interested in Full Stack Developer and Software Developer opportunities. Let's connect!" />
        <a href="mailto:sakshipandav0203@gmail.com" className="button button-primary">
          Say Hello <Mail size={17}/>
        </a>
        <div className="contact-socials">
          <a href="https://github.com/sakshiii-02" target="_blank" rel="noreferrer">
            <SiGithub /> GitHub
          </a>

          <a href="https://www.linkedin.com/in/sakshi-2a193930b" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>

          <a href="mailto:sakshipandav0203@gmail.com">
            <Mail /> Email
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer container">
      <a className="logo" href="#home">SP<span>.</span></a>
      <p>Designed & built by Sakshi Pandav © {new Date().getFullYear()}</p>
      <a href="#home" className="back-top">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
