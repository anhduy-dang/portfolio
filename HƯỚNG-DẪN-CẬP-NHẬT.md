# Hướng dẫn cập nhật website

Mọi nội dung của website nằm trong thư mục **`data/`**. Bạn chỉ cần sửa các file này, **không cần đụng vào code**.

| File | Nội dung |
|---|---|
| `data/jobs.json` | Vị trí tuyển dụng (sửa hàng tháng) |
| `data/profile.json` | Họ tên, chức danh, câu giới thiệu, ảnh đại diện, thông tin liên hệ |
| `data/about.json` | Phần "Giới thiệu": các đoạn văn, giá trị, giới thiệu công ty |
| `data/experience.json` | Phần "Kinh nghiệm" (timeline) |
| `data/quiz.json` | Quiz "Bạn có hợp văn hóa One Mount không?" |

> Cách sửa nhanh nhất: mở file trên GitHub → bấm biểu tượng bút chì ✏️ → sửa → bấm **Commit changes**. Vercel sẽ tự cập nhật website sau khoảng 1–2 phút.

---

## 1. Đổi vị trí tuyển dụng hàng tháng

Mở `data/jobs.json`. File có dạng:

```json
{
  "updated": "10/2026",
  "departments": ["Công nghệ", "Sản phẩm", "Dữ liệu", "Marketing", "..."],
  "jobs": [
    {
      "title": "Database Administration (DBA)",
      "department": "Công nghệ",
      "location": "Hà Nội",
      "type": "Toàn thời gian",
      "description": "Mô tả ngắn về vị trí.",
      "applyLink": "https://careers.onemount.com/jobs/1072"
    }
  ]
}
```

**Các bước:**

1. Sửa `"updated"` thành tháng mới, ví dụ `"11/2026"` → website hiện "Cập nhật tháng 11/2026".
2. `"departments"` là danh sách các nút lọc phòng ban (Công nghệ, Sản phẩm, Dữ liệu, Marketing, Kinh doanh, Nhân sự, Pháp chế, Tài chính, Kế toán). Các nút này luôn hiển thị, kể cả khi tháng đó chưa có vị trí nào thuộc phòng ban đó. Muốn thêm hoặc bớt nút lọc thì sửa danh sách này.
3. Mỗi vị trí là một khối `{ ... }`. Muốn **thêm** vị trí: sao chép một khối, dán vào, sửa nội dung. Muốn **xoá**: xoá cả khối đó.
4. Ý nghĩa từng dòng:
   - `title` – tên vị trí
   - `department` – phòng ban. Hãy viết **giống hệt** một tên trong `"departments"` (ví dụ đúng là "Công nghệ", không phải "Cong nghe") thì bộ lọc mới nhận đúng. Nếu viết một tên chưa có trong danh sách, website sẽ tự thêm nút lọc cho tên đó.
   - `location` – địa điểm
   - `type` – hình thức làm việc
   - `description` – mô tả ngắn
   - `applyLink` – link ứng tuyển. **Để trống `""`** nếu không có link → nút "Ứng tuyển" sẽ mở email gửi tới bạn với tiêu đề "Ứng tuyển – [tên vị trí]".

**Lưu ý để không bị lỗi:**

- Các khối vị trí cách nhau bằng **dấu phẩy**; khối **cuối cùng không có** dấu phẩy phía sau.
- Mọi chữ đều nằm trong **dấu ngoặc kép** `" "`.
- Nếu không chắc, dán nội dung file vào trang https://jsonlint.com để kiểm tra trước khi lưu.
- Nếu file bị lỗi, Vercel sẽ không cập nhật và website vẫn giữ bản cũ – bạn chỉ cần sửa lại cho đúng.

---

## 2. Thay logo

Hiện website đang dùng logo chữ tạm `public/logo.svg` (chữ "AD").

1. Chuẩn bị file logo, đặt tên đúng là **`logo.png`** (nên là ảnh vuông, tối thiểu 256×256 px, nền trong suốt càng tốt).
2. Tải file lên thư mục **`public/`** (trên GitHub: vào thư mục `public` → **Add file** → **Upload files**).
3. Xong! Website tự động dùng `logo.png` cho cả góc trái thanh menu và biểu tượng trên tab trình duyệt (favicon).

Muốn quay lại logo chữ: xoá `public/logo.png`. Muốn đổi chữ trong logo tạm: mở `public/logo.svg` và sửa chữ `AD`.

> Trình duyệt có thể lưu favicon cũ một thời gian – nếu chưa thấy logo mới trên tab, hãy thử mở bằng tab ẩn danh.

---

## 3. Thay ảnh đại diện

1. Tải ảnh vào thư mục `public/`, ví dụ `public/avatar.jpg` (nên là ảnh vuông).
2. Mở `data/profile.json`, sửa thành `"avatar": "/avatar.jpg"`.

