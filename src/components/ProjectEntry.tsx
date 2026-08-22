import type { ProjectItem } from "@/data/site";
import { MediaFrame } from "@/components/MediaFrame";

type ProjectEntryProps = {
  project: ProjectItem;
};

export function ProjectEntry({ project }: ProjectEntryProps) {
  return (
    <article className="project-card">
      <MediaFrame className="project-media" media={project.media} />
      <div className="project-copy">
        <p className="project-meta">{project.organization} · {project.dates}</p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul>
          {project.outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
        <p className="project-tech">{project.technologies.join(" · ")}</p>
      </div>
    </article>
  );
}
