import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/editorial";

export function EditorialFooter() {
  return (
    <footer className="page-width site-footer" id="contact">
      <div className="footer-main">
        <div>
          <p className="micro accent">Get in touch</p>
          <h2>Let&apos;s talk about<br/>what you&apos;re building.</h2>
        </div>
        <div className="footer-links">
          <a href={"mailto:" + profile.email}>{profile.email}<ArrowUpRight size={18} aria-hidden="true"/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18} aria-hidden="true"/></a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={18} aria-hidden="true"/></a>
        </div>
      </div>
      <div className="footer-bottom"><span>© {profile.name}</span><span>Gurugram, India</span></div>
    </footer>
  );
}
