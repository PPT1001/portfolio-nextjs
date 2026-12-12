import Image from "next/image";
import ContactForm from "./ContactForm";
import logo from "./icon.png";
import { links, experience, projects, articles, awards, volunteering, skills } from "./data";

const ext = { target: "_blank", rel: "noreferrer" };
const pad = (n) => String(n).padStart(2, "0");

const snippets = [
  ["kubectl get pods -A", "12%", "6%"],
  ["terraform apply", "20%", "72%"],
  ["git push origin main", "78%", "8%"],
  ["docker build -t app .", "70%", "70%"],
  ["ansible-playbook site.yml", "38%", "82%"],
  ["helm upgrade --install", "55%", "2%"],
  ["replicas: 3", "88%", "44%"],
  ["SLO: 99.9%", "8%", "40%"],
  ["go build ./...", "32%", "4%"],
  ["curl -fsS /healthz", "86%", "80%"],
];

const cardColors = [
  "bg-coal text-ivory border border-smoke",
  "bg-plum text-ivory",
  "bg-accent text-ink",
  "bg-mist text-ink",
];

const stats = [
  ["DevOps at IFS since", "2024"],
  ["Hackathon awards", "9+"],
  ["Articles on Medium", "11"],
  ["BSc Computer Science", "1st Class"],
];

const nav = [
  ["Work", "#experience"],
  ["Projects", "#projects"],
  ["Writing", "#writing"],
  ["Contact", "#contact"],
];

