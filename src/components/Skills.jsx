import { techStack } from "../data/techStack.js";
import { PageTitle } from "./ui.jsx";

export default function Skills() {
  let n = 0;
  return (
    <>
      <PageTitle>Skills</PageTitle>
      <div className="skills">
        {techStack.map((g) => (
          <section key={g.title}>
            <h3 className="tag tag--yellow">{g.title}</h3>
            <ul className="chips chips--ink">
              {g.items.map((item) => (
                <li className="chip" key={item} style={{ "--d": `${300 + n++ * 22}ms` }}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
