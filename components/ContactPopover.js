"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Copy, ExternalLink, X } from "lucide-react";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Trình duyệt cũ hoặc không cấp quyền clipboard
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}

/**
 * Thẻ liên hệ mở popover (máy tính) hoặc bottom sheet (điện thoại) thay vì mở link ngay.
 * - copyLabel: chữ trên nút sao chép
 * - actions: các nút mở trang web khác trong tab mới, dạng [{ label, href }]
 * - fallback: link chữ nhỏ bên dưới, dạng { label, href }
 * - directHref: nếu có, máy cảm ứng (điện thoại) sẽ mở thẳng link này thay vì hiện popover
 */
export default function ContactPopover({ icon, label, value, copyLabel, actions = [], fallback, directHref }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const timerRef = useRef(null);
  const panelId = useId();

  const close = (returnFocus = false) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  };

  // Bấm ra ngoài hoặc nhấn Esc để đóng
  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (!wrapRef.current?.contains(e.target)) close();
    };
    const onKey = (e) => {
      if (e.key === "Escape") close(true);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector(".cpop__btn")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const onTrigger = () => {
    if (directHref && window.matchMedia("(pointer: coarse)").matches) {
      window.location.href = directHref;
      return;
    }
    setOpen((v) => !v);
  };

  const onCopy = async () => {
    await copyText(value);
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`cpop ${open ? "is-open" : ""}`} ref={wrapRef}>
      <button
        type="button"
        ref={triggerRef}
        className="contact__item contact__trigger"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? panelId : undefined}
        onClick={onTrigger}
      >
        <span className="contact__icon">{icon}</span>
        <span className="contact__text">
          <span className="contact__label">{label}</span>
          <span className="contact__hint contact__value">{value}</span>
        </span>
        <ChevronDown className="contact__arrow cpop__chevron" aria-hidden="true" />
      </button>

      {open && (
        <>
          <div className="cpop__backdrop" onClick={() => close(true)} aria-hidden="true" />
          <div className="cpop__panel" id={panelId} role="dialog" aria-label={label} ref={panelRef}>
            <div className="cpop__head">
              <div>
                <p className="cpop__title">{label}</p>
                <p className="cpop__value">{value}</p>
              </div>
              <button type="button" className="cpop__close" onClick={() => close(true)} aria-label="Đóng">
                <X aria-hidden="true" />
              </button>
            </div>

            <button type="button" className={`cpop__btn cpop__btn--primary ${copied ? "is-done" : ""}`} onClick={onCopy}>
              {!copied && <Copy aria-hidden="true" />}
              <span aria-live="polite">{copied ? "Đã sao chép" : copyLabel}</span>
              {copied && <Check aria-hidden="true" />}
            </button>

            {actions.map((a) => (
              <a key={a.href} href={a.href} target="_blank" rel="noopener noreferrer" className="cpop__btn">
                <ExternalLink aria-hidden="true" />
                <span>{a.label}</span>
              </a>
            ))}

            {fallback && (
              <a href={fallback.href} className="cpop__fallback">
                {fallback.label}
              </a>
            )}
          </div>
        </>
      )}
    </div>
  );
}
