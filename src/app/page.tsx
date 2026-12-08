import Image from "next/image";
import { PixelAvatar } from "@/components/PixelAvatar";
import { TransitionLink } from "@/components/SiteShell";

const status = [
  { label: "focus", value: "Electrical Engineering" },
  { label: "interests", value: "Robotics, PCB design, embedded systems" },
  { label: "featured", value: "FRCElectrical.org" },
  { label: "skills", value: "Python, Next.js, AutoCAD, control systems" },
  { label: "now", value: "Looking for internships and projects to build" },
];

export default function Home() {
  return (
    <div className="page">
      <div className="wrap">
        <section className="hero">
          <div className="hero-text">
            <p className="kicker">High school senior · Class of 2027 · Charlotte, NC</p>
            <h1>
              Learning by <span className="text-[var(--signal)]">building.</span>
            </h1>
            <p className="tag">Mukesh Ramanathan</p>
            <p className="lead">
              I&apos;m a senior in Charlotte who learns best by building things,
              testing them, and seeing what works. I&apos;m interested in
              electrical engineering, robotics, and software, especially projects
              that help people solve real problems.
            </p>
            <div className="cta">
              <TransitionLink href="/projects" className="btn">
                See my projects
              </TransitionLink>
              <TransitionLink href="/experience" className="btn ghost">
                Experience
              </TransitionLink>
              <a href="#contact" className="btn ghost">
                Let&apos;s connect
              </a>
            </div>
          </div>
          <div className="bench">
            <div className="stage">
              <PixelAvatar size={152} />
            </div>
            <div>
              <dl className="status">
                {status.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </div>

      <main id="home" className="wrap">
        <section className="sec">
          <div className="feat">
            <div>
              <p className="eyebrow">Featured project</p>
              <h2>Helping robot teams learn about electrical systems.</h2>
            </div>
            <div>
              <p>
                I helped build FRCElectrical.org with students and mentors.
                It&apos;s a free site with control-system lessons, wiring guides,
                tool and parts suggestions, and resources for teachers. I help
                update it and learn from feedback from the teams who use it.
              </p>
              <p>
                <TransitionLink
                  href="https://www.chiefdelphi.com/t/introducing-frcelectrical-org-ai-free-high-quality-open-source-electrical-knowledge/522889"
                  className="ulink"
                >
                  Read our introduction on Chief Delphi ↗
                </TransitionLink>
              </p>
              <p>
                <TransitionLink href="/projects" className="ulink">
                  See the full project index ↗
                </TransitionLink>
              </p>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="cols">
            <div>
              <h3>Robotics at the world championship</h3>
              <p>
                Driving for YETI 3506 at the FIRST Robotics World Championship
                was one of my favorite parts of the season. Our alliance won
                the Hopper Division. I learned how much trust and clear
                communication matter during a match.
              </p>
            </div>
            <div>
              <h3>Problems I want to work on</h3>
              <p>
                I want more students to get a chance to try STEM, and I want to
                make robot wiring easier to understand. I&apos;m also interested
                in using data to answer questions.{" "}
                <TransitionLink href="/problems" className="ulink">
                  See the projects ↗
                </TransitionLink>
              </p>
            </div>
            <div>
              <h3>What I want to work on</h3>
              <p>
                I&apos;d like to work with people who make STEM more welcoming,
                explain engineering, or use research to solve real problems.
                I&apos;m still figuring out which area fits me best, and I&apos;m
                excited to learn from people already doing the work.
              </p>
            </div>
          </div>
        </section>

        <section className="sec photo-feature" aria-labelledby="competition-photo-title">
          <h2 id="competition-photo-title">At a robotics competition</h2>
          <figure>
            <div className="photo">
              <Image
                src="/images/1774531076220.jpg"
                alt="Mukesh at a FIRST Robotics Competition event"
                fill
                sizes="(max-width: 768px) 100vw, 40rem"
                style={{ objectFit: "cover", objectPosition: "center 25%" }}
              />
            </div>
            <figcaption>The people behind the robot</figcaption>
          </figure>
        </section>
      </main>
    </div>
  );
}
