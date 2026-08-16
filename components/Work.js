import Image from "next/image";
import { projects } from "@/data/site";

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <div className="work-heading">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">Pieces &amp; projects</h2>
        </div>

        <div className="work-list">
          {projects.map((p, i) => (
            <div className="work-row" key={p.id}>
              <span className="work-index">{String(i + 1).padStart(2, "0")}</span>

              <div>
                {p.tag && <p className="work-tag">{p.tag}</p>}
                <h3 className="work-title">{p.title}</h3>
                {p.description && <p className="work-desc">{p.description}</p>}
              </div>

              {p.link ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="work-link">
                  Read piece →
                </a>
              ) : (
                <span className="work-link is-disabled">Link pending</span>
              )}

              {p.image ? (
                <div className="work-thumb">
                  <Image src={p.image} alt={p.title} width={800} height={400} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ) : (
                <div className="work-thumb">Cover image goes here</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
