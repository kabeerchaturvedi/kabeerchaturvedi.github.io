import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { HeroPhoto } from "@/components/HeroPhoto";
import { LanguageLinks } from "@/components/LanguageLinks";
import { Nav } from "@/components/Nav";
import { Philosophy } from "@/components/Philosophy";
import { Portrait } from "@/components/Portrait";
import { SayHi } from "@/components/SayHi";
import { StructuredData } from "@/components/StructuredData";
import { Tools } from "@/components/Tools";
import { Year } from "@/components/Year";
import { about, contact, education, experience, philosophy, projects, sections, site, skills, stats } from "@/content";
import { translator } from "@/translations";
import { alternatesFor, isLanguage, languages, pathFor } from "@/translations/languages";

type Props = { params: Promise<{ lang?: string[] }> };

export const dynamicParams = false;

/** English lives at `/`, the others at `/hi/`, `/es/` and so on. */
export function generateStaticParams() {
  return Object.keys(languages).map((code) => ({ lang: code === "en" ? [] : [code] }));
}

async function languageOf({ params }: Props) {
  const [code = "en", ...rest] = (await params).lang ?? [];
  if (!isLanguage(code) || rest.length) notFound();
  return code;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const language = await languageOf(props);
  const t = translator(language);
  const title = t(site.title);
  const description = t(site.description);
  return {
    title,
    description,
    alternates: { canonical: pathFor(language), languages: alternatesFor() },
    openGraph: {
      type: "website",
      url: pathFor(language),
      siteName: site.name,
      title,
      description,
      images: [{ url: "/images/kabeer-chaturvedi-share.jpg", width: 1200, height: 630, alt: site.name }],
    },
  };
}

const external = { target: "_blank", rel: "noopener" };

