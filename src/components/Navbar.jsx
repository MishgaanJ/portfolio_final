import { Briefcase, GraduationCap, Home, Moon, Phone, Sun, User } from "lucide-react";
import useActiveSection from "../hooks/useActiveSection.js";
import { site } from "../data/site.js";

const links = [
  { id: "home", label: "Home", Icon: Home },
  { id: "about", label: "About", Icon: User },
  { id: "experience", label: "Experience", Icon: GraduationCap },
  { id: "projects", label: "Projects", Icon: Briefcase },
  { id: "contact", label: "Contact", Icon: Phone },
];
const ids = links.map((l) => l.id);

export default function Navbar({ theme, onToggleTheme }) {
  const active = useActiveSection(ids);

  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Primary">
        <ul className="navbar__links">
          {links.map(({ id, label, Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => go(e, id)}
                className={`navlink ${active === id ? "is-active" : ""}`}
                aria-current={active === id ? "true" : undefined}
              >
                <Icon size={15} />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <a className="btn btn--outline" href={site.resumeUrl} target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
