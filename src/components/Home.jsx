import { site } from "../data/site.js";
import { Avatar, Typewriter, socialIcons } from "./ui.jsx";

const angles = [-62, -22, 18, 58];

export default function Home({ go }) {
  return (
    <div className="home">
      <div className="home__text">
        <h1 className="home__name">
          <span>I'M</span> <span className="home__first">{site.firstName.toUpperCase()}</span>
        </h1>
        <p className="tag tag--yellow"><Typewriter words={site.roles} /></p>
        <p className="tag tag--ink">{site.tagline}</p>
        <p className="home__intro">{site.intro}</p>
        <div className="home__actions">
          <button type="button" className="pill" onClick={() => go(1)}>More about me</button>
          <a className="pill pill--ghost" href={site.resumeUrl} target="_blank" rel="noreferrer">Download resume</a>
        </div>
      </div>

      <div className="orbit">
        <div className="orbit__ring" aria-hidden="true" />
        <div className="orbit__photo"><Avatar /></div>
        <ul className="orbit__nodes">
          {site.socials.map(({ id, label, href }, i) => {
            const Icon = socialIcons[id];
            const external = !href.startsWith("mailto:");
            return (
              <li key={id} className="node" style={{ "--a": `${angles[i]}deg` }}>
                <div className="node__fix">
                  <a
                    className="node__icon"
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    <Icon size={17} />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
