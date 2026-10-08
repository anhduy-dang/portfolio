import about from "@/data/about.json";

export default function About() {
  return (
    <section id="gioi-thieu" className="section">
      <div className="container">
        <p className="eyebrow">Giới thiệu</p>
        <h2>Về tôi</h2>
        <div className="about__grid">
          <div className="about__text">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <aside className="about__company">
            <h3>Về {about.company.name}</h3>
            <p>{about.company.description}</p>
            {about.company.website && (
              <a href={about.company.website} target="_blank" rel="noopener noreferrer" className="link">
                Tìm hiểu thêm →
              </a>
            )}
          </aside>
        </div>

        <h3 className="values__heading">Giá trị tôi theo đuổi khi làm tuyển dụng</h3>
        <div className="values">
          {about.values.map((v) => (
            <div key={v.title} className="value">
              <h4>{v.title}</h4>
              <p>{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
