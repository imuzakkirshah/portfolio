import Image from "next/image";
import { profile } from "@/data/site";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="byline">{profile.role}</p>
          <h1 className="hero-title">
            {profile.name}
            <br />
            <em>{profile.tagline}</em>
          </h1>
          <p className="hero-tagline">{profile.bio}</p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">View my work</a>
            <a href="#contact" className="btn btn-ghost">Get in touch</a>
          </div>
        </div>

        <div>
          <div className="photo-frame">
            {profile.photo ? (
              <Image src={profile.photo} alt={profile.name} fill sizes="(max-width: 860px) 320px, 400px" style={{ objectFit: "cover" }} />
            ) : (
              <div className="photo-placeholder">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <path d="M21 15l-5-5L5 21"></path>
                </svg>
                <span>Photo goes here — set profile.photo in data/site.js to "/images/profile.jpg"</span>
              </div>
            )}
          </div>
          <p className="photo-caption">4:5 portrait — sized to match this frame exactly</p>
        </div>
      </div>
    </section>
  );
}
