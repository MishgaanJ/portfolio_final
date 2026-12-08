import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { education } from "../data/education.js";
import { experience } from "../data/experience.js";
import { formatDuration, formatRange } from "../utils/duration.js";
import { PageTitle } from "./ui.jsx";

function Entry({ range, title, place, text, detail, delay }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={`entry ${open ? "is-open" : ""}`} style={{ "--d": `${delay}ms` }}>
      <p className="entry__range">{range}</p>
      <h4 className="entry__title">{title}</h4>
      <p className="entry__place">{place}</p>
      {text && <p className="entry__text">{text}</p>}
      {detail && (
        <>
          <div className="entry__more"><p>{detail}</p></div>
          <button type="button" className="entry__toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? "Show less" : "Read more"} <ChevronDown size={13} />
          </button>
        </>
      )}
    </li>
  );
}

export default function Resume() {
  return (
    <>
      <PageTitle>Resume</PageTitle>
      <div className="tree">
        <section className="branch">
          <h3 className="tag tag--yellow">Education</h3>
          <ul className="entries">
            {education.map((e, i) => (
              <Entry key={e.id} range={formatRange(e.start, e.end)} title={e.title} place={e.place} text={e.note} delay={300 + i * 110} />
            ))}
          </ul>
        </section>

        <section className="branch">
          <h3 className="tag tag--yellow">Experience</h3>
          <ul className="entries">
            {experience.map((j, i) => (
              <Entry
                key={j.id}
                range={`${formatRange(j.start, j.end)} · ${formatDuration(j.start, j.end)}`}
                title={j.role}
                place={j.company}
                text={j.summary}
                detail={j.description}
                delay={600 + i * 110}
              />
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
