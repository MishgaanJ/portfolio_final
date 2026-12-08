import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "../data/site.js";

function Behance({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8.5 11.2c1.1-.5 1.7-1.4 1.7-2.7C10.2 6.2 8.7 5 6.2 5H0v14h6.6c2.7 0 4.6-1.4 4.6-3.8 0-1.7-.9-3.2-2.7-4zM3 7.4h2.8c1.2 0 1.8.5 1.8 1.5s-.7 1.5-1.8 1.5H3zm3.1 9.2H3v-3.2h3.1c1.3 0 2 .6 2 1.6s-.7 1.6-2 1.6zM15.6 8h6.3V6.500h-6.3zm3.4 2c-2.8 0-4.600 1.9-4.600 4.5s1.800 4.5 4.800 4.5c2.2 0 3.7-1 4.2-2.8h-2.2c-.3.600-.9 1-2 1-1.400 0-2.2-.8-2.300-2.2H24v-.6c0-2.600-1.700-4.400-5-4.400zm-2.2 3.600c.2-1.200 1-1.9 2.2-1.9s1.9.7 2.1 1.9z"/>
    </svg>
  );
}

const icons = { github: Github, linkedin: Linkedin, behance: Behance, email: Mail };

export default function Hero() {
  return (
    <section id="home" className="section hero">
      <h1 className="hero__name">{site.name}</h1>
      <p className="hero__role">{site.role}</p>
      <div className="hero__socials">
        {site.socials.map(({ id, label, href }) => {
          const Icon = icons[id];
          const external = !href.startsWith("mailto:");
          return (
            <a
              key={id}
              href={href}
              className="social"
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <Icon size={15} />
            </a>
          );
        })}
      </div>
    </section>
  );
}
