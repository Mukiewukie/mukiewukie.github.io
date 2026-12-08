import { TransitionLink } from "@/components/SiteShell";
import { Section } from "@/components/Section";

const problems = [
  {
    title: "Helping robot teams find clear instructions",
    description:
      "I know how frustrating it can be to look for an answer while wiring a robot. I helped build FRCElectrical.org with students and mentors to make those answers easier to find. The free site has lessons, wiring guides, tool suggestions, and resources for teachers. Our goal is to help teams find what they need and get back to building.",
  },
  {
    title: "Helping students find more opportunities",
    description:
      "It can be hard to get started if you don’t know what opportunities are available. I helped start Science Olympiad and Envirothon at my school. I also worked on a Charlotte project that brings together information about jobs, training, and transportation. I want to help more people find a good place to start.",
  },
  {
    title: "Learning by researching and testing",
    description:
      "Some questions need more than a quick search. At Qualizeal, I worked with EEG data and helped test a model that sorted it into emotional states. In Science Olympiad, my teammates and I built and retested our designs. I also worked on a space-data project to look for unusual patterns in seismic signals. These projects taught me to check my assumptions, test carefully, and make changes when the results don’t match what I expected.",
  },
  {
    title: "Making lots of information easier to use",
    description:
      "I’ve worked on tools that help people sort through information. The Workforce Mobility Navigator puts local jobs, training, and transportation in one place. Aid Compass helps people find disaster aid and keep track of next steps. FileAtlas helps people search and organize files. These projects taught me to think about what people need to find first.",
  },
];

export default function Problems() {
  return (
    <div className="page">
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-24 lg:px-8">
        <Section id="problems" eyebrow="What I’m exploring" title="Projects start with a problem">
          <p className="max-w-3xl text-lg leading-8 text-[var(--muted)]">
            I&apos;m still learning how to turn ideas into useful things. I keep
            coming back to a few questions: How can more students try STEM? How
            can robot teams find clear instructions? What can we learn from
            careful research?
          </p>
        </Section>

        <div className="grid gap-6 md:grid-cols-2">
          {problems.map((problem, index) => (
            <article key={problem.title} className="border border-[var(--line)] p-6 sm:p-8">
              <p className="mono text-xs uppercase tracking-[0.16em] text-[var(--signal)]">
                Problem 0{index + 1}
              </p>
              <h3 className="display mt-4 text-2xl font-bold">{problem.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-[var(--muted)]">{problem.description}</p>
            </article>
          ))}
        </div>

        <p className="text-sm text-[var(--muted)]">
          Want to see the projects behind these examples?{" "}
          <TransitionLink
            href="/projects"
            className="font-semibold underline decoration-[var(--signal)] decoration-2 underline-offset-4"
          >
            Browse my projects ↗
          </TransitionLink>
        </p>
      </main>
    </div>
  );
}
