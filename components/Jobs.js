"use client";

import { useMemo, useState } from "react";

const ALL = "Tất cả";

export default function Jobs({ data, email }) {
  const [filter, setFilter] = useState(ALL);
  const jobs = data.jobs || [];

  // Danh sách phòng ban lấy từ "departments" trong jobs.json,
  // cộng thêm phòng ban nào có trong job mà chưa được liệt kê
  const departments = useMemo(
    () => [
      ALL,
      ...Array.from(new Set([...(data.departments || []), ...jobs.map((j) => j.department)].filter(Boolean))),
    ],
    [data.departments, jobs]
  );
  const visible = filter === ALL ? jobs : jobs.filter((j) => j.department === filter);

  const applyHref = (job) =>
    job.applyLink && job.applyLink.trim()
      ? job.applyLink.trim()
      : `mailto:${email}?subject=${encodeURIComponent(`Ứng tuyển – ${job.title}`)}`;

  return (
    <section id="vi-tri" className="section section--alt">
      <div className="container">
        <p className="eyebrow">Cơ hội nghề nghiệp</p>
        <h2>Vị trí tuyển dụng tháng này</h2>
        <p className="jobs__updated">Cập nhật tháng {data.updated}</p>

        {departments.length > 1 && (
          <div className="filters" role="group" aria-label="Lọc theo phòng ban">
            {departments.map((d) => (
              <button
                key={d}
                className={`chip ${filter === d ? "chip--active" : ""}`}
                aria-pressed={filter === d}
                onClick={() => setFilter(d)}
              >
                {d}
              </button>
            ))}
          </div>
        )}

        {visible.length === 0 ? (
          <p className="jobs__empty">
            {filter === ALL
              ? "Hiện chưa có vị trí nào."
              : `Tháng này chưa có vị trí nào thuộc mảng ${filter}.`}{" "}
            Bạn vẫn có thể gửi CV cho tôi qua phần Liên hệ bên dưới!
          </p>
        ) : (
          <div className="jobs">
            {visible.map((job, i) => {
              const href = applyHref(job);
              const external = href.startsWith("http");
              return (
                <article key={`${job.title}-${i}`} className="job">
                  <p className="job__dept">{job.department}</p>
                  <h3>{job.title}</h3>
                  <ul className="job__meta">
                    <li>📍 {job.location}</li>
                    <li>🕒 {job.type}</li>
                  </ul>
                  <p className="job__desc">{job.description}</p>
                  <a
                    href={href}
                    className="btn btn--primary btn--small"
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    Ứng tuyển
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
