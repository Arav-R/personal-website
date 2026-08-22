import { ActivityFeature } from "@/components/ActivityFeature";
import { ExperienceEntry } from "@/components/ExperienceEntry";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MediaFrame } from "@/components/MediaFrame";
import { ProjectEntry } from "@/components/ProjectEntry";
import { SiteNav } from "@/components/SiteNav";
import {
  activities,
  experiences,
  profile,
  projects,
  taekwondo,
} from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: "https://aravrawat.com",
  email: `mailto:${profile.email}`,
  sameAs: profile.links
    .filter((link) => link.external)
    .map((link) => link.href),
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "The University of Texas at Austin",
  },
  knowsAbout: [
    "software systems",
    "embedded software",
    "robotics",
    "machine learning",
  ],
};

export default function Home() {
  const featuredActivities = activities.slice(0, 2);
  const otherActivities = activities.slice(2);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteNav />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <div className="site-shell">
          <Header />
        </div>

        <section className="section section-large" id="experience">
          <div className="section-heading section-heading-split">
            <div>
              <p className="section-kicker">Work and research</p>
              <h2>Experience</h2>
            </div>
            <p>
              Selected roles across performance engineering, flight software,
              embedded systems, robotics, and machine learning.
            </p>
          </div>
          <div className="experience-list">
            {experiences.map((experience) => (
              <ExperienceEntry
                experience={experience}
                key={`${experience.organization}-${experience.dates}`}
              />
            ))}
          </div>
        </section>

        <section className="section section-large" id="projects">
          <div className="section-heading section-heading-split">
            <div>
              <p className="section-kicker">Technical work</p>
              <h2>Projects</h2>
            </div>
            <p>
              A few systems I have worked on in student teams and research labs.
            </p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <ProjectEntry project={project} key={project.title} />
            ))}
          </div>
        </section>

        <section className="section section-large" id="activities">
          <div className="section-heading section-heading-split">
            <div>
              <p className="section-kicker">Outside class</p>
              <h2>Clubs and activities</h2>
            </div>
            <p>
              Teams and programs where I&apos;ve built systems, led technical work,
              or taught robotics.
            </p>
          </div>

          <div className="activity-feature-list">
            {featuredActivities.map((activity) => (
              <ActivityFeature activity={activity} key={activity.title} />
            ))}
          </div>

          <div className="activity-grid">
            {otherActivities.map((activity) => (
              <article className="activity-card" key={activity.title}>
                {activity.media ? (
                  <MediaFrame media={activity.media} className="activity-card-media" />
                ) : null}
                <div className="activity-card-copy">
                  <p className="activity-dates">{activity.dates}</p>
                  <h3>{activity.title}</h3>
                  <p className="activity-role">{activity.role}</p>
                  <p>{activity.summary}</p>
                  {activity.technologies ? (
                    <p className="activity-tech">{activity.technologies.join(" · ")}</p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-large" id="more">
          <div className="sport-grid">
            <div className="sport-copy">
              <p className="section-kicker">Away from a keyboard</p>
              <h2>{taekwondo.title}</h2>
              <p>{taekwondo.summary}</p>
              <ul className="sport-results">
                {taekwondo.results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            </div>
            <div>
              <MediaFrame media={taekwondo.media} className="sport-media" />
              <p className="image-note">With teammates after competition.</p>
            </div>
          </div>
        </section>

        <div className="site-shell footer-shell">
          <Footer />
        </div>
      </main>
    </>
  );
}
