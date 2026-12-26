import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Palaka Bhargava - Java Backend Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Palaka Bhargava Venkata Ramudu - Java Backend Developer building scalable backend systems with Java, Python and modern web tech.",
      },
      { property: "og:title", content: "Palaka Bhargava - Java Backend Developer" },
      {
        property: "og:description",
        content: "Building Scalable Backend Systems with Java.",
      },
    ],
  }),
  component: Portfolio,
});

const SECTIONS = ["home", "about", "skills", "projects", "blog", "education", "certs", "contact"];

const SKILLS = {
  Programming: [
    { name: "Java" },
    { name: "Python" },
    { name: "JavaScript" },
    { name: "SQL" },
  ],
  Backend: [
    { name: "Spring Boot" },
    { name: "Spring Framework" },
    { name: "Spring Data JPA" },
    { name: "Hibernate" },
    { name: "REST APIs" },
    { name: "Node.js" },
    { name: "Express.js" },
  ],
  Databases: [
    { name: "PostgreSQL" },
    { name: "MySQL" },
    { name: "MongoDB" },
    { name: "Firebase" },
    { name: "Supabase" },
  ],
  Frontend: [
    { name: "HTML" },
    { name: "CSS" },
    { name: "React (Foundational)" },
    { name: "Tailwind CSS" },
  ],
  Tools: [
    { name: "Git" },
    { name: "GitHub" },
    { name: "IntelliJ IDEA" },
    { name: "Eclipse" },
    { name: "VS Code" },
    { name: "Postman" },
    { name: "Maven" },
    { name: "pgAdmin" },
    { name: "MySQL Workbench" },
    { name: "Swagger / OpenAPI" },
  ],
  "Additional Exposure": [
    { name: "Spring Security" },
    { name: "Kafka" },
    { name: "WebSocket" },
    { name: "JWT" },
    { name: "AWS Fundamentals" },
    { name: "Docker Fundamentals" },
  ],
};

const BLOG_POSTS = [
  {
    title: "Building Java Backend Applications with Spring Boot",
    desc: "Learning backend architecture through Java and Spring Boot project development.",
    body: "My project experience with Java and Spring Boot has introduced me to building backend applications using controllers, services, repositories, and REST endpoints. Through projects such as Watcher AI, ShopSphere, and Employee Management Backend, I have explored CRUD operations, application structure, dependency injection, and backend development practices. I am continuing to strengthen my understanding through hands-on implementation.",
    tag: "Java Backend",
  },
  {
    title: "Understanding REST APIs and Backend Integration",
    desc: "Exploring REST endpoints, HTTP communication, and integration between application components.",
    body: "Working on backend projects has given me practical exposure to REST API development and application integration. I have worked with endpoint development, request and response handling, and connecting backend services with application components. My Real-Time Notification System project also introduced me to Kafka and WebSocket-based communication. I am continuing to improve my understanding of API design and reliable backend integration.",
    tag: "REST APIs",
  },
  {
    title: "Working with JPA, Hibernate and Relational Databases",
    desc: "Exploring database persistence and entity management in Java backend applications.",
    body: "My Java backend projects have provided exposure to Spring Data JPA, Hibernate, and relational databases such as PostgreSQL and MySQL. I have worked with entity mapping, repository-based data access, and CRUD operations. These experiences are helping me understand how Java applications interact with databases and how persistence fits into backend application architecture.",
    tag: "Databases",
  },
];
const CERTS = [
  { name: "AWS Academy Cloud Foundations (45 Hours)", issuer: "AWS Academy", file: "/certs/aws.pdf" },
  { name: "Java Programming Fundamentals", issuer: "Infosys Springboard", file: "/certs/java.pdf" },
  { name: "Python", issuer: "Infosys Springboard", file: "/certs/python.pdf" },
  { name: "HTML, CSS & JavaScript", issuer: "Infosys Springboard", file: "/certs/html-css-js.pdf" },
  { name: "Artificial Intelligence", issuer: "Saylor Academy", file: "/certs/ai.pdf" },
  { name: "QT-101: Quantum Foundation and Applied Technologies", issuer: "QISE / WISER", file: "/certs/quantum.jpeg", verifyUrl: "https://www.qise.in/verify?no=QISE-EX-6NA5SL" },
  { name: "Industrial Training - Full Stack GUI and Web Development with Python", issuer: "AIM Technologies", file: "/certs/aim-technologies-1.jpeg", secondFile: "/certs/aim-technologies-2.jpeg" },
];

