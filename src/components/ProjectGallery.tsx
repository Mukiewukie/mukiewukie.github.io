import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ExpandableImage } from "@/components/ExpandableImage";

export function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <div>
      {projects.map((project) => {
        const projectId = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

        return (
          <article key={project.title} className="cs" id={projectId}>
            <div className="cs-meta">
              <h3>{project.title}</h3>
              <div className="chips">
                {project.stack.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="cs-body">
              <p>{project.description}</p>
              {project.preview && project.website ? (
                <div className="frame">
                  <div className="frame-bar">
                    <i />
                    <i />
                    <i />
                    <span>{project.website.replace(/^https?:\/\//, "")}</span>
                  </div>
                  <iframe
                    src={project.website}
                    title={`${project.title} website preview`}
                    loading="lazy"
                  />
                </div>
              ) : project.image ? (
                <div className="frame">
                  <ExpandableImage
                    src={project.image}
                    alt={`${project.title} project image`}
                    className="aspect-[16/9]"
                  />
                </div>
              ) : null}
              <div className="xl">
                {project.website ? (
                  <Link href={project.website}>
                    Visit website <span aria-hidden="true">↗</span>
                  </Link>
                ) : null}
                {project.chiefDelphi ? (
                  <Link href={project.chiefDelphi}>
                    Read our Chief Delphi introduction{" "}
                    <span aria-hidden="true">↗</span>
                  </Link>
                ) : null}
                {project.link ? (
                  <Link href={project.link}>
                    View project <span aria-hidden="true">↗</span>
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
