import { profile, socials } from "@/data/site";
import SocialIcons from "./SocialIcons";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-inner">
        <p className="eyebrow eyebrow-on-dark">Contact</p>
        <h2 className="contact-title">
          Have a story or a role in mind?
          <br />
          Let&rsquo;s talk.
        </h2>
        <a href={`mailto:${profile.email}`} className="btn btn-on-dark">
          {profile.email}
        </a>

        <div className="social-row">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              className="social-link"
              target={s.url !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              title={s.label}
              aria-label={s.label}
            >
              <SocialIcons id={s.id} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
