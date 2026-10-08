"use client";

import { useEffect, useRef, useState } from "react";
import quiz from "@/data/quiz.json";

// Đếm điểm cho từng kiểu; hòa điểm thì chọn kiểu đứng trước trong data/quiz.json
function getResult(picks) {
  const scores = Object.fromEntries(quiz.types.map((t) => [t.id, 0]));
  picks.forEach((id) => {
    if (id in scores) scores[id] += 1;
  });
  const winner = quiz.types.reduce((best, t) => (scores[t.id] > scores[best.id] ? t : best), quiz.types[0]);
  return { scores, winner };
}

export default function Quiz() {
  const total = quiz.questions.length;
  const [stage, setStage] = useState("intro"); // intro | question | result
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState([]); // kiểu đã chọn ở từng câu
  const [direction, setDirection] = useState("next");
  const [shareNote, setShareNote] = useState("");
  const headingRef = useRef(null);
  const boxRef = useRef(null);
  const firstRender = useRef(true);

  // Đưa focus tới tiêu đề mỗi khi đổi màn, giúp người dùng bàn phím/đọc màn hình
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    // Nếu đầu khung quiz đã bị cuộn khuất (hay gặp trên điện thoại) thì cuộn lên lại
    const box = boxRef.current;
    if (box && box.getBoundingClientRect().top < 80) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }, [stage, index]);

  const start = () => {
    setPicks([]);
    setIndex(0);
    setDirection("next");
    setShareNote("");
    setStage("question");
  };

  const choose = (typeId) => {
    const next = [...picks.slice(0, index), typeId];
    setPicks(next);
    setDirection("next");
    if (index + 1 < total) setIndex(index + 1);
    else setStage("result");
  };

  const back = () => {
    if (index === 0) return;
    setDirection("back");
    setIndex(index - 1);
  };

  const { scores, winner } = getResult(picks);

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}#quiz`;
    const text = quiz.shareText.replace("{name}", winner.name);
    if (navigator.share) {
      try {
        await navigator.share({ title: quiz.title, text, url });
        return;
      } catch (err) {
        if (err?.name === "AbortError") return; // người dùng tự đóng bảng chia sẻ
      }
    }
    const message = `${text} ${url}`;
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const area = document.createElement("textarea");
      area.value = message;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setShareNote("Đã copy link – dán vào nơi bạn muốn chia sẻ nhé!");
  };

  const question = quiz.questions[index];

  return (
    <section id="quiz" className="section section--alt">
      <div className="container">
        <p className="eyebrow">Quiz</p>
        <h2>{quiz.title}</h2>

        <div className="quiz" ref={boxRef}>
          {stage === "intro" && (
            <div className="quiz__screen" key="intro">
              <p className="quiz__intro" ref={headingRef} tabIndex={-1}>
                {quiz.intro}
              </p>
              <button type="button" className="btn btn--primary" onClick={start}>
                {quiz.startLabel}
              </button>
              <p className="quiz__note">{quiz.disclaimer}</p>
            </div>
          )}

          {stage === "question" && (
            <>
              <div className="quiz__progress">
                <span>
                  Câu {index + 1}/{total}
                </span>
                <div
                  className="quiz__bar"
                  role="progressbar"
                  aria-label="Tiến độ"
                  aria-valuemin={1}
                  aria-valuemax={total}
                  aria-valuenow={index + 1}
                >
                  <span style={{ width: `${((index + 1) / total) * 100}%` }} />
                </div>
              </div>

              <div className={`quiz__screen quiz__screen--${direction}`} key={`q-${index}`}>
                <h3 className="quiz__question" ref={headingRef} tabIndex={-1}>
                  {question.question}
                </h3>
                <div className="quiz__answers">
                  {question.answers.map((a, i) => (
                    <button
                      type="button"
                      key={i}
                      className={`quiz__answer ${picks[index] === a.type ? "is-selected" : ""}`}
                      aria-pressed={picks[index] === a.type}
                      onClick={() => choose(a.type)}
                    >
                      <span className="quiz__letter">{String.fromCharCode(65 + i)}</span>
                      {a.text}
                    </button>
                  ))}
                </div>
                {index > 0 && (
                  <button type="button" className="quiz__back" onClick={back}>
                    ← Câu trước
                  </button>
                )}
              </div>
            </>
          )}

          {stage === "result" && (
            <div className="quiz__screen quiz__screen--next" key="result">
              <p className="quiz__result-label">Bạn là</p>
              <h3 className="quiz__result-name" ref={headingRef} tabIndex={-1}>
                <span className="quiz__result-icon" aria-hidden="true">
                  {winner.icon}
                </span>
                {winner.name}
              </h3>
              <p className="quiz__tagline">“{winner.tagline}”</p>
              <p className="quiz__desc">{winner.description}</p>

              <ul className="quiz__chart" aria-label="Tỉ lệ các kiểu của bạn">
                {quiz.types.map((t) => {
                  const pct = Math.round((scores[t.id] / total) * 100);
                  return (
                    <li key={t.id} className={t.id === winner.id ? "is-winner" : ""}>
                      <span className="quiz__chart-label">
                        <span aria-hidden="true">{t.icon}</span> {t.name}
                      </span>
                      <span className="quiz__chart-track">
                        <span style={{ width: `${pct}%` }} />
                      </span>
                      <span className="quiz__chart-value">{pct}%</span>
                    </li>
                  );
                })}
              </ul>

              <p className="quiz__closing">{quiz.closing}</p>

              <div className="quiz__actions">
                <a href="#vi-tri" className="btn btn--primary">
                  Xem vị trí đang tuyển
                </a>
                <button type="button" className="btn btn--ghost" onClick={share}>
                  Chia sẻ kết quả
                </button>
                <button type="button" className="quiz__back" onClick={start}>
                  ↻ Làm lại
                </button>
              </div>
              <p className="quiz__share-note" role="status">
                {shareNote}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
