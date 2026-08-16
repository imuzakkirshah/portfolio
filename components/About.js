import { profile, experience } from "@/data/site";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <div>
          <p className="eyebrow">About</p>
          <p className="pull-quote">&ldquo;{profile.bio}&rdquo;</p>
        </div>

        <div className="experience-list">
          {experience.map((item, i) => (
            <div className="experience-row" key={item.id}>
              <span className="experience-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="experience-title">{item.title}</h3>
                <p className="experience-detail">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
