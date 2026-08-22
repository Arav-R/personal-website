import type { FeaturedSystem as FeaturedSystemType } from "@/data/site";
import { MediaFrame } from "@/components/MediaFrame";

type FeaturedSystemProps = {
  system: FeaturedSystemType;
};

export function FeaturedSystem({ system }: FeaturedSystemProps) {
  return (
    <article className="system-card">
      <MediaFrame className="system-media" media={system.media} />
      <div className="system-copy">
        <div className="system-index" aria-hidden="true">
          {system.number}
        </div>
        <p className="system-context">{system.context}</p>
        <h3>{system.title}</h3>
        <dl className="system-details">
          <div>
            <dt>Constraint</dt>
            <dd>{system.challenge}</dd>
          </div>
          <div>
            <dt>Built</dt>
            <dd>{system.built}</dd>
          </div>
          <div>
            <dt>Signal</dt>
            <dd>{system.result}</dd>
          </div>
        </dl>
        <p className="system-tech">{system.technologies.join(" · ")}</p>
      </div>
    </article>
  );
}
