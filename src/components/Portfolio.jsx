import { useState } from "react";
import { ExternalLink, Sparkles } from "lucide-react";
import { projects } from "../data/projects.js";
import { PageTitle } from "./ui.jsx";

const filters = ["All", ...new Set(projects.map((p) => p.category))];

function Shot({ src, title }) {
  const [failed, setFailed] = useState(!src);
  return failed ? (
    <div className="card__img card__img--fallback" aria-hidden="true">{title.trim().charAt(0)}</div>
  ) : (
    <img className="card__img" src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <PageTitle>Selected Work</PageTitle>
      <p className="portfolio-intro">
        A selection of professional programs, enterprise AI work, training initiatives, and earlier development projects.
        Some entries describe programs I coordinate or contribute to rather than standalone software products.
      </p>
      <div className="tabs" role="tablist" aria-label="Filter work">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={`tab ${filter === f ? "is-active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="grid" key={filter}>
        {shown.map((p, i) => (
          <li key={p.id} className="card" style={{ "--d": `${i * 70}ms` }}>
            <Shot src={p.image} title={p.title} />
            <div className="card__body">
              <div className="work-card__meta">
                <span className="work-card__category">{p.category}</span>
                {p.status && <span className="work-card__status">{p.status}</span>}
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="chips">
                {p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
              {p.url ? (
                <a className="card__link" href={p.url} target="_blank" rel="noreferrer">
                  <ExternalLink size={14} /> {p.linkLabel || "View details"}
                </a>
              ) : (
                <span className="card__link card__link--static">
                  <Sparkles size={14} /> {p.linkLabel || "Professional experience"}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
