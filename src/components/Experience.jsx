import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { experience } from "../data/experience.js";
import { formatDuration, formatRange } from "../utils/duration.js";

const PAGE_SIZE = 4;

function CompanyLogo({ src, name }) {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return (
      <div className="logo logo--fallback" aria-hidden="true">
        {name.trim().charAt(0).toUpperCase()}
      </div>
    );
  }
  return <img className="logo" src={src} alt={`${name} logo`} onError={() => setFailed(true)} />;
}

function ExperienceCard({ job }) {
  return (
    <article className="card exp">
      <CompanyLogo src={job.logo} name={job.company} />
      <div className="exp__body">
        <h3 className="exp__company">{job.company}</h3>
        <p className="exp__meta">
          {job.location}
        </p>

        <h4 className="exp__role">{job.role}</h4>
        <p className="exp__meta">
          {formatRange(job.start, job.end)} · {formatDuration(job.start, job.end)}
        </p>
        <p className="exp__desc">{job.description}</p>

        <div className="chips">
          {job.skills.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Experience() {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(experience.length / PAGE_SIZE));
  const visible = experience.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section id="experience" className="section">
      <h2 className="section__title">Experience</h2>

      <div className="container">
        <div className="exp-list">
          {visible.map((job) => (
            <ExperienceCard key={job.id} job={job} />
          ))}
        </div>

        <div className="pager" role="navigation" aria-label="Experience pages">
          <button
            type="button"
            className="icon-btn icon-btn--ghost"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={14} />
          </button>
          <span className="pager__label">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            className="icon-btn icon-btn--ghost"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
