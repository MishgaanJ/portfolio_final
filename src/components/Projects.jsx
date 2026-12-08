import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, CircleArrowRight, Github } from "lucide-react";
import { projects } from "../data/projects.js";

const AUTOPLAY_MS = 4000; // set to 0 to turn autoplay off

function usePerView() {
  const calc = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
  const [n, setN] = useState(calc);
  useEffect(() => {
    const onResize = () => setN(calc());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return n;
}

function ProjectImage({ src, title }) {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return (
      <div className="project__img project__img--fallback" aria-hidden="true">
        {title.trim().charAt(0).toUpperCase()}
      </div>
    );
  }
  return (
    <img className="project__img" src={src} alt={title} loading="lazy" draggable="false" onError={() => setFailed(true)} />
  );
}

function ProjectCard({ project }) {
  return (
    <article className="card project">
      <ProjectImage src={project.image} title={project.title} />
      <h3 className="project__title" title={project.title}>
        {project.title}
      </h3>
      <p className="project__desc">{project.description}</p>
      <div className="chips">
        {project.tags.map((t) => (
          <span className="chip" key={t}>
            {t}
          </span>
        ))}
      </div>
      <a className="project__link" href={project.url} target="_blank" rel="noreferrer" draggable="false">
        <span>
          <Github size={13} /> View Source
        </span>
        <CircleArrowRight size={14} />
      </a>
    </article>
  );
}

export default function Projects() {
  const perView = usePerView();
  const maxIndex = Math.max(0, projects.length - perView);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef({ active: false, startX: 0, moved: false });

  const current = Math.min(index, maxIndex);
  const progress = maxIndex === 0 ? 1 : current / maxIndex;

  const prev = useCallback(() => setIndex((i) => Math.max(0, Math.min(i, maxIndex) - 1)), [maxIndex]);
  const next = useCallback(() => setIndex((i) => Math.min(maxIndex, Math.min(i, maxIndex) + 1)), [maxIndex]);

  // Autoplay: advances one card, loops back to the start, pauses on hover/focus/drag
  useEffect(() => {
    if (!AUTOPLAY_MS || paused) return;
    const id = setInterval(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, maxIndex]);

  const onPointerDown = (e) => {
    drag.current = { active: true, startX: e.clientX, moved: false };
    setPaused(true);
  };
  const onPointerUp = (e) => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 50) {
      drag.current.moved = true;
      dx < 0 ? next() : prev();
    }
    drag.current.active = false;
  };
  const onClickCapture = (e) => {
    // Swiping over a link shouldn't open it
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <section id="projects" className="section">
      <h2 className="section__title">Projects</h2>

      <div
        className="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div
          className="carousel__viewport"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (drag.current.active = false)}
          onClickCapture={onClickCapture}
        >
          <div
            className="carousel__track"
            style={{ transform: `translateX(-${current * (100 / perView)}%)` }}
          >
            {projects.map((p) => (
              <div className="carousel__slide" style={{ flexBasis: `${100 / perView}%` }} key={p.id}>
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
        </div>

        <div className="carousel__controls">
          <button type="button" className="carousel__arrow" onClick={prev} disabled={current === 0} aria-label="Previous project">
            <ChevronLeft size={16} />
          </button>
          <div className="carousel__progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
            <div
              className="carousel__thumb"
              style={{ width: `${50 + 50 * progress}%` }}
            />
          </div>
          <button type="button" className="carousel__arrow" onClick={next} disabled={current === maxIndex} aria-label="Next project">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
