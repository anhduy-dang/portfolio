// Gửi kết quả quiz (ẩn danh) về Google Sheet qua Google Apps Script.
// Chỉ gửi: mã lượt làm ngẫu nhiên, đáp án, loại thiết bị, nguồn truy cập.
// Không gửi tên, email hay bất kỳ thông tin cá nhân nào.

const ENDPOINT = process.env.NEXT_PUBLIC_QUIZ_ENDPOINT;

function randomId(length = 8) {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  const bytes = new Uint8Array(length);
  if (window.crypto?.getRandomValues) window.crypto.getRandomValues(bytes);
  else for (let i = 0; i < length; i++) bytes[i] = Math.floor(Math.random() * 256);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

export function sendQuizResult(answers) {
  if (!ENDPOINT) return; // chưa cấu hình biến môi trường thì bỏ qua

  try {
    const payload = {
      sessionId: randomId(),
      answers,
      device: window.innerWidth < 768 ? "Điện thoại" : "Máy tính",
      source: new URLSearchParams(window.location.search).get("utm_source") || "direct",
    };

    // Gửi ngầm: không chờ phản hồi, lỗi mạng bị bỏ qua để không ảnh hưởng màn kết quả
    fetch(ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // bỏ qua
  }
}