function Heading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <header className="heading">
      <div>
        <p className="label">{label}</p>
        <h2>{title}</h2>
      </div>
      {children && <p>{children}</p>}
    </header>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function Home(props: Props) {
  const language = await languageOf(props);
  const t = translator(language);
  const strip = [...new Set(skills.flatMap((group) => group.items))];

  return (
    <div lang={language}>
      <StructuredData language={language} description={t(site.description)} />
      <Nav label={t("Sections")} sections={sections.map(({ id, label }) => ({ id, label: t(label) }))} />
      <Tools
        language={language}
        labels={{
          play: t("Play music"),
          mute: t("Mute music"),
          language: t("Language"),
          theme: t("Switch between light and dark"),
        }}
      />
      <main>
        <section id="home" className="hero">
          <HeroPhoto alt={t("Kabeer riding a motorcycle past a painted road divider at sunset")} />
          <div className="hero-text">
            <h1>
              Kabeer <span>Chaturvedi</span>
            </h1>
            <p>{t(site.tagline)}</p>
            <div className="actions">
              <a className="button" href="#experience">
                {t("See my experience")}
              </a>
              <a className="button quiet" href="#contact">
                {t("Say hi")}
              </a>
            </div>
          </div>
        </section>

        <div className="panels">
          <section id="about" className="panel about">
            <div className="me ember">
              <Portrait alt={t("Kabeer Chaturvedi at the Gateway of India")} sizes="(max-width: 1100px) 100vw, 420px" />
              <div>
                <p className="me-role">{t(about.role)}</p>
                <div className="actions">
                  {site.cv && (
                    <a className="button dark" href={site.cv} {...external}>
                      {t("Download CV")}
                    </a>
                  )}
                  <a className="button dark" href={site.linkedin} {...external}>
                    LinkedIn ↗
                  </a>
                  <a className="button dark" href={site.github} {...external}>
                    GitHub ↗
                  </a>
                  <a className="button dark" href={site.spotify} {...external}>
                    Spotify ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="about-main">
              <h2 className="big">
                {t(about.headline)} <em>{t(about.headlineEnd)}</em>
              </h2>
              <p className="lead">{t(about.text)}</p>

              <div className="about-grid">
                <div className="tile terminal">
                  <p className="dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </p>
                  <p>
                    <b>$</b> whoami
                  </p>
                  <p>kabeer</p>
                  <p>
                    <b>$</b> cat profile.json
                  </p>
                  <dl>
                    {about.profile.map(([key, value]) => (
                      <div key={key}>
                        <dt>{key}:</dt> <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <ul className="stats">
                  {stats.map((stat) => (
                    <li key={stat.label} className={`tile corner ${stat.tone}`}>
                      <strong>{stat.value}</strong>
                      {t(stat.label)}
                    </li>
                  ))}
                </ul>
                <div className="tile open-to">
                  <p className="label">{t("Open to roles in")}</p>
                  <Chips items={[...about.openTo.roles.map(t), ...about.openTo.tools]} />
                  <a className="button" href="#contact">
                    {t("Let's talk")} ↗
                  </a>
                </div>
                <p className="tile gold available">
                  <i aria-hidden="true" />
                  <strong>{t("Open to new opportunities")}</strong>
                </p>
              </div>
            </div>
          </section>

          <div className="strip" aria-hidden="true">
            {[0, 1].map((copy) => (
              <ul key={copy}>
                {strip.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ))}
          </div>

          <section id="experience" className="panel">
            <Heading label={t("Experience")} title={t("From an internship project to enterprise frontends.")}>
              {t("Three companies so far, with the results that came out of the work.")}
            </Heading>
            <ol className="jobs">
              {experience.map((job) => (
                <li key={job.company} className="tile job reveal">
                  <div className="job-head">
                    <p className="label">{t(job.dates)}</p>
                    <h3>
                      {job.company} {job.now && <span className="now">{t("Now")}</span>}
                    </h3>
                    <p className="job-role">{job.role}</p>
                    <Chips items={job.stack} />
                  </div>
                  <div className="job-body">
                    <p className="lead">{t(job.summary)}</p>
                    <ul className="points">
                      {job.points.map((point) => (
                        <li key={point}>{t(point)}</li>
                      ))}
                    </ul>
                  </div>
                  <ul className="results">
                    {job.results.map((result) => (
                      <li key={result.label} className={result.tone}>
                        <strong>{result.value}</strong> {t(result.label)}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <h3 className="sub">{t("Education")}</h3>
            <ul className="study">
              {education.map((item) => (
                <li key={item.title} className="tile">
                  <p className="label">{t(item.dates)}</p>
                  <h4>{t(item.title)}</h4>
                  <p>{item.school}</p>
                </li>
              ))}
            </ul>
          </section>

        </div>

        <Philosophy
          label={t("How I work")}
          words={philosophy.words.map(t)}
          smallWords={philosophy.smallWords.map(t)}
          beliefs={philosophy.beliefs.map(({ title, text }) => ({ title: t(title), text: t(text) }))}
        />

        <div className="panels">
          <section id="projects" className="panel">
            <Heading label={t("Projects")} title={t("Four things I built and would show you first.")}>
              {t("The code for all of them is on my GitHub.")}
            </Heading>
            <ul className="projects">
              {projects.map((project) => (
                <li key={project.title} className="reveal">
                  <a className="tile project" href={project.link} {...external}>
                    <div className={`preview ${project.tone}`}>
                      {project.image ? (
                        <Image {...project.image} alt={t(project.image.alt)} />
                      ) : (
                        <div className="code">
                          {project.lines?.map((line) => (
                            <span key={line}>{line}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <h3>
                      {project.title} <span aria-hidden="true">↗</span>
                    </h3>
                    <p>{t(project.text)}</p>
                    <Chips items={project.stack} />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section id="skills" className="panel">
            <Heading label={t("Skills")} title={t("Frontend first, with enough backend to ship the whole thing.")} />
            <ul className="skills">
              {skills.map((group, index) => (
                <li key={group.title} className={`tile corner reveal ${group.tone}`}>
                  <p className="label">0{index + 1}</p>
                  <h3>{t(group.title)}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section id="contact" className="panel contact ember">
            <div>
              <h2>{t("Say hi")}</h2>
              <p className="lead">{t(contact.text)}</p>
              <ul>
                {contact.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} {...external}>
                      <span className="label">{link.label === "Email" ? t("Email") : link.label}</span>
                      <strong>{link.value}</strong>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <SayHi
              email={site.email}
              language={language}
              labels={{
                back: t("Home"),
                today: t("Today"),
                greeting: t("Hey! You made it to the end."),
                ask: t("Tell me your name and leave a note."),
                name: t("Name"),
                namePlaceholder: t("Type your name"),
                note: t("Note"),
                notePlaceholder: t("Type your note"),
                send: t("Send"),
                subject: t("Hello from"),
                sent: t("Your email app should be open with the note filled in. Press send there and it is on its way."),
              }}
            />
          </section>
        </div>
      </main>

      <footer>
        <span>{site.name}</span>
        <LanguageLinks label={t("Language")} />
        <span>
          <a href="https://commons.wikimedia.org/wiki/File:IPhone_15_pro.png" {...external}>
            {t("iPhone photo")}: Ka Kit Pang
          </a>
          {", "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" {...external}>
            CC BY-SA 4.0
          </a>
          , {t("cropped")}
        </span>
        <span>
          © <Year />
        </span>
      </footer>
    </div>
  );
}
