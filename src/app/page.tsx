import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";
import { EmailSimulation } from "@/components/EmailSimulation";
import { SystemDiagram } from "@/components/SystemDiagram";
import { caseStudies, certifications, learningProjects, profile } from "@/data/editorial";

export default function Home() {
  return (
    <main id="main-content" className="page-width">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="micro hero-kicker">Software Engineer <span>·</span> {profile.location}</p>
          <h1 id="hero-title">Engineering<br/><em>intelligent</em> systems.</h1>
          <p className="hero-intro">{profile.introduction}</p>
          <a href="#skills" className="hero-credentials">
            <Award size={30} strokeWidth={1.5} aria-hidden="true" />
            <span>
              <strong>{certifications.filter(cert => cert.startsWith("Salesforce")).length} Salesforce certifications</strong>
              {certifications.find(cert => cert.startsWith("Claude"))}
            </span>
            <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-actions">
            <Link className="button button-primary" href="#projects">Explore my work</Link>
            <Link className="underline-link" href="/lab">Visit the lab <ArrowUpRight size={19} aria-hidden="true"/></Link>
          </div>
          <p className="hero-current">Currently at <strong>{profile.employer}</strong></p>
        </div>
        <EmailSimulation/>
      </section>

      <section id="projects" className="section selected-work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <p>A closer look at the problems, systems and decisions behind my work.</p>
        </div>
        {caseStudies.map((study) => (
          <article className="work-row" key={study.slug}>
            <div className="work-copy">
              <p className="micro accent">{study.category} · Case study</p>
              <h3><Link href={"/work/" + study.slug}>{study.title}</Link></h3>
              <p>{study.summary}</p>
              <Link className="underline-link" href={"/work/" + study.slug}>Read case study <ArrowUpRight size={17} aria-hidden="true"/></Link>
            </div>
            <div className="work-visual"><SystemDiagram kind={study.kind}/></div>
          </article>
        ))}
      </section>

      <section id="notes" className="section notes-section" aria-labelledby="notes-title">
        <div className="section-heading">
          <h2 id="notes-title">Notes & experiments</h2>
          <p>Open-source study notes and hands-on engineering projects.</p>
        </div>
        <div className="notes-list">
          {learningProjects.map((item) => (
            <article key={item.url} className="note-row">
              <div><p className="micro accent">{item.label}</p><h3><a href={item.url} target="_blank" rel="noreferrer">{item.title}</a></h3><p>{item.description}</p></div>
              <a className="note-link" href={item.url} target="_blank" rel="noreferrer" aria-label={"Open " + item.title + " on GitHub"}><ArrowUpRight size={25} aria-hidden="true"/></a>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section about-section" aria-labelledby="about-title">
        <div className="about-profile">
          <div className="about-image"><Image src={profile.avatar} alt={profile.name} width={480} height={480} sizes="(max-width: 700px) 180px, 260px" /></div>
          <div>
            <p className="micro accent">About</p>
            <h2 id="about-title">I&apos;m Deepak.</h2>
            <p>{profile.bio}</p>
            <a className="underline-link" href={profile.linkedin} target="_blank" rel="noreferrer">View my LinkedIn profile <ArrowUpRight size={16} aria-hidden="true"/></a>
          </div>
        </div>
        <div className="about-details" id="experience">
          <div>
            <h3>Experience</h3>
            <div className="timeline-entry"><span className="micro">Jun 2025 — Present</span><h4>Application Developer</h4><p>Wakencode Technologies · Salesforce, backend systems and integration.</p></div>
            <div className="timeline-entry"><span className="micro">Dec 2024 — May 2025</span><h4>Software Trainee</h4><p>Wakencode Technologies · Apex, automation and Lightning Web Components.</p></div>
            <h3 className="education-title">Education</h3>
            <p>B.Tech, Computer Science · Gurugram University</p>
            <p>Diploma, Robotics and Automation · Shri Vishwakarma Skill University</p>
          </div>
          <div id="skills">
            <h3>Credentials</h3>
            <ul className="credentials-list">{certifications.map((cert) => <li key={cert}>{cert}</li>)}</ul>
            <a href={profile.linkedin + "details/certifications/"} className="underline-link" target="_blank" rel="noreferrer">View credentials on LinkedIn <ArrowUpRight size={16} aria-hidden="true"/></a>
          </div>
        </div>
      </section>
    </main>
  );
}
