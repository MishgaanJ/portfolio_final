import { techStack } from "../data/techStack.js";

export default function TechStack() {
  return (
    <section id="tech" className="section">
      <h2 className="section__title">Tech Stack</h2>
      <div className="container tech-grid">
        {techStack.map((group) => (
          <div className="card tech" key={group.title}>
            <h3 className="tech__title">{group.title}</h3>
            <div className="chips">
              {group.items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
