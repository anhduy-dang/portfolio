import experience from "@/data/experience.json";

export default function Experience() {
  return (
    <section id="kinh-nghiem" className="section section--alt">
      <div className="container">
        <p className="eyebrow">Kinh nghiệm</p>
        <h2>Hành trình làm nghề</h2>
        <ol className="timeline">
          {experience.map((item, i) => (
            <li key={i} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true" />
              <p className="timeline__period">{item.period}</p>
              <h3>{item.role}</h3>
              <p className="timeline__org">{item.organization}</p>
              <p className="timeline__desc">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
