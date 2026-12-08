import { Section } from "@/components/Section";
import { ExpandableImage } from "@/components/ExpandableImage";
import { experienceHighlights, type Highlight } from "@/data/portfolio";

type ExperienceGroup = {
  title: string;
  items: Highlight[];
};

const experienceGroups = experienceHighlights.reduce<ExperienceGroup[]>((groups, item) => {
  if (item.isParent) {
    groups.push({ title: item.title, items: [] });
  } else {
    const currentGroup = groups[groups.length - 1];
    if (currentGroup) currentGroup.items.push(item);
  }

  return groups;
}, []);

export default function Experience() {
  return (
    <div className="page">
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-24 lg:px-8">
        <Section
          id="experience"
          eyebrow="Experience"
          title="Things I’ve worked on and learned"
        >
          <div className="experience-timeline">
            {experienceGroups.map((group, groupIndex) => (
              <section key={group.title} className="experience-group">
                <div className="experience-heading">
                  <span className="mono">0{groupIndex + 1}</span>
                  <h3>{group.title}</h3>
                </div>
                <div className="experience-items">
                  {group.items.map((item) => (
                    <article key={item.title} className="experience-card">
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                      {item.image ? (
                        <ExpandableImage
                          src={item.image}
                          alt={`${item.title} at a robotics event`}
                          className="mt-5"
                        />
                      ) : null}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Section>
      </main>
    </div>
  );
}
