import { useCallback, useEffect, useRef, useState } from "react";
import { Briefcase, FileText, FolderOpen, Home as HomeIcon, Mail, User } from "lucide-react";
import Sidebar from "./components/Sidebar.jsx";
import DotNav from "./components/DotNav.jsx";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Resume from "./components/Resume.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";

const pages = [
  { id: "home", label: "Home", Icon: HomeIcon, View: Home },
  { id: "about", label: "About me", Icon: User, View: About },
  { id: "resume", label: "Resume", Icon: FileText, View: Resume },
  { id: "portfolio", label: "Portfolio", Icon: FolderOpen, View: Portfolio },
  { id: "skills", label: "Skills", Icon: Briefcase, View: Skills },
  { id: "contact", label: "Contact", Icon: Mail, View: Contact },
];

const fromHash = () => Math.max(0, pages.findIndex((p) => `#${p.id}` === window.location.hash));

export default function App() {
  const [index, setIndex] = useState(fromHash);
  const dir = useRef("down");

  const go = useCallback((next) => {
    setIndex((cur) => {
      const n = Math.min(pages.length - 1, Math.max(0, next));
      if (n !== cur) dir.current = n > cur ? "down" : "up";
      return n;
    });
  }, []);

  useEffect(() => {
    history.replaceState(null, "", `#${pages[index].id}`);
    document.title = `${pages[index].label === "Home" ? "" : pages[index].label + " | "}Mishgaan Jamal`;
  }, [index]);

  useEffect(() => {
    const onKey = (e) => {
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") go(index + 1);
      if (e.key === "ArrowUp" || e.key === "PageUp") go(index - 1);
    };
    const onHash = () => setIndex(fromHash());
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, [index, go]);

  const { id, View } = pages[index];

  return (
    <div className="app">
      <Sidebar pages={pages} index={index} go={go} />
      <main className={`stage stage--${id}`}>
        <div className="page" key={id} data-dir={dir.current}>
          <View go={go} />
        </div>
        <DotNav pages={pages} index={index} go={go} />
      </main>
    </div>
  );
}
