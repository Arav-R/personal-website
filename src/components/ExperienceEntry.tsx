import type { ExperienceItem } from "@/data/site";
import { MediaFrame } from "@/components/MediaFrame";

type ExperienceEntryProps = {
  experience: ExperienceItem;
};

export function ExperienceEntry({ experience }: ExperienceEntryProps) {
  return (
    <article className="experience-card">
      <div
        className={`experience-visual${experience.additionalMedia?.length ? " experience-gallery" : ""}`}
      >
        <MediaFrame className="experience-media" media={experience.media} />
        {experience.additionalMedia?.map((media) => (
          <MediaFrame
            className="experience-media"
            key={media.src ?? media.placeholder}
            media={media}
          />
        ))}
      </div>
      <div className="experience-copy">
        <div className="experience-topline">
          <p className="experience-category">{experience.category}</p>
          <p>{experience.dates}</p>
        </div>
        <h3>{experience.organization}</h3>
        <p className="experience-role">{experience.role}</p>
        <p className="experience-summary">{experience.summary}</p>
        {experience.outcomes.length > 0 ? (
          <ul>
            {experience.outcomes.slice(0, 2).map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        ) : null}
        <p className="experience-tech">{experience.technologies.join(" · ")}</p>
        <p className="experience-location">{experience.location}</p>
      </div>
    </article>
  );
}
