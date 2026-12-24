import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";
import { HeroScene } from "@/components/HeroScene";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { SocialLinks } from "@/components/SocialLinks";
import { Tilt } from "@/components/Tilt";
import { Year } from "@/components/Year";
import { contact, education, experience, projects, site, technologies } from "@/content";

const external = { target: "_blank", rel: "noopener" };

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section id="home" className="hero">
          <HeroScene />
          <div className="hero-text">
            <p className="hello">Hey 👋</p>
            <h1>I&apos;m Kabeer Chaturvedi</h1>
            <p className="welcome">Welcome to my website</p>
            <SocialLinks />
          </div>
        </section>

        <section id="about" className="band">
          <h2>About me</h2>
          <div className="about">
            <Image
              className="portrait reveal"
              src="/images/kabeer-chaturvedi.jpg"
              alt="Kabeer Chaturvedi at the Gateway of India"
              width={800}
              height={800}
            />
            <div>
              <h3>My experience</h3>
              <ol className="timeline">
                {experience.map((job) => (
                  <li key={job.company} className="reveal">
                    <h4>
                      {job.role}, {job.company}
                    </h4>
                    <p className="dates">{job.dates}</p>
                    {job.points.map((point) => (
                      <p key={point}>{point}</p>
                    ))}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <h3>My education</h3>
          <ol className="education">
            {education.map((item) => (
              <li key={item.degree} className="reveal">
                <h4>
                  {item.degree}, {item.school}
                </h4>
                <p className="dates">{item.dates}</p>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="lang" className="band blush">
          <h2>Frameworks &amp; languages</h2>
          <ul className="tiles">
            {technologies.map((tech) => (
              <li key={tech.name} className="reveal">
                <div className="tile">
                  <Image src={`/images/logos/${tech.logo}`} alt="" width={120} height={72} />
                  {tech.name}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="band">
          <h2>Projects</h2>
          {projects.map((project) => (
            <article key={project.title} className="project">
              <Tilt>
                <Image {...project.image} alt={project.image.alt} />
              </Tilt>
              <div className="reveal">
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <p className="stack">
                  <strong>The technologies used:</strong> {project.stack.join(", ")}
                </p>
                {project.link && (
                  <a className="button" href={project.link} {...external}>
                    Link for the project
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>

        <section id="contact" className="band crimson">
          <h2>Contact me</h2>
          <div className="contact">
            <div>
              {contact.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="actions">
              <a className="button light" href={`mailto:${site.email}`}>
                Mail me!
              </a>
              <a className="button outline" href={site.cv} {...external}>
                Download my CV
              </a>
              <SocialLinks />
            </div>
          </div>
        </section>
      </main>

      <footer>
        Copyright © {site.name} <Year />
      </footer>

      <a className="whatsapp" href={site.whatsapp} aria-label="WhatsApp" {...external}>
        <Icon icon={faWhatsapp} />
      </a>
    </>
  );
}