export default function Home() {
  return (
    <main id="top">
      <div className="progress fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent" />

      <nav className="fixed inset-x-0 top-3 z-50 flex justify-center px-3">
        <div className="flex items-center gap-2.5 rounded-2xl bg-coal/90 px-2.5 py-2 shadow-[0_10px_34px_rgb(0_0_0/0.32)] backdrop-blur sm:gap-8 sm:px-4">
          <a href="#top" aria-label="Home">
            <Image src={logo} alt="" priority className="size-6 sm:size-[30px]" />
          </a>
          {nav.map(([name, href]) => (
            <a key={href} href={href} className="label text-[9px] tracking-[0.08em] sm:text-[10px] text-stone transition-colors hover:text-accent sm:tracking-[0.3em]">
              {name}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 text-center">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--color-accent)_18%,transparent),transparent_60%)]" />
        {snippets.map(([text, top, left], i) => (
          <span
            key={text}
            aria-hidden
            className={`absolute whitespace-nowrap font-mono text-xs text-ivory/15 md:text-sm ${i % 2 ? "hidden md:block" : ""}`}
            style={{ top, left, animation: `drift ${6 + (i % 4)}s ease-in-out ${-i}s infinite` }}
          >
            {text}
          </span>
        ))}
        <div className="relative">
          <p className="rise label flex items-center justify-center gap-4 text-accent">
            <span className="hidden h-px w-10 bg-accent sm:block" />
            Build · Automate · Ship
            <span className="hidden h-px w-10 bg-accent sm:block" />
          </p>
          <h1 className="rise display mt-8 text-[clamp(2.6rem,11vw,9rem)]" style={{ animationDelay: ".1s" }}>
            Pragash
            <br />
            Sasitharan
          </h1>
          <p className="rise display mt-3 text-[clamp(1.6rem,6vw,5rem)] text-accent" style={{ animationDelay: ".25s" }}>
            DevOps Engineer
          </p>
          <p className="rise label mx-auto mt-10 max-w-xl leading-loose text-stone" style={{ animationDelay: ".4s" }}>
            Cloud infrastructure, CI/CD automation and platform reliability at IFS — based in Colombo, Sri Lanka.
          </p>
          <div className="rise mt-12 flex flex-wrap justify-center gap-4" style={{ animationDelay: ".55s" }}>
            <a href="#contact" className="bracket">Get in touch</a>
            <a href={links.cv} className="bracket text-stone">Download CV</a>
          </div>
        </div>
        <a href="#about" className="label absolute bottom-8 text-stone/60 transition-colors hover:text-accent">
          Scroll ↓
        </a>
      </section>

      {/* About */}
      <section id="about" className="dots rounded-t-[2rem] bg-mist px-6 py-24 text-ink md:rounded-t-[3rem] md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[2fr_3fr] md:gap-20">
          <div className="reveal relative aspect-square overflow-hidden rounded-3xl bg-stone">
            <Image
              src="/profile.png"
              alt="Pragash Sasitharan"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover transition duration-700 md:grayscale md:hover:grayscale-0"
            />
          </div>
          <div className="reveal">
            <p className="label text-smoke">[ About ]</p>
            <h2 className="display mt-6 text-[clamp(2.4rem,6vw,5rem)]">
              Backend &amp; <span className="text-accent">DevOps</span> enthusiast
            </h2>
            <p className="mt-8 max-w-xl leading-relaxed text-smoke">
              I&apos;m an Associate DevOps Engineer at IFS, working on cloud infrastructure migration, CI/CD automation
              and platform reliability. I graduated with First Class Honours in Computer Science from IIT (University
              of Westminster). I like picking up new tools, writing about what I build, and giving back to the tech
              community.
            </p>
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/15 bg-ink/15">
              {stats.map(([label, value]) => (
                <div key={label} className="bg-mist p-5">
                  <dt className="label text-[10px] text-smoke">{label}</dt>
                  <dd className="display mt-3 text-3xl md:text-4xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section aria-label="Skills" className="overflow-hidden bg-accent py-5 text-ink">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {skills.map((s) => (
                <li key={s} className="display flex items-center gap-6 px-3 text-3xl md:text-5xl">
                  {s} <span className="text-lg text-ink/40">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal self-start lg:sticky lg:top-32">
            <p className="label text-stone">[ Experience ]</p>
            <h2 className="display mt-6 text-[clamp(3rem,8vw,6.5rem)] text-ivory/90">
              Where
              <br />
              I&apos;ve <span className="text-accent">worked</span>
            </h2>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-stone">
              From freelance web builds to running cloud platforms at scale. Infrastructure as code, pipelines that
              never sleep, and systems that recover on their own.
            </p>
            <a href={links.linkedin} {...ext} className="bracket mt-10 text-stone">
              LinkedIn ↗
            </a>
          </div>
          <ol className="flex flex-col gap-6">
            {experience.map((job, i) => (
              <li
                key={job.role}
                className={`sticky rounded-3xl p-6 sm:p-8 shadow-[0_-12px_40px_rgb(0_0_0/0.35)] md:p-10 ${cardColors[i % cardColors.length]}`}
                style={{ top: `${6 + i * 1.25}rem` }}
              >
                <div className="label flex justify-between gap-4 text-[10px] opacity-70">
                  <span>
                    {pad(i + 1)} / {pad(experience.length)}
                  </span>
                  <span>{job.date}</span>
                </div>
                <h3 className="display mt-10 text-2xl hyphens-auto sm:text-3xl md:text-4xl">{job.role}</h3>
                <p className="label mt-3 opacity-80">{job.company}</p>
                <p className="mt-8 text-sm leading-relaxed opacity-90">{job.text}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <li key={t} className="label rounded-full border border-current/30 px-3 py-1.5 text-[10px]">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="dots rounded-[2rem] bg-mist px-6 py-24 text-ink md:rounded-[3rem] md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <h2 className="display text-[clamp(3rem,9vw,7.5rem)]">
              Selected
              <br />
              <span className="text-accent">projects</span>
            </h2>
            <p className="label text-smoke">[ {pad(projects.length)} builds ]</p>
          </div>
          <ol className="mt-16 border-t border-ink/20">
            {projects.map((p, i) => (
              <li key={p.name} className="reveal group grid gap-4 border-b border-ink/20 py-10 md:grid-cols-[4rem_1fr_1.2fr] md:gap-10">
                <span className="label text-smoke">{pad(i + 1)}</span>
                <div>
                  <h3 className="display text-3xl transition duration-500 group-hover:translate-x-2 group-hover:text-accent md:text-5xl">
                    {p.name}
                  </h3>
                  <p className="label mt-3 text-smoke">{p.date}</p>
                </div>
                <div>
                  <p className="text-sm leading-relaxed text-smoke">{p.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="label rounded-full border border-ink/25 px-3 py-1.5 text-[10px]">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {(p.href || p.repo) && (
                    <div className="label mt-6 flex gap-6">
                      {p.href && <a href={p.href} {...ext} className="hover:text-accent">Live ↗</a>}
                      {p.repo && <a href={p.repo} {...ext} className="hover:text-accent">Code ↗</a>}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Writing */}
      <section id="writing" className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="reveal flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="label text-stone">[ Writing ]</p>
              <h2 className="display mt-6 text-[clamp(3rem,8vw,6.5rem)] text-ivory/90">
                Notes from
                <br />
                the <span className="text-accent">pipeline</span>
              </h2>
            </div>
            <a href={links.medium} {...ext} className="bracket text-stone">
              All articles ↗
            </a>
          </div>
          <ul className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a, i) => (
              <li key={a.url} className="reveal">
                <a
                  href={a.url}
                  {...ext}
                  className="group flex h-full flex-col justify-between gap-12 rounded-3xl border border-smoke bg-coal p-8 transition duration-500 hover:-translate-y-1 hover:border-accent"
                >
                  <span className="label text-[10px] text-stone">Medium · {pad(i + 1)}</span>
                  <h3 className="font-sans text-xl font-black uppercase leading-tight tracking-tight transition-colors group-hover:text-accent">
                    {a.title}
                  </h3>
                  <span className="label text-[10px] text-stone group-hover:text-ivory">Read ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recognition */}
      <section id="recognition" className="dots rounded-[2rem] bg-mist px-6 py-24 text-ink md:rounded-[3rem] md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="reveal self-start lg:sticky lg:top-32">
            <p className="label text-smoke">[ Recognition ]</p>
            <h2 className="display mt-6 text-[clamp(2.4rem,7vw,5.5rem)]">
              Awards &amp; <span className="text-accent">community</span>
            </h2>
          </div>
          <div>
            {[
              ["Awards", awards],
              ["Volunteering", volunteering],
            ].map(([title, rows]) => (
              <div key={title} className="mb-16 last:mb-0">
                <h3 className="label text-smoke">{title}</h3>
                <ul className="mt-4 border-t border-ink/20">
                  {rows.map(([when, what, by]) => (
                    <li key={what} className="reveal grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-1 border-b border-ink/20 py-5 md:grid-cols-[6.5rem_1.5fr_1fr]">
                      <span className="label pt-1 text-[10px] text-accent">{when}</span>
                      <span className="font-semibold">{what}</span>
                      {by && <span className="col-start-2 text-sm text-smoke md:col-start-auto">{by}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
          <div className="reveal">
            <p className="label text-stone">[ Contact ]</p>
            <h2 className="display mt-6 text-[clamp(2.4rem,5.5vw,4.75rem)]">
              Let&apos;s build
              <br />
              <span className="text-accent">something</span>
            </h2>
            <dl className="mt-12 space-y-6 text-sm">
              {[
                ["Email", <a key="e" href={`mailto:${links.email}`} className="hover:text-accent">{links.email}</a>],
                ["Phone", <a key="p" href={`tel:${links.phone.replace(/ /g, "")}`} className="hover:text-accent">{links.phone}</a>],
                ["Based in", "Colombo, Sri Lanka"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-[10px] text-stone">{k}</dt>
                  <dd className="mt-1">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12 flex flex-wrap gap-3">
              {[
                ["LinkedIn", links.linkedin],
                ["GitHub", links.github],
                ["Medium", links.medium],
              ].map(([name, href]) => (
                <a key={name} href={href} {...ext} className="bracket text-stone">
                  {name} ↗
                </a>
              ))}
            </div>
          </div>
          <div className="reveal lg:pt-28">
            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-smoke px-6 py-8">
        <div className="label mx-auto flex max-w-6xl flex-wrap justify-between gap-4 text-[10px] text-stone/70">
          <span>© {new Date().getFullYear()} Pragash Sasitharan</span>
          <a href="#top" className="hover:text-accent">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
