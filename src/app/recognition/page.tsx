import { Section } from "@/components/Section";
import { awards } from "@/data/portfolio";

const awardGroups = [
  "Robotics",
  "Science Olympiad",
  "Science Fair and Programming",
  "Club Competitions",
  "Technical Recognition",
];

export default function Recognition() {
  return (
    <div className="page">
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-24 lg:px-8">
        <Section
          id="recognition"
          eyebrow="Recognition"
          title="Awards and honors"
        >
          <div className="recognition-grid">
            {awardGroups.map((group, groupIndex) => {
              const groupAwards = awards.filter((award) => award.group === group);

              return (
                <section key={group} className="recognition-group">
                  <div className="recognition-heading">
                    <div>
                      <span className="mono">0{groupIndex + 1}</span>
                      <h3>{group}</h3>
                    </div>
                    <span className="recognition-count">{groupAwards.length}</span>
                  </div>
                  <div className="recognition-items">
                    {groupAwards.map((award) => (
                      <article key={award.title} className="recognition-card">
                        <p className="recognition-category">{award.category}</p>
                        <h4>{award.title}</h4>
                        {award.description ? (
                          <p>{award.description}</p>
                        ) : null}
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </Section>
      </main>
    </div>
  );
}
