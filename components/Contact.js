import profile from "@/data/profile.json";

const icons = {
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.97v2.23H7.8v3h2.6V21h3.1z" />
    </svg>
  ),
};

const arrow = (
  <svg className="contact__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function Contact() {
  const { email, linkedin, facebook, zalo } = profile.contact;
  // Muốn ẩn mục nào thì để trống giá trị tương ứng trong data/profile.json
  const items = [
    email && { key: "email", label: "Email", hint: "Gửi email cho tôi", href: `mailto:${email}` },
    linkedin && { key: "linkedin", label: "LinkedIn", hint: "Xem hồ sơ nghề nghiệp", href: linkedin, external: true },
    facebook && { key: "facebook", label: "Facebook", hint: "Kết nối với tôi", href: facebook, external: true },
  ].filter(Boolean);

  return (
    <section id="lien-he" className="section section--alt">
      <div className="container contact">
        <div>
          <p className="eyebrow">Liên hệ</p>
          <h2>Cùng trò chuyện nhé</h2>
          <p className="contact__lead">
            Bạn quan tâm đến một vị trí, muốn tìm hiểu về công ty hay chỉ đơn giản là muốn kết nối? Đừng ngại nhắn
            cho tôi.
          </p>
          <a
            href={`https://zalo.me/${zalo.replace(/\s+/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            Gửi tin nhắn cho tôi
          </a>
        </div>
        <ul className="contact__list">
          {items.map((it) => (
            <li key={it.key}>
              <a
                href={it.href}
                className="contact__item"
                {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="contact__icon">{icons[it.key]}</span>
                <span className="contact__text">
                  <span className="contact__label">{it.label}</span>
                  <span className="contact__hint">{it.hint}</span>
                </span>
                {arrow}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
