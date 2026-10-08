import profile from "@/data/profile.json";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="eyebrow">Xin chào, tôi là</p>
          <h1>{profile.name}</h1>
          <p className="hero__title">{profile.title}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__actions">
            <a href="#vi-tri" className="btn btn--primary">
              Xem vị trí đang tuyển
            </a>
            <a href="#lien-he" className="btn btn--ghost">
              Kết nối với tôi
            </a>
          </div>
        </div>
        <div className="hero__photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.avatar} alt={`Ảnh đại diện của ${profile.name}`} width={400} height={400} />
        </div>
      </div>
    </section>
  );
}
