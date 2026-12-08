import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Behance has no lucide icon, so a "Bē" wordmark stands in
export function Behance() {
  return <span className="be" aria-hidden="true">Bē</span>;
}
export const socialIcons = { github: Github, linkedin: Linkedin, behance: Behance, email: Mail };

export function PageTitle({ children }) {
  return (
    <h2 className="title">
      <span className="title__line" aria-hidden="true" />
      <span className="title__text">{children}</span>
    </h2>
  );
}

export function Avatar({ className = "" }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`avatar avatar--fallback ${className}`} aria-hidden="true">MJ</div>
  ) : (
    <img className={`avatar ${className}`} src="/avatar.png" alt="Mishgaan Jamal" onError={() => setFailed(true)} />
  );
}

export function CountUp({ to, prefix = "", duration = 1400 }) {
  const [n, setN] = useState(reducedMotion() ? to : 0);
  useEffect(() => {
    if (reducedMotion()) return;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return <>{prefix}{n}</>;
}

export function Typewriter({ words }) {
  const [text, setText] = useState(reducedMotion() ? words[0] : "");
  useEffect(() => {
    if (reducedMotion()) return;
    let w = 0, i = 0, del = false, id;
    const step = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setText(word.slice(0, i));
      let wait = del ? 40 : 85;
      if (!del && i === word.length) { del = true; wait = 1500; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
      id = setTimeout(step, wait);
    };
    id = setTimeout(step, 600);
    return () => clearTimeout(id);
  }, [words]);
  return (
    <span aria-label={words.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
