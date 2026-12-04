import { useEffect, useState, type ReactNode, type FormEvent } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Download,
  Mail,
  MapPin,
  Github,
  Linkedin,
  Menu,
  X,
  Monitor,
  Server,
  Network,
  Shield,
  Headphones,
  Layers,
  TerminalSquare,
  ChevronDown,
  Check,
  GraduationCap,
  BriefcaseBusiness,
  ExternalLink,
  Code2,
  FileText,
  Phone,
  BookOpen,
  Users,
  CircleDot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  profile,
  metrics,
  responsibilities,
  skills,
  projects,
  training,
  plannedCertifications,
  contactMailto,
  type Project,
} from "@/data/portfolio";
import { cases } from "@/data/cases";
import { Atmosphere, Counter, Terminal } from "./Atmosphere";

const nav = ["Home", "About", "Experience", "Skills", "Projects", "Certifications", "Contact"];
const icons = {
  monitor: Monitor,
  support: Headphones,
  server: Server,
  network: Network,
  layers: Layers,
  shield: Shield,
  terminal: TerminalSquare,
};
// Keep project artwork in /public/images so it works in local and production builds.
const images = {
  network: "/images/project-network.svg",
  software: "/images/project-software.svg",
  analytics: "/images/project-analytics.svg",
};
function Brand() {
  return (
    <span className="brand">
      <span className="brand-bracket">&lt;</span>KD<span className="brand-bracket"> /&gt;</span>
    </span>
  );
}
function Section({
  id,
  number,
  eyebrow,
  title,
  accent,
  description,
  children,
  alt = false,
  action,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  children: ReactNode;
  alt?: boolean;
  action?: ReactNode;
}) {
  return (
    <section id={id} className={`section-band ${alt ? "alt" : ""}`}>
      <div className="container-shell reveal">
        <div className="section-header">
          <div>
            <p className="eyebrow">
              <span className="text-muted-foreground">{number} / </span>
              {eyebrow}
            </p>
            <h2 className="section-title">
              {title} {accent && <span>{accent}</span>}
            </h2>
            {description && <p className="section-subtitle">{description}</p>}
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}
export function Portfolio() {
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState("Home");
  const [filter, setFilter] = useState("All Projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [boot, setBoot] = useState(true);
  const [mailReady, setMailReady] = useState(false);
  const [emailLink, setEmailLink] = useState("");
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const timeout = window.setTimeout(
      () => setBoot(false),
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 650,
    );
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            reveal.unobserve(entry.target);
          }
        }),
      { threshold: 0.06 },
    );
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    const sections = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const name = nav.find((n) => n.toLowerCase() === entry.target.id);
            if (name) setActive(name);
          }
        }),
      { rootMargin: "-15% 0px -65% 0px" },
    );
    nav.forEach((name) => {
      const el = document.getElementById(name.toLowerCase());
      if (el) sections.observe(el);
    });
    const scroll = () => setShowTop(window.scrollY > 650);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      clearTimeout(timeout);
      reveal.disconnect();
      sections.disconnect();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  function openResume() {
    if (profile.resumeUrl) {
      window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
    } else setResumeOpen(true);
  }
  function downloadResume() {
    if (!profile.resumeUrl) {
      setResumeOpen(true);
      return;
    }
    const link = document.createElement("a");
    link.href = profile.resumeUrl;
    link.download = "Kunal-Deshmukh-Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !subject || !message) return;
    const url = contactMailto({ name, email, subject, message });
    setEmailLink(url);
    setMailReady(true);
    window.location.href = url;
  }
  return (
    <>
      {boot && (
        <div className="boot-screen" aria-hidden="true">
          <Shield size={34} className="mx-auto mb-5" />
          <p className="text-xs">
            INITIALIZING PORTFOLIO
            <span className="cursor ml-2" />
          </p>
        </div>
      )}
      <header className="site-nav sticky top-0 z-40 border-b border-border">
        <div className="container-shell flex h-full items-center justify-between gap-5">
          <a href="#home" aria-label="Kunal Deshmukh home">
            <Brand />
          </a>
          <nav
            className="nav-desktop hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            {nav.map((name) => (
              <a
                key={name}
                href={`#${name.toLowerCase()}`}
                className={`nav-link ${active === name ? "active" : ""}`}
                aria-current={active === name ? "location" : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={downloadResume}
              className="hidden font-mono text-[11px] sm:inline-flex"
            >
              <Download /> Download Resume
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              onClick={() => setMobile(!mobile)}
            >
              {mobile ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {mobile && (
          <nav
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full border-b border-border bg-background px-6 py-5 lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {nav.map((name) => (
                <a
                  key={name}
                  className="nav-link"
                  href={`#${name.toLowerCase()}`}
                  onClick={() => setMobile(false)}
                >
                  {name}
                </a>
              ))}
              <Button
                variant="outline"
                onClick={() => {
                  setMobile(false);
                  downloadResume();
                }}
              >
                <Download /> Download Resume
              </Button>
            </div>
          </nav>
        )}
      </header>
      <main>
        <section id="home" className="hero">
          <Atmosphere />
          <div className="container-shell">
            <div className="hero-grid">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-secondary/60 px-3 py-2 font-mono text-[10px] text-primary">
                  <span className="status-dot" /> OPEN TO OPPORTUNITIES
                </div>
                <p className="hero-kicker mt-8">Hello, I am</p>
                <div className="hero-identity">
                  <h1 className="hero-title">
                    KUNAL
                    <br />
                    <span>
                      DESHMUKH<span className="text-foreground">.</span>
                    </span>
                  </h1>
                  <img
                    className="hero-portrait"
                    src={profile.photoUrl}
                    alt="Portrait of Kunal Deshmukh"
                    fetchPriority="high"
                  />
                </div>
                <h2 className="flex items-center gap-3 text-lg font-semibold">
                  <span className="text-primary">
                    <TerminalSquare size={20} />
                  </span>
                  Network Engineer
                </h2>
                <p className="mt-3 font-mono text-[10px] leading-6 text-muted-foreground">
                  NETWORK CONNECTIVITY <span className="text-primary">/</span> INFRASTRUCTURE{" "}
                  <span className="text-primary">/</span> NETWORK SECURITY
                </p>
                <p className="hero-headline">
                  Keeping networks connected.
                  <br />
                  Building reliable, secure infrastructure.
                </p>
                <p className="hero-description">
                  I am a Network Engineer focused on reliable connectivity, network troubleshooting
                  and IT infrastructure. My hands-on experience includes TCP/IP, LAN, DNS and DHCP
                  in Windows environments. I am building on that foundation through practical labs
                  and continuous learning in network security.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild className="h-11 px-5 text-xs">
                    <a href="#projects">
                      Explore My Projects <ArrowUpRight />
                    </a>
                  </Button>
                  <Button variant="outline" className="h-11 px-5 text-xs" onClick={downloadResume}>
                    <Download /> My Resume
                  </Button>
                  <Button variant="ghost" asChild className="h-11 text-xs">
                    <a href="#contact">
                      Contact Me <ArrowRight />
                    </a>
                  </Button>
                </div>
                <div className="mt-7 flex items-center gap-4 text-muted-foreground">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="hover:text-primary"
                  >
                    <Github size={17} />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="hover:text-primary"
                  >
                    <Linkedin size={17} />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email Kunal"
                    className="hover:text-primary"
                  >
                    <Mail size={17} />
                  </a>
                  <span className="h-4 border-l border-border" />
                  <span className="flex items-center gap-2 font-mono text-[10px]">
                    <MapPin size={12} /> Pune, India
                  </span>
                </div>
              </div>
              <div>
                <Terminal />
                <div className="mt-5 flex items-center justify-between px-1 font-mono text-[9px] text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <span className="status-dot" /> ALWAYS LEARNING. ALWAYS IMPROVING.
                  </span>
                  <span className="text-signal">EST. 2025</span>
                </div>
              </div>
            </div>
            <div className="hero-foot">
              <a
                href="#impact"
                className="flex items-center gap-3 font-mono text-[9px] text-muted-foreground"
              >
                <ArrowDown size={15} className="text-primary" /> SCROLL TO EXPLORE
              </a>
              <span className="font-mono text-[9px] text-muted-foreground">
                SUPPORT <span className="text-primary">·</span> INFRASTRUCTURE{" "}
                <span className="text-primary">·</span> SECURITY
              </span>
            </div>
          </div>
        </section>
        <section id="impact" className="pb-16">
          <div className="container-shell">
            <p className="sr-only">My Professional Impact</p>
            <div className="metric-grid">
              {metrics.map((m) => (
                <div key={m.label} className="metric">
                  <p className="metric-number">
                    <Counter value={m.value} suffix={m.suffix} />
                  </p>
                  <h3 className="mt-2 text-xs font-semibold">{m.label}</h3>
                  <p className="mt-2 text-[10px] text-muted-foreground">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Section
          id="about"
          number="01"
          eyebrow="The person behind the terminal"
          title="IT support is my foundation."
          accent="Curiosity is my drive."
          alt
        >
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="mb-5 text-lg font-semibold">
                IT Support Professional with a Passion for Cybersecurity.
              </h3>
              <div className="space-y-4 text-[13px] leading-7 text-muted-foreground">
                <p>
                  I am a Desktop Support Engineer with one year of professional experience at
                  Supernova Construction Pvt. Ltd. My work involves supporting Windows systems,
                  resolving technical issues, managing Active Directory accounts and assisting users
                  with IT-related problems.
                </p>
                <p>
                  My technical interests include Windows Server administration, networking, Linux,
                  virtualization and cybersecurity.
                </p>
                <p>
                  I believe in continuous learning, practical implementation and solving real-world
                  technical challenges.
                </p>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  [Headphones, "IT Support & Troubleshooting"],
                  [Server, "Windows Infrastructure"],
                  [Network, "Networking & Administration"],
                  [Shield, "Cybersecurity & Network Security"],
                ].map(([Icon, label]) => {
                  const I = Icon as typeof Shield;
                  return (
                    <div
                      key={String(label)}
                      className="flex items-center gap-3 border-l-2 border-primary py-2 pl-3"
                    >
                      <I size={18} className="shrink-0 text-primary" />
                      <span className="text-[11px] font-medium">{String(label)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="surface p-7">
              <div className="mb-6 flex items-center gap-4">
                <img
                  className="size-16 shrink-0 rounded-md border border-border object-cover object-[center_30%]"
                  src={profile.photoUrl}
                  alt="Portrait of Kunal Deshmukh"
                  loading="lazy"
                />
                <div>
                  <h3 className="font-semibold">Kunal Deshmukh</h3>
                  <p className="mt-1 text-[11px] text-muted-foreground">Desktop Support Engineer</p>
                </div>
              </div>
              <dl className="space-y-5 text-xs">
                {[
                  ["Location", profile.location],
                  ["Experience", "1 year · IT operations"],
                  ["Currently at", profile.company],
                ].map(([key, val]) => (
                  <div key={key} className="flex justify-between gap-5">
                    <dt className="text-muted-foreground">{key}</dt>
                    <dd className="text-right">{val}</dd>
                  </div>
                ))}
                <div className="border-t border-border pt-5">
                  <dt className="mb-2 text-muted-foreground">Email</dt>
                  <dd>
                    <a href={`mailto:${profile.email}`} className="break-all text-primary">
                      {profile.email} <ArrowUpRight size={12} className="inline" />
                    </a>
                  </dd>
                </div>
              </dl>
              <Button asChild variant="outline" className="mt-6 w-full text-xs">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin /> Connect on LinkedIn <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </Section>
        <Section
          id="experience"
          number="02"
          eyebrow="Professional experience"
          title="Real systems."
          accent="Real responsibility."
          description="One year of hands-on experience keeping people connected and business operations running."
        >
          <div className="grid gap-8 md:grid-cols-[.6fr_1.6fr]">
            <div className="font-mono text-xs">
              <p className="flex items-center gap-2 text-primary">
                <CircleDot size={15} /> DEC 2025 — DEC 2026
              </p>
              <p className="mt-3 pl-6 text-muted-foreground">1 year · Pune, India</p>
            </div>
            <div className="border-l border-border pl-7">
              <div className="flex items-start gap-4">
                <div className="skill-icon shrink-0">
                  <BriefcaseBusiness size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">Desktop Support Engineer</h3>
                  <p className="mt-2 text-sm text-primary">{profile.company}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{profile.experienceDates}</p>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                {responsibilities.slice(0, 3).map((r) => (
                  <p key={r} className="flex gap-3 text-xs leading-6 text-muted-foreground">
                    <Check className="mt-1 size-3 shrink-0 text-primary" />
                    {r}
                  </p>
                ))}
              </div>
              <details className="case-item mt-3">
                <summary className="text-primary">
                  All responsibilities <ChevronDown size={15} className="case-chevron" />
                </summary>
                <div className="space-y-4 pb-6">
                  {responsibilities.slice(3).map((r) => (
                    <p key={r} className="flex gap-3 text-xs leading-6 text-muted-foreground">
                      <Check className="mt-1 size-3 shrink-0 text-primary" />
                      {r}
                    </p>
                  ))}
                </div>
              </details>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Active Directory", "Windows Server", "ServiceNow", "VMware", "Hyper-V"].map(
                  (s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </Section>
        <Section
          id="skills"
          number="03"
          eyebrow="Technical toolkit"
          title="The tools behind"
          accent="the solutions."
          description="Practical experience, growing familiarity and a commitment to learning. No inflated skill ratings."
          alt
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => {
              const Icon = icons[skill.icon as keyof typeof icons] ?? Code2;
              return (
                <article key={skill.name} className="surface interactive-surface p-6">
                  <div className="flex items-center gap-3">
                    <div className="skill-icon">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-sm font-semibold">{skill.name}</h3>
                  </div>
                  <p className="mb-5 mt-4 font-mono text-[9px] text-signal">{skill.level}</p>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </Section>
        <Section
          id="projects"
          number="04"
          eyebrow="Projects & practical labs"
          title="Turning curiosity"
          accent="into practice."
          description="Software concepts, analytical exploration and authorized cybersecurity labs. Implementation evidence is pending."
          action={
            <Button asChild variant="outline" className="text-xs">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github /> GitHub Profile <ArrowUpRight />
              </a>
            </Button>
          }
        >
          <div className="mb-7 flex flex-wrap gap-2">
            {["All Projects", "Software", "Cybersecurity", "Analytics"].map((f) => (
              <Button
                key={f}
                variant="ghost"
                className="filter-button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f === "All Projects" && <Layers size={13} />}
                {f}
                {f === "All Projects" && <span className="text-muted-foreground">06</span>}
              </Button>
            ))}
          </div>
          <div className="project-grid">
            {projects
              .filter((p) => filter === "All Projects" || p.category === filter)
              .map((p, index) => (
                <article
                  key={p.name}
                  className="surface interactive-surface flex flex-col overflow-hidden"
                >
                  <div className="relative">
                    <img
                      src={images[p.image]}
                      alt={`${p.category} conceptual project artwork`}
                      className="project-image"
                      loading="lazy"
                    />
                    <span className="chip project-status absolute left-4 top-4">○ {p.status}</span>
                    <span className="absolute bottom-3 right-3 font-mono text-[8px] text-muted-foreground">
                      CONCEPT ARTWORK
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-[9px] text-primary">
                      {String(index + 1).padStart(2, "0")} / {p.category.toUpperCase()}
                    </p>
                    <h3 className="mb-3 mt-3 text-base font-semibold leading-6">{p.name}</h3>
                    <p className="text-xs leading-6 text-muted-foreground">{p.description}</p>
                    <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                      {p.technologies.map((t) => (
                        <span key={t} className="chip text-[9px]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                      <Button asChild variant="ghost" className="h-7 px-0 text-[11px]">
                        <a href={p.githubUrl ?? profile.github} target="_blank" rel="noreferrer">
                          <Github size={14} />
                          {p.githubUrl ? "Repository" : "GitHub profile"}
                        </a>
                      </Button>
                      <Button
                        variant="ghost"
                        className="h-7 px-0 text-[11px] text-primary"
                        onClick={() => setSelected(p)}
                      >
                        View Details <ArrowUpRight size={14} />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </Section>
        <Section
          id="troubleshooting"
          number="05"
          eyebrow="IT support troubleshooting"
          title="Every problem is"
          accent="a learning opportunity."
          description="Ten educational lab scenarios. These are practice examples, not documented incidents from my employer."
          alt
        >
          <div className="grid items-start gap-x-12 md:grid-cols-2">
            {cases.map((c, index) => (
              <details key={c.title} className="case-item">
                <summary>
                  <span className="font-mono text-[10px] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {c.title}
                  <ChevronDown
                    size={15}
                    className="case-chevron ml-auto shrink-0 text-muted-foreground"
                  />
                </summary>
                <div className="case-content">
                  {[
                    ["Problem", c.problem],
                    ["Possible causes", c.causes],
                    ["Troubleshooting steps", c.steps],
                    ["Resolution", c.resolution],
                    ["What I learned", c.learned],
                  ].map(([label, text]) => (
                    <div key={label}>
                      <h4>{label}</h4>
                      <p>{text}</p>
                    </div>
                  ))}
                  <div>
                    <h4>Diagnostic commands</h4>
                    {c.commands.map((cmd) => (
                      <code
                        key={cmd}
                        className="my-1 block break-all rounded-sm bg-background px-3 py-1.5 text-[10px] text-primary"
                      >
                        {cmd}
                      </code>
                    ))}
                  </div>
                  <p className="text-[10px] text-signal">
                    Educational lab · Authorized access only
                  </p>
                </div>
              </details>
            ))}
          </div>
        </Section>
        <Section
          id="certifications"
          number="06"
          eyebrow="Certifications & technical learning"
          title="Learning never"
          accent="goes offline."
          description="Completed training is my foundation. Professional certifications are future goals, not current credentials."
        >
          <div className="grid gap-7 md:grid-cols-2">
            <LearningGroup
              title="Completed training / courses"
              label="COMPLETED TRAINING"
              items={training}
              icon={<BookOpen size={19} />}
            />
            <LearningGroup
              title="Technical learning"
              label="DEVELOPING KNOWLEDGE"
              items={[
                "Active Directory",
                "Windows Server",
                "Networking",
                "Linux Administration",
                "Virtualization",
                "Cybersecurity Fundamentals",
              ]}
              icon={<TerminalSquare size={19} />}
            />
            <LearningGroup
              title="Currently learning"
              label="IN PROGRESS"
              items={[
                "Network Security",
                "Vulnerability Assessment Fundamentals",
                "Linux Administration",
                "Security Monitoring",
              ]}
              icon={<Shield size={19} />}
            />
            <LearningGroup
              title="Planned certifications"
              label="FUTURE GOALS"
              items={plannedCertifications}
              icon={<GraduationCap size={19} />}
            />
          </div>
        </Section>
        <Section
          id="education"
          number="07"
          eyebrow="Education & community"
          title="A foundation built"
          accent="on learning."
          alt
        >
          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                degree: "Master of Computer Applications",
                short: "MCA",
                institution: "Pimpri Chinchwad University",
                location: "Pune, Maharashtra",
                date: "06/2026",
              },
              {
                degree: "Bachelor of Arts (English)",
                short: "BA",
                institution: "Vasantrao Naik Mahavidyalaya",
                location: "Amravati, Maharashtra",
                date: "05/2023",
              },
            ].map((e) => (
              <article key={e.short} className="surface p-6">
                <div className="mb-5 flex items-center justify-between">
                  <GraduationCap size={25} className="text-primary" />
                  <span className="chip">{e.date}</span>
                </div>
                <h3 className="text-base font-semibold">{e.degree}</h3>
                <p className="mt-3 text-xs text-primary">{e.institution}</p>
                <p className="mt-2 text-xs text-muted-foreground">{e.location}</p>
              </article>
            ))}
          </div>
          <h3 className="mb-5 mt-10 text-lg font-semibold">Leadership & Activities</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Research Club",
                role: "Member · Pimpri Chinchwad University",
                date: "September 2024 – May 2026",
              },
              {
                title: "CSI Student Chapter",
                role: "Core Committee Member · PCU-INSPIRA",
                date: "August 2024 – May 2026",
              },
            ].map((a) => (
              <div key={a.title} className="flex gap-4 border-l border-border pl-5">
                <Users size={20} className="shrink-0 text-signal" />
                <div>
                  <h4 className="text-sm font-semibold">{a.title}</h4>
                  <p className="mt-2 text-xs text-muted-foreground">{a.role}</p>
                  <p className="mt-2 font-mono text-[10px] text-muted-foreground">{a.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>
        <Section
          id="journey"
          number="08"
          eyebrow="Professional development roadmap"
          title="My learning"
          accent="journey."
          description="From solving today's IT challenges to understanding tomorrow's security landscape."
        >
          <div className="roadmap-track">
            {[
              "Desktop Support & IT Operations",
              "Windows Server & System Administration",
              "Networking & Infrastructure Management",
              "Cloud Computing & Infrastructure",
              "Cybersecurity & Security Operations",
            ].map((stage, i) => (
              <div key={stage} className="roadmap-stage">
                <p className="font-mono text-[10px] text-muted-foreground">STAGE 0{i + 1}</p>
                <h3 className="mb-4 mt-3 text-sm font-semibold leading-6">{stage}</h3>
                <span className={`chip ${i > 2 ? "project-status" : ""}`}>
                  {i === 0 ? "Professional foundation" : i < 3 ? "Developing" : "Learning goal"}
                </span>
              </div>
            ))}
          </div>
        </Section>
        <section id="resume" className="section-band alt">
          <div className="container-shell reveal flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
            <div className="flex items-center gap-5">
              <FileText size={34} className="shrink-0 text-primary" />
              <div>
                <p className="eyebrow">A closer look at my experience</p>
                <h2 className="mt-3 text-2xl font-semibold">Explore my professional resume.</h2>
                <p className="mt-3 text-xs text-muted-foreground">
                  My experience, technical skills and professional journey.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={downloadResume} className="text-xs">
                <Download /> Download Resume
              </Button>
              <Button onClick={openResume} variant="outline" className="text-xs">
                <ExternalLink /> View Resume
              </Button>
            </div>
          </div>
        </section>
        <Section
          id="contact"
          number="09"
          eyebrow="Contact"
          title="Let's connect."
          accent="Let's build something."
          description="I am open to opportunities in Desktop Support, IT Infrastructure, System Administration and Cybersecurity."
        >
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="mb-6 text-base font-semibold">
                The next opportunity starts with a conversation.
              </h3>
              <div className="space-y-6">
                {[
                  {
                    Icon: Mail,
                    label: "EMAIL",
                    text: profile.email,
                    href: `mailto:${profile.email}`,
                  },
                  { Icon: Phone, label: "PHONE", text: profile.phone, href: "tel:+917038893967" },
                  {
                    Icon: MapPin,
                    label: "LOCATION",
                    text: profile.location,
                    href: "https://www.google.com/maps/search/?api=1&query=Pune+Maharashtra+India",
                  },
                ].map((c) => (
                  <a key={c.label} href={c.href} className="flex items-center gap-4">
                    <div className="skill-icon shrink-0">
                      <c.Icon size={18} />
                    </div>
                    <div>
                      <p className="font-mono text-[9px] text-muted-foreground">{c.label}</p>
                      <p className="mt-2 break-all text-xs hover:text-primary">{c.text}</p>
                    </div>
                    <ArrowUpRight size={14} className="ml-auto shrink-0 text-muted-foreground" />
                  </a>
                ))}
              </div>
              <div className="mt-8 flex gap-3">
                <Button asChild variant="outline" className="text-xs">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin /> LinkedIn <ArrowUpRight />
                  </a>
                </Button>
                <Button asChild variant="outline" className="text-xs">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Github /> GitHub <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
            <form onSubmit={submitContact} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <ContactInput name="name" label="Full Name" placeholder="Your name" />
                <ContactInput
                  name="email"
                  label="Email Address"
                  placeholder="you@example.com"
                  type="email"
                />
              </div>
              <ContactInput
                name="subject"
                label="Subject"
                placeholder="What would you like to discuss?"
              />
              <div>
                <label htmlFor="message" className="mb-2 block text-xs">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="contact-field resize-y"
                  placeholder="Tell me about the opportunity..."
                  rows={5}
                  required
                  minLength={10}
                  maxLength={5000}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[9px] text-muted-foreground">
                  VIA YOUR EMAIL APP
                </span>
                <Button type="submit" className="px-6 text-xs">
                  Compose Email <ArrowUpRight />
                </Button>
              </div>
              {mailReady && (
                <p role="status" className="text-xs leading-6 text-signal">
                  Your email draft is ready, not sent. Send it from your email app.{" "}
                  <a href={emailLink} className="underline">
                    Open draft again
                  </a>
                </p>
              )}
            </form>
          </div>
        </Section>
      </main>
      <footer className="border-t border-border bg-panel py-10">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-7 md:flex-row">
            <div>
              <a href="#home" aria-label="Back to home">
                <Brand />
              </a>
              <p className="mt-4 text-sm font-semibold">Kunal Deshmukh</p>
              <p className="mt-2 text-[10px] text-muted-foreground">
                Desktop Support Engineer | IT Infrastructure | Cybersecurity
              </p>
            </div>
            <div className="flex flex-wrap items-start gap-6">
              {["Home", "About", "Skills", "Projects", "Contact"].map((n) => (
                <a href={`#${n.toLowerCase()}`} key={n} className="nav-link">
                  {n}
                </a>
              ))}
            </div>
            <div className="flex gap-4 text-muted-foreground">
              <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
                <Github size={17} />
              </a>
              <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
                <Linkedin size={17} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={17} />
              </a>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-border pt-6 font-mono text-[9px] text-muted-foreground">
            <p>© 2026 Kunal Deshmukh. All Rights Reserved.</p>
            <p className="flex items-center gap-2">
              <span className="status-dot" /> BUILT WITH CURIOSITY & COMMITMENT
            </p>
          </div>
        </div>
      </footer>
      {showTop && (
        <Button
          variant="outline"
          size="icon"
          className="fixed bottom-5 right-5 z-30"
          aria-label="Back to top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp />
        </Button>
      )}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          {selected && (
            <>
              <span className="chip project-status w-fit">
                {selected.status} · Implementation unverified
              </span>
              <DialogTitle>{selected.name}</DialogTitle>
              <DialogDescription>{selected.description}</DialogDescription>
              <img
                src={images[selected.image]}
                alt="Conceptual project artwork"
                className="w-full rounded-md"
              />
              <h4 className="text-sm font-semibold">Planned scope</h4>
              <ul className="space-y-3">
                {selected.outcomes.map((o) => (
                  <li key={o} className="flex gap-2 text-xs text-muted-foreground">
                    <ArrowRight className="size-3 shrink-0 text-primary" />
                    {o}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {selected.technologies.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                No verified repository or live demo is available yet.
              </p>
              <Button asChild variant="outline">
                <a href={selected.githubUrl ?? profile.github} target="_blank" rel="noreferrer">
                  <Github /> Visit GitHub profile <ArrowUpRight />
                </a>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={resumeOpen} onOpenChange={setResumeOpen}>
        <DialogContent>
          <div className="skill-icon">
            <FileText size={23} />
          </div>
          <DialogTitle>Resume coming soon</DialogTitle>
          <DialogDescription>
            The actual resume PDF has not been added yet. For now, you can explore my experience
            here or request my resume by email.
          </DialogDescription>
          <Button asChild>
            <a href={`mailto:${profile.email}?subject=Resume%20request`}>
              <Mail /> Request Resume
            </a>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
function LearningGroup({
  title,
  label,
  items,
  icon,
}: {
  title: string;
  label: string;
  items: string[];
  icon: ReactNode;
}) {
  return (
    <div className="border-t border-border pt-6">
      <div className="flex items-center gap-3">
        <span className="text-primary">{icon}</span>
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      <p className="mb-6 mt-3 font-mono text-[9px] text-signal">{label}</p>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-xs text-muted-foreground">
            <Check size={13} className="shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
function ContactInput({
  name,
  label,
  placeholder,
  type = "text",
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="contact-field"
        required
        minLength={name === "email" ? undefined : 2}
        maxLength={200}
        autoComplete={name === "name" ? "name" : name === "email" ? "email" : "off"}
      />
    </div>
  );
}
