import { ArrowDown, ArrowUp } from "lucide-react";
import { Avatar } from "./ui.jsx";

export default function Sidebar({ pages, index, go }) {
  const last = pages.length - 1;
  return (
    <aside className="sidebar">
      <button type="button" className="sidebar__top" onClick={() => go(0)} aria-label="Go to home">
        <Avatar />
      </button>
      <nav className="sidebar__nav" aria-label="Primary">
        <button type="button" className="step" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous page">
          <ArrowUp size={16} />
        </button>
        <ul>
          {pages.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                className={`navitem ${i === index ? "is-active" : ""}`}
                onClick={() => go(i)}
                aria-current={i === index ? "page" : undefined}
              >
                {p.label}
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="step" onClick={() => go(index + 1)} disabled={index === last} aria-label="Next page">
          <ArrowDown size={16} />
        </button>
      </nav>
    </aside>
  );
}