const EDUCATION = [
  {
    title: "B.Tech - Computer Science",
    school: "Adikavi Nannaya University (AKNU)",
    place: "Rajamahendravaram",
    period: "2024 - 2027 (Expected)",
    detail: "Average SGPA across four completed semesters: 8.33/10",
  },
  {
    title: "Diploma - Computer Science",
    school: "Kakinada Institute of Engineering Technology (KIET)",
    place: "Korangi, Kakinada",
    period: "2021 - 2024",
    detail: "Percentage: 85.45%",
  },
  {
    title: "SSC",
    school: "DAV Public School, Mothugudem",
    place: "",
    period: "2010 - 2021",
    detail: "CGPA: 9.7/10",
  },
];

const TYPING_PHRASES = [
  "Java Backend Developer",
  "Spring Boot Developer",
  "REST API Developer",
];

function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const [openPost, setOpenPost] = useState<number | null>(null);
  const typingRef = useRef<HTMLSpanElement>(null);

  // Typing animation
  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeout: number;
    const tick = () => {
      const el = typingRef.current;
      if (!el) return;
      const phrase = TYPING_PHRASES[phraseIdx];
      if (!deleting) {
        charIdx++;
        el.textContent = phrase.slice(0, charIdx);
        if (charIdx === phrase.length) {
          deleting = true;
          timeout = window.setTimeout(tick, 1600);
          return;
        }
      } else {
        charIdx--;
        el.textContent = phrase.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % TYPING_PHRASES.length;
        }
      }
      timeout = window.setTimeout(tick, deleting ? 50 : 90);
    };
    timeout = window.setTimeout(tick, 400);
    return () => window.clearTimeout(timeout);
  }, []);

  // Scroll reveal + active section + back-to-top
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            // animate skill bars when skills section reveals
            if (e.target.id === "skills") {
              document.querySelectorAll<HTMLElement>(".skill-fill").forEach((el) => {
                const w = el.dataset.width || "0";
                el.style.width = w + "%";
              });
            }
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((r) => io.observe(r));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);

    return () => {
      io.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);


  return (
    <div className="relative min-h-screen">
      {/* Floating particles */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${(i * 7.3) % 100}%`,
              bottom: `-10px`,
              animationDuration: `${10 + (i % 6) * 3}s`,
              animationDelay: `${i * 1.2}s`,
              background: i % 2 ? "#007396" : "#F89820",
            }}
          />
        ))}
      </div>

      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40">
        <nav className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full glass px-6 py-3">
          <a href="#home" className="flex items-center gap-2 font-display font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground font-mono text-sm">
              PB
            </span>
            <span className="text-grad">PB</span>
          </a>
          <div className="hidden gap-1 md:flex">
            {[
              ["home", "Home"],
              ["about", "About"],
              ["skills", "Skills"],
              ["projects", "Projects"],
              ["blog", "Learning Notes"],
              ["education", "Education"],
              ["certs", "Certs"],
              ["contact", "Contact"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link ${activeSection === id ? "active" : ""}`}
              >
                {label}
              </a>
            ))}
          </div>
          <a href="#contact" className="btn-primary !py-2 !px-4 text-sm hidden sm:inline-flex">
            Hire me
          </a>
        </nav>
      </header>

      <main className="relative z-10">
        {/* HERO */}
        <section
          id="home"
          className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col items-center justify-center px-6 pt-32 pb-16 md:flex-row md:gap-12"
        >
          {/* Code snippet background */}
          <pre className="code-bg absolute left-4 top-28 hidden w-1/2 lg:block">
{`@RestController
public class ApiController {
  @GetMapping("/health")
  public ResponseEntity<Map<String,Object>> health() {
    return ResponseEntity.ok(Map.of(
      "status", "UP",
      "service", "portfolio-api",
      "version", "1.0.0"
    ));
  }
}`}
          </pre>
          <pre className="code-bg absolute right-4 bottom-10 hidden w-1/3 text-right lg:block">
{`{
  "name": "Palaka Bhargava",
  "role": "Java Backend Dev",
  "stack": ["Java","Python"],
  "open_to_work": true
}`}
          </pre>

          <div className="flex-1">
            <p className="eyebrow reveal">// hello, world</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl reveal">
              <span className="text-grad">Palaka Bhargava</span>
              <br />
              <span className="text-foreground">Venkata Ramudu</span>
            </h1>
            <p className="mt-6 font-mono text-lg md:text-xl reveal">
              <span className="text-[color:var(--muted-foreground)]">&gt; </span>
              <span ref={typingRef} className="cursor-blink text-foreground" />
            </p>
            <p className="mt-6 max-w-xl text-[color:var(--muted-foreground)] leading-relaxed reveal">
              Computer Science undergraduate focused on Java backend development, with hands-on project experience building backend applications and REST APIs using Java, Spring Boot, Hibernate/JPA and relational databases. Currently seeking a Java Backend Developer internship to strengthen my engineering skills and contribute to real-world software projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 reveal">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a href="/resume.pdf" download className="btn-ghost">
                Download Resume
              </a>
              <a href="#contact" className="btn-ghost">Contact Me</a>
            </div>
            <div className="mt-6 flex gap-4 text-sm text-[color:var(--muted-foreground)] reveal">
              <span>Languages: English and Telugu</span>
              <span>Based in India</span>
            </div>
          </div>

          <div className="mt-16 flex flex-1 justify-center md:mt-0 reveal">
            <div className="avatar-orb glow-pulse float">
              <div className="text-center">
                <div className="font-mono text-xs text-[color:var(--muted-foreground)]">
                  ~/dev
                </div>
                <div className="text-grad font-display text-7xl font-bold">PB</div>
                <div className="mt-1 font-mono text-[10px] tracking-widest text-primary">
                  JAVA | BACKEND
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <Section id="about" eyebrow="01 / about" title="Focused on Java backend development">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="glass tilt-card md:col-span-2 rounded-2xl p-8">
              <p className="text-lg leading-relaxed text-foreground">
                I'm a Java Backend Developer focused on building backend applications
                and REST APIs using{" "}
                <span className="text-primary font-semibold">
                  Java, Spring Boot, Hibernate/JPA and relational databases
                </span>.
                Through projects such as Watcher AI, ShopSphere and the Real-Time
                Notification System, I've explored backend development, database
                integration, application architecture and real-time communication.
                I'm continuously strengthening my problem-solving and software
                engineering skills while preparing for professional backend
                development opportunities.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  ["DEV", "Backend Development", "REST APIs, services and data layers"],
                  ["BUILD", "Project Experience", "Building Java-based applications"],
                  ["LEARN", "Continuous Learning", "Strengthening engineering fundamentals"],
                ].map(([emoji, t, d]) => (
                  <div key={t} className="rounded-xl border border-[color:var(--border)] p-4">
                    <div className="text-2xl">{emoji}</div>
                    <div className="mt-2 font-display font-semibold">{t}</div>
                    <div className="text-sm text-[color:var(--muted-foreground)]">{d}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass tilt-card rounded-2xl p-8">
              <div className="font-mono text-xs text-[color:var(--muted-foreground)]">
                ~ whoami
              </div>
              <div className="mt-3 space-y-3 font-mono text-sm">
                <Row k="role" v="Java Backend Dev" />
                <Row k="stack" v="Java | Spring Boot" />
                <Row k="focus" v="REST APIs | Databases" />
                <Row k="status" v="Open to Internship" highlight />
                <Row k="languages" v="English | Telugu" />
              </div>
            </div>
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills" eyebrow="02 / skills" title="Tools of the trade">
          <div className="grid gap-6 md:grid-cols-2">
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div key={cat} className="glass tilt-card rounded-2xl p-6">
                <h3 className="font-display text-xl font-semibold">
                  <span className="text-primary">#</span> {cat}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s.name}
                      className="rounded-full border border-[color:var(--border)] px-3 py-2 text-sm font-mono text-foreground"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" eyebrow="03 / projects" title="Things I've built">
          <div className="grid gap-6 md:grid-cols-2">

            <article className="glass tilt-card rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-primary">// featured project</span>
                <span className="font-mono text-xs text-[color:var(--muted-foreground)]">
                  In Progress
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold">Watcher AI</h3>
              <p className="mt-2 text-sm text-[color:var(--accent)]">
                Final-Year Project | Dec 2026 - Present
              </p>
              <p className="mt-3 text-[color:var(--muted-foreground)] leading-relaxed">
                A backend-focused application with modules for products, listings,
                reviews, price and availability history, alerts and notifications.
                AI-powered capabilities are planned for a later development phase.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Java 21", "Spring Boot", "Spring Security", "JPA / Hibernate", "PostgreSQL", "Firebase Admin SDK"].map((t) => (
                  <span key={t} className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-mono">{t}</span>
                ))}
              </div>
            </article>

            <article className="glass tilt-card rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-primary">// e-commerce</span>
                <span className="font-mono text-xs text-[color:var(--muted-foreground)]">
                  In Progress
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold">ShopSphere</h3>
              <p className="mt-2 text-sm text-[color:var(--accent)]">
                E-commerce Application | Aug 2026 - Present
              </p>
              <p className="mt-3 text-[color:var(--muted-foreground)] leading-relaxed">
                An e-commerce application with product, order and review modules.
                Its backend uses Java and Spring Boot, with a React frontend and
                integration with a separate real-time notification service.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Java", "Spring Boot", "Hibernate", "PostgreSQL", "React"].map((t) => (
                  <span key={t} className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-mono">{t}</span>
                ))}
              </div>
            </article>

            <article className="glass tilt-card rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-primary">// backend systems</span>
                <span className="font-mono text-xs text-[color:var(--muted-foreground)]">
                  Completed
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold">Real-Time Notification System</h3>
              <p className="mt-2 text-sm text-[color:var(--accent)]">
                Backend Project | Jun - Jul 2026
              </p>
              <p className="mt-3 text-[color:var(--muted-foreground)] leading-relaxed">
                A notification backend designed for notification processing,
                database persistence and real-time delivery using messaging
                and WebSocket communication.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Java 17", "Spring Boot", "Spring Data JPA", "Apache Kafka", "WebSocket", "PostgreSQL"].map((t) => (
                  <span key={t} className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-mono">{t}</span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-mono">
                <a href="https://github.com/palakabhargava/notification-engine" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  GitHub Repository -&gt;
                </a>
              </div>
            </article>

            <article className="glass tilt-card rounded-2xl p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-primary">// web application</span>
                <span className="font-mono text-xs text-[color:var(--muted-foreground)]">
                  Deployed
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold">RetroScope</h3>
              <p className="mt-2 text-sm text-[color:var(--accent)]">
                Movie Discovery Application | May - Jun 2026
              </p>
              <p className="mt-3 text-[color:var(--muted-foreground)] leading-relaxed">
                A movie discovery application featuring authentication,
                ratings and reviews, watchlists and administration functionality.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["React", "TypeScript", "Node.js", "Supabase", "PostgreSQL"].map((t) => (
                  <span key={t} className="rounded-full border border-[color:var(--border)] px-3 py-1 text-xs font-mono">{t}</span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-mono">
                <a href="https://github.com/palakabhargava/retroscope" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  GitHub Repository -&gt;
                </a>
                <a href="https://retroscope.vercel.app" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  Live Demo -&gt;
                </a>
              </div>
            </article>

          </div>
        </Section>

        {/* BLOG */}
        <Section id="blog" eyebrow="04 / learning" title="Technical Learning Notes">
          <div className="grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((p, i) => (
              <article key={p.title} className="glass tilt-card rounded-2xl p-6 flex flex-col">
                <span className="font-mono text-xs text-primary">{p.tag}</span>
                <h3 className="mt-2 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-[color:var(--muted-foreground)]">
                  {p.desc}
                </p>
                <button onClick={() => setOpenPost(i)} className="mt-4 self-start link-blue text-sm font-medium">
                  Explore Note
                </button>
              </article>
            ))}
          </div>
        </Section>

        {/* EDUCATION */}
        <Section id="education" eyebrow="05 / education" title="Academic timeline">
          <div className="glass rounded-2xl p-8">
            <ol className="timeline space-y-8">
              {EDUCATION.map((e) => (
                <li key={e.title} className="relative">
                  <span className="timeline-dot" />
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold">{e.title}</h3>
                      <span className="font-mono text-xs text-primary">{e.period}</span>
                    </div>
                    <p className="text-[color:var(--accent)] text-sm mt-0.5" style={{ color: "#4cb0d4" }}>
                      {e.school}
                      {e.place ? ` | ${e.place}` : ""}
                    </p>
                    <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">
                      {e.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* CERTIFICATIONS */}
        <Section id="certs" eyebrow="06 / certifications" title="Credentials">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTS.map((c) => (
              <div
                key={c.name}
                className="glass tilt-card rounded-2xl p-5 flex items-start gap-4 transition hover:border-primary/40"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary text-xs font-mono font-bold">
                  CERT
                </div>
                <div className="flex-1">
                  <div className="font-display font-semibold leading-tight">
                    {c.name}
                  </div>
                  <div className="mt-1 text-xs font-mono text-[color:var(--muted-foreground)]">
                    {c.issuer}
                  </div>
                  <div className="mt-2 flex flex-col items-start gap-2">
                    {c.file ? (
                      <a
                        href={c.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-mono text-primary hover:underline"
                      >
                        {"secondFile" in c ? "View Certificate 1 ->" : "View Proof ->"}
                      </a>
                    ) : (
                      <div className="text-[11px] font-mono text-[color:var(--muted-foreground)]/70">
                        Certificate document pending
                      </div>
                    )}
                    {"secondFile" in c && c.secondFile && (
                      <a
                        href={c.secondFile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-mono text-primary hover:underline"
                      >
                        View Certificate 2 -&gt;
                      </a>
                    )}
                    {c.verifyUrl && (
                      <a
                        href={c.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-mono text-primary hover:underline"
                      >
                        Verify Online -&gt;
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* CONTACT + SOCIAL */}
        <Section id="contact" eyebrow="07 / contact" title="Let's build something">
          <div className="grid gap-6 md:grid-cols-5">
            <div className="glass rounded-2xl p-7 md:col-span-2">
              <h3 className="font-display text-xl font-semibold">Find me online</h3>
              <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">
                Open to internships, collaborations, and a good conversation about backend
                systems.
              </p>
              <div className="mt-6 space-y-3">
                <SocialLink
                  href="https://github.com/palakabhargava"
                  label="GitHub"
                  handle="@palakabhargava"
                  icon="GH"
                />
                <SocialLink
                  href="https://www.linkedin.com/in/palaka-bhargava-venkata-ramudu-51a7023b2"
                  label="LinkedIn"
                  handle="Palaka Bhargava V R"
                  icon="in"
                />
                <SocialLink
                  href="/resume.pdf"
                  label="Resume"
                  handle="View / Download PDF"
                  icon="PDF"
                />
              </div>
            </div>

            <div className="glass rounded-2xl p-7 md:col-span-3 flex flex-col justify-center">
              <h3 className="font-display text-xl font-semibold">Let's connect</h3>
              <p className="mt-3 text-sm text-[color:var(--muted-foreground)]">
                Have an internship opportunity, collaboration, or a question about my projects?
                Feel free to reach out by email.
              </p>
              <a
                href="mailto:palakabhargava34@gmail.com?subject=Portfolio%20Inquiry"
                className="btn-primary mt-6 inline-flex w-fit"
              >
                Email Me
              </a>
              <p className="mt-4 text-xs text-[color:var(--muted-foreground)]">
                palakabhargava34@gmail.com
              </p>
            </div>
          </div>
        </Section>

        <footer className="relative z-10 border-t border-[color:var(--border)] py-8 text-center text-sm text-[color:var(--muted-foreground)]">
          <p>
            (c) 2026 <span className="text-foreground">Palaka Bhargava Venkata Ramudu</span> | Java Backend Developer
          </p>
          <p className="mt-1 font-mono text-xs opacity-70">Java Backend Developer | Building backend systems</p>
        </footer>
      </main>

      {/* Back to top */}
      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`back-top ${showTop ? "visible" : ""}`}
      >
        UP
      </button>

      {/* Learning note modal */}
      {openPost !== null && (
        <div className="modal-backdrop open" onClick={() => setOpenPost(null)}>
          <div className="modal-card glass" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-primary">{BLOG_POSTS[openPost].tag}</span>
                <h3 className="mt-1 font-display text-2xl font-bold">{BLOG_POSTS[openPost].title}</h3>
              </div>
              <button onClick={() => setOpenPost(null)} className="text-[color:var(--muted-foreground)] text-2xl leading-none">
                X
              </button>
            </div>
            <p className="mt-4 leading-relaxed text-[color:var(--muted-foreground)]">
              {BLOG_POSTS[openPost].body}
            </p>
            <button onClick={() => setOpenPost(null)} className="btn-primary mt-6 !py-2 !px-4 text-sm">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24">
      <div className="reveal mb-10">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title mt-2">
          <span className="text-grad">{title}</span>
        </h2>
      </div>
      <div className="reveal">{children}</div>
    </section>
  );
}

function Row({ k, v, highlight }: { k: string; v: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between gap-4 border-b border-dashed border-[color:var(--border)] pb-2 last:border-0">
      <span className="text-[color:var(--muted-foreground)]">{k}</span>
      <span className={highlight ? "text-primary" : "text-foreground"}>{v}</span>
    </div>
  );
}

function SocialLink({
  href,
  label,
  handle,
  icon,
}: {
  href: string;
  label: string;
  handle: string;
  icon: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-3 rounded-xl border border-[color:var(--border)] p-3 transition-all hover:border-primary hover:shadow-[0_0_20px_rgba(248,152,32,0.25)]"
    >
      <div className="grid h-10 w-10 place-items-center rounded-lg bg-[color:var(--accent)]/20 font-display font-bold text-[color:var(--foreground)] group-hover:bg-primary group-hover:text-primary-foreground transition">
        {icon}
      </div>
      <div className="flex-1">
        <div className="font-display font-semibold">{label}</div>
        <div className="text-xs text-[color:var(--muted-foreground)]">{handle}</div>
      </div>
      <span className="text-[color:var(--muted-foreground)] group-hover:text-primary">-&gt;</span>
    </a>
  );
}
