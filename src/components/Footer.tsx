import { profile } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <nav className="profile-links" aria-label="Footer links">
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
      <p>Last updated August 2026.</p>
    </footer>
  );
}
