import { profile } from "@/data/site";
import { MediaFrame } from "@/components/MediaFrame";

export function Header() {
  return (
    <section className="hero" id="about" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow">UT Austin · Class of 2028</p>
        <h1 id="hero-heading">{profile.name}</h1>
        <p className="hero-lead">
          Computer science and mathematics student working on systems,
          embedded software, and robotics.
        </p>
        <p className="education">{profile.education}</p>
        <nav className="hero-links" aria-label="Profile links">
          {profile.links.map((link) => (
            <a
              href={link.href}
              key={link.label}
              {...(link.external
                ? { target: "_blank", rel: "noreferrer" }
                : undefined)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <MediaFrame className="profile-media" media={profile.photo} />
    </section>
  );
}