### Thông tin liên hệ

Trong `data/profile.json`, mục `"contact"`:

- `email`: địa chỉ email. Bấm vào thẻ Email sẽ hiện các nút: Sao chép email, Mở Gmail, Mở Outlook, và link "Mở ứng dụng email trên máy".
- `emailSubject`: tiêu đề email điền sẵn khi mở Gmail, Outlook hoặc ứng dụng email.
- `phone` (không bắt buộc): thêm dòng ví dụ `"phone": "0974 980 195"` để hiện lại thẻ Điện thoại. Trên máy tính, thẻ này hiện nút Sao chép số; trên điện thoại thì gọi thẳng.
- `linkedin`, `facebook`: link trang cá nhân.
- `zalo`: số Zalo cho nút "Gửi tin nhắn cho tôi".

Để trống mục nào (`""`) thì thẻ đó tự ẩn.

---

## 4. Sửa quiz

Mở `data/quiz.json`:

- `title`, `introIcon`, `intro`, `startLabel`, `disclaimer`: tiêu đề, icon vui nhộn đứng trước lời giới thiệu (một emoji bất kỳ, để trống `""` nếu không muốn), lời giới thiệu, chữ trên nút bắt đầu và dòng ghi chú dưới nút.
- `types`: 4 kiểu kết quả. Mỗi kiểu có `id` (A, B, C, D), `name`, `icon` (emoji), `tagline` và `description`. **Thứ tự trong danh sách này cũng là thứ tự ưu tiên khi hòa điểm** (kiểu đứng trước thắng).
- `questions`: danh sách câu hỏi. Mỗi câu có `question` và 4 `answers`; mỗi đáp án có `text` và `type` (đáp án đó cộng 1 điểm cho kiểu nào: A, B, C hoặc D).
  - Muốn thêm câu: sao chép một khối câu hỏi rồi sửa. Thanh tiến độ (1/6, 2/6…) tự đổi theo số câu.
- `closing`: dòng luôn hiện ở cuối màn kết quả.

### Kết quả quiz gửi về Google Sheet

Khi ứng viên trả lời xong câu cuối, website gửi ngầm (ẩn danh) về Google Sheet qua Google Apps Script:

| Trường | Ý nghĩa |
|---|---|
| `sessionId` | Mã ngẫu nhiên 8 ký tự cho mỗi lượt làm (bấm "Làm lại" là lượt mới) |
| `answers` | Đáp án từng câu, ví dụ `["A","B","C","D","A","B"]` |
| `device` | "Điện thoại" (màn hình nhỏ hơn 768px) hoặc "Máy tính" |
| `source` | Giá trị `utm_source` trên link, không có thì là "direct" |

Không gửi tên, email hay thông tin cá nhân nào. Mẹo: khi chia sẻ link website, thêm `?utm_source=linkedin` (hoặc `facebook`, `zalo`…) vào cuối link để biết ứng viên đến từ đâu, ví dụ `https://ten-website.vercel.app/?utm_source=linkedin#quiz`.

**Thêm biến môi trường trên Vercel (làm 1 lần):**

1. Vào https://vercel.com → mở project **portfolio** → **Settings** → **Environment Variables** (menu bên trái).
2. Điền:
   - **Key:** `NEXT_PUBLIC_QUIZ_ENDPOINT`
   - **Value:** địa chỉ Apps Script, dạng `https://script.google.com/.../exec`
   - **Environments:** tick cả **Production** và **Preview**
3. Bấm **Save**.
4. **Quan trọng:** biến chỉ có hiệu lực từ lần deploy tiếp theo. Vào tab **Deployments** → bấm **⋯** ở bản deploy mới nhất → **Redeploy**, hoặc merge một PR mới.

Nếu chưa thêm biến này (hoặc để trống), quiz vẫn chạy bình thường nhưng không gửi gì.

**Lưu ý khi deploy Apps Script:** ở **Deploy → Manage deployments**, mục **Who has access** phải là **Anyone** (Bất kỳ ai). Nếu chọn "Anyone within One Mount", ứng viên bên ngoài công ty sẽ không gửi được (và website không báo lỗi, vì gửi ngầm).

## 5. Xem thử trên máy (không bắt buộc)

Cần cài [Node.js](https://nodejs.org) trước, sau đó:

```bash
npm install
npm run dev
```

Mở http://localhost:3000 để xem.

## 6. Deploy lên Vercel (lần đầu)

1. Đăng nhập https://vercel.com bằng tài khoản GitHub (gói miễn phí).
2. **Add New → Project** → chọn repository này → **Deploy** (giữ nguyên cài đặt mặc định).
3. Từ đó về sau, mỗi lần bạn sửa file trên nhánh được kết nối, website tự cập nhật.
