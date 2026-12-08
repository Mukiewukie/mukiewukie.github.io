import { Section } from "@/components/Section";
import { ExpandableImage } from "@/components/ExpandableImage";

export default function About() {
  return (
    <div className="page">
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-24 lg:px-8">
        <Section id="about" eyebrow="About" title="What I’m learning by building">
          <div className="space-y-12">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-[var(--muted)]">
                I&apos;m a student in Charlotte interested in electrical engineering,
                robotics, and software. I learn best by doing, whether I&apos;m
                tracing a wiring problem, testing a model helicopter, or making a
                web tool easier to use. I&apos;m still figuring out which parts of
                engineering I enjoy most.
              </p>
              <p className="text-lg leading-relaxed text-[var(--muted)]">
                My first idea usually changes once I start testing it. FRC,
                hackathons, and personal projects have taught me to learn from
                mistakes and ask my teammates for help. I like projects with a
                real purpose, like helping a robotics team understand its wiring
                or helping people find career training.
              </p>
              <p className="text-lg leading-relaxed text-[var(--muted)]">
                At school, I helped start Model UN, Science Olympiad, and
                Envirothon. I&apos;m also an engineering captain on my robotics
                team, and I helped start FRCElectrical.org with students and
                mentors. My favorite part has been working with people who share
                ideas and make room for everyone to help.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-lg border-2 border-[var(--signal)]">
                <ExpandableImage
                  src="/images/DSC_3879.jpg"
                  alt="Robotics project"
                  className="h-72 border-0"
                />
              </div>
              <div className="overflow-hidden rounded-lg border-2 border-[var(--signal)]">
                <ExpandableImage
                  src="/images/K71A1293.jpg"
                  alt="Mukesh and teammates at the FIRST Robotics World Championship"
                  className="h-72 border-0"
                />
              </div>
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl font-semibold">How I like to work</h3>
              <div className="space-y-6">
                <div className="border-l-2 border-[var(--signal)] pl-6">
                  <h4 className="text-lg font-semibold mb-2">Taking it one step at a time</h4>
                  <p className="text-base leading-relaxed text-[var(--muted)]">
                    I break big problems into smaller steps. On a robot, that
                    might mean tracing one circuit. On a website, it might mean
                    asking someone to try one feature. Testing an idea is better
                    than guessing.
                  </p>
                </div>
                <div className="border-l-2 border-[var(--signal)] pl-6">
                  <h4 className="text-lg font-semibold mb-2">Collaboration</h4>
                  <p className="text-base leading-relaxed text-[var(--muted)]">
                    Teamwork works best for me when I listen, ask questions, and
                    share what I know. On robotics and hackathon teams, I try to
                    help where I can and learn from the people around me.
                  </p>
                </div>
                <div className="border-l-2 border-[var(--signal)] pl-6">
                  <h4 className="text-lg font-semibold mb-2">Learning through projects</h4>
                  <p className="text-base leading-relaxed text-[var(--muted)]">
                    I&apos;m still learning something new with every project.
                    FRC, hackathons, and my internship have helped me try new
                    coding tools and work with data. I like using what I learn
                    in a real project.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">Outside of tech</h3>
              <p className="text-lg leading-relaxed text-[var(--muted)]">
                Outside engineering, I enjoy helping in my community and
                learning from people with different experiences. At Diphda
                Medical, I saw how technology can make healthcare more
                affordable. Mentoring FLL and FTC students has shown me how
                encouragement can help someone feel at home in engineering.
              </p>
              <p className="text-lg leading-relaxed text-[var(--muted)]">
                I enjoy art, video editing, and coding. At FRC competitions, I
                trade team shirts. It&apos;s an easy way to meet people, hear
                about their robots, and bring home a few stories. I try to bring
                that same creativity to my projects.
              </p>
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}
