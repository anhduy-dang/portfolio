import profile from "@/data/profile.json";
import { mailtoLink } from "@/lib/site";

export default function Contact() {
  const { email, phone, linkedin, zalo } = profile.contact;
  const items = [
    { label: "Email", value: email, href: `mailto:${email}` },
    { label: "Điện thoại", value: phone, href: `tel:${phone.replace(/\s+/g, "")}` },
    { label: "LinkedIn", value: linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: linkedin, external: true },
    { label: "Zalo", value: zalo, href: `https://zalo.me/${zalo.replace(/\s+/g, "")}`, external: true },
  ];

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
          <a href={mailtoLink(email, "Kết nối từ website")} className="btn btn--primary">
            Gửi email cho tôi
          </a>
        </div>
        <ul className="contact__list">
          {items.map((it) => (
            <li key={it.label}>
              <span className="contact__label">{it.label}</span>
              <a
                href={it.href}
                {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {it.value}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
