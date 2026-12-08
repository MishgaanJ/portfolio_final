import { Brain, Code, Users } from "lucide-react";
import { site } from "../data/site.js";
import { PageTitle } from "./ui.jsx";

const icons = { ai: Brain, web: Code, lead: Users };

const facts = [
  { value: "3", label: "Areas at atomcamp: Community, Learning, Engineering" },
  { value: "3.89", label: "BS Software Engineering CGPA" },
  { value: "100+", label: "Registrations for a GDGoC women in tech event" },
  { value: "AI", label: "Enterprise, education, and public sector focus" },
];

export default function About() {
  return (
    <>
      <PageTitle>About me</PageTitle>
      <p className="lead">
        I'm <strong>{site.name}</strong>, an AI and technology professional working across delivery, training, and coordination.
      </p>
      <p className="body">{site.about}</p>

      <div className="about__cols">
        <section>
          <h3 className="tag tag--yellow">What I work on</h3>
          <ul className="services">
            {site.services.map(({ icon, title, text }) => {
              const Icon = icons[icon];
              return (
                <li key={title} className="service">
                  <span className="service__icon"><Icon size={22} /></span>
                  <div>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section>
          <h3 className="tag tag--yellow">A few highlights</h3>
          <ul className="facts facts--updated">
            {facts.map((f) => (
              <li key={f.label} className="fact">
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
