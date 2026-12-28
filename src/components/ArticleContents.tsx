"use client";

import { useEffect, useRef, useState } from "react";
import s from "./ArticleContents.module.css";

type Topic = { id: string; title: string };

export function ArticleContents({ sections, stack }: { sections: Topic[]; stack: string[] }) {
  const [active, setActive] = useState(sections[0].id);
  const list = useRef<HTMLElement>(null);

  useEffect(() => {
    const topics = sections.map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerWidth <= 850 ? 100 : 68;
      let current = topics[0];
      for (const topic of topics) {
        if (topic.getBoundingClientRect().top > line) break;
        current = topic;
      }
      // Short sections at the foot of the page may never reach the reading line.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = topics.at(-1) ?? current;
      }
      if (current) setActive(current.id);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    const observer = new ResizeObserver(schedule);
    topics.forEach(topic => observer.observe(topic));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [sections]);

  useEffect(() => {
    const nav = list.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!nav || !link || !nav.clientHeight) return;
    const top = link.offsetTop;
    if (top < nav.scrollTop || top + link.offsetHeight > nav.scrollTop + nav.clientHeight) {
      nav.scrollTop = top - nav.clientHeight / 2;
    }
  }, [active]);

  return (
    <aside className={s.sidebar}>
      <div className={s.title}>In this article</div>
      <nav ref={list} aria-label="Case study contents">
        {sections.map(({ id, title }) => (
          <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>{title}</a>
        ))}
      </nav>
      <select aria-label="Jump to section" value={active} onChange={e => { window.location.hash = e.target.value; }}>
        {sections.map(({ id, title }) => <option value={id} key={id}>{title}</option>)}
      </select>
      <div className={s.tech}><div className={s.title}>Technology</div>{stack.join(" · ")}</div>
    </aside>
  );
}
