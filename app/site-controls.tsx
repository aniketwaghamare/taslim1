"use client";

import { useEffect, useState, type FormEvent } from "react";

const projectTypes = [
  "Residential interiors",
  "Commercial interiors",
  "Architecture",
  "uPVC windows / glazing",
  "Partitions / ceilings / carpentry",
  "Railings / demolition",
  "Other",
];

const navigation = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav({ whatsappUrl }: { whatsappUrl: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="menu"
        aria-label="Toggle navigation"
        aria-controls="site-nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      <nav
        id="site-nav"
        aria-label="Main navigation"
        className={open ? "open" : undefined}
      >
        {navigation.map(({ href, label }) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          className="nav-cta"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Let&apos;s talk ↗
        </a>
      </nav>
    </>
  );
}

export function EnquiryForm({ whatsappUrl }: { whatsappUrl: string }) {
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  function handleEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const phone = String(fields.get("phone") ?? "").trim();
    const project = String(fields.get("project") ?? "");
    const details = String(fields.get("details") ?? "").trim();

    if (!name || !phone) {
      setError("Enter your name and phone number.");
      return;
    }

    setError("");
    const url = new URL(whatsappUrl);
    url.searchParams.set(
      "text",
      [
        "Hello Glassa Decor, I'd like to enquire about a project.",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Project: ${project}`,
        `Details: ${details || "Please contact me."}`,
      ].join("\n"),
    );
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleEnquiry}>
      <fieldset disabled={!ready}>
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          maxLength={100}
          required
        />
        <label htmlFor="phone">Phone number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={20}
          required
        />
        <label htmlFor="project-type">Project type</label>
        <select id="project-type" name="project">
          {projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        <label htmlFor="project-details">Tell us about your project</label>
        <textarea
          id="project-details"
          name="details"
          rows={3}
          maxLength={1000}
          placeholder="Location, requirements, approximate timeline…"
        />
        <button className="btn gold" type="submit">
          Open enquiry in WhatsApp ↗
        </button>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <small>Review and send your enquiry in WhatsApp.</small>
      </fieldset>
    </form>
  );
}
