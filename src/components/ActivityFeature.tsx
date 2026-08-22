import { MediaFrame } from "@/components/MediaFrame";
import type { ActivityItem } from "@/data/site";

type ActivityFeatureProps = {
  activity: ActivityItem;
};

export function ActivityFeature({ activity }: ActivityFeatureProps) {
  return (
    <article className="activity-feature">
      {activity.media ? (
        <MediaFrame media={activity.media} className="activity-media" />
      ) : null}
      <div className="activity-feature-copy">
        <p className="activity-dates">{activity.dates}</p>
        <h3>{activity.title}</h3>
        <p className="activity-role">{activity.role}</p>
        <p>{activity.summary}</p>
        {activity.details ? (
          <ul>
            {activity.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        ) : null}
        {activity.technologies ? (
          <p className="activity-tech">{activity.technologies.join(" · ")}</p>
        ) : null}
      </div>
    </article>
  );
}
