"use client";

import { useState } from "react";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Section } from "@/components/Section";
import { contactLinks, experienceHighlights, projects } from "@/data/portfolio";

const tabs = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function PortfolioTabs() {
  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);

  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6 shadow-[var(--shadow)]">
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeTab === tab.id
                ? "bg-[var(--forest)] text-white"
                : "border border-[var(--line)] text-[var(--ink)] hover:border-[var(--forest)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {activeTab === "about" ? (
          <Section id="about" eyebrow="About" title="What I’ve been learning">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6">
                <h3 className="text-xl font-semibold">What I do</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  I learn about electrical systems, robots, and software by
                  building things and seeing how they work.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6">
                <h3 className="text-xl font-semibold">Current focus</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Lately, I’ve been working on robot controls and getting better
                  at sharing ideas with teammates.
                </p>
              </div>
            </div>
          </Section>
        ) : null}

        {activeTab === "projects" ? (
          <Section id="projects" eyebrow="Projects" title="Selected work">
            <ProjectGallery projects={projects} />
          </Section>
        ) : null}

        {activeTab === "experience" ? (
          <Section
            id="experience"
            eyebrow="Robotics / Engineering Experience"
            title="Things I’ve gotten to try"
          >
            <div className="grid gap-6 md:grid-cols-3">
              {experienceHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--line)] bg-[var(--panel)] p-6"
                >
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Section>
        ) : null}

        {activeTab === "contact" ? (
          <Section id="contact" eyebrow="Contact" title="Let’s talk about what we can build">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg2)] p-8">
              <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">
                I like robotics, electronics, and working through ideas with
                other people. If you’re building something and want to talk,
                get in touch.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition hover:border-[var(--forest)]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Section>
        ) : null}
      </div>
    </div>
  );
}
