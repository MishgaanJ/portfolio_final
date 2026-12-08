import { useState } from "react";
import { Phone } from "lucide-react";
import { site } from "../data/site.js";
import { sendContactMessage } from "../services/contact.js";
import { PageTitle, socialIcons } from "./ui.jsx";

const empty = { name: "", email: "", message: "" };
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.email.trim()) e.email = "Enter your email.";
  else if (!emailOk(v.email)) e.email = "Enter a valid email address.";
  if (!v.message.trim()) e.message = "Write a message.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    if (status === "sent" || status === "error") setStatus("idle");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      await sendContactMessage(values);
      setValues(empty);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const rows = [
    ...site.socials.map(({ id, label, href }) => ({
      id, Icon: socialIcons[id], href,
      label: id === "email" ? site.email : label,
    })),
    { id: "phone", Icon: Phone, href: `tel:${site.phone.replace(/\s/g, "")}`, label: site.phone },
  ];

  return (
    <>
      <PageTitle>Contact</PageTitle>
      <div className="contact">
        <ul className="reach">
          {rows.map(({ id, Icon, href, label }) => (
            <li key={id}>
              <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                <span className="reach__icon"><Icon size={16} /></span>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <form className="form" onSubmit={onSubmit} noValidate>
          {[
            { name: "name", label: "Name", type: "text", autoComplete: "name" },
            { name: "email", label: "Email", type: "email", autoComplete: "email" },
          ].map((f) => (
            <div className="field" key={f.name}>
              <label htmlFor={f.name}>{f.label}</label>
              <input
                id={f.name} name={f.name} type={f.type} autoComplete={f.autoComplete}
                value={values[f.name]} onChange={onChange}
                aria-invalid={Boolean(errors[f.name])}
                aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
              />
              {errors[f.name] && <p className="field__error" id={`${f.name}-error`}>{errors[f.name]}</p>}
            </div>
          ))}
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message" name="message" rows={4} value={values.message} onChange={onChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && <p className="field__error" id="message-error">{errors.message}</p>}
          </div>
          <button type="submit" className="pill pill--yellow" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="form__status" role="status" aria-live="polite">
            {status === "sent" && "Message sent. Thanks for reaching out."}
            {status === "error" && "Couldn't send your message. Try again in a moment."}
          </p>
        </form>
      </div>
    </>
  );
}
