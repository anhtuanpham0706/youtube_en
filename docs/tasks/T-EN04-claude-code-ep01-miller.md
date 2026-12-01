# T-EN04 — Dựng tập 1 kênh "Sold to the Crowd": "The Ponzi Scheme Before Ponzi" (520% Miller)

- **Chủ:** Claude Code. **Ghi chú 01/12/2026:** từ T-EN05, render giao Antigravity; phần còn lại của task này là B7–B9 trong `docs/WORKFLOW.md`.
- **Giao:** anh Tuấn chốt ngày 01/12/2026:
  - Tập 1 là Miller.
  - Đã duyệt kịch bản VI và EN.
  - Giữ giọng Kokoro.
- **Nhánh:** `task/T-EN04-ep01-miller`. Không commit media.
- **Xuất:**
  - `out/en-ep01/` (media)
  - báo cáo `docs/reports/T-EN04-claude-code-report.md`

## Trần chi phí

| Khoản | Trần |
|---|---|
| NOV AI | **0đ** (định dạng cấm ảnh và video AI) |
| ElevenLabs | **0** (anh Tuấn chọn giữ Kokoro) |
| Tư liệu | **0đ**: chỉ dùng public domain, đã ghi trong sổ nguồn |

## Đầu vào

- Kịch bản: `research/en-01/ep01-miller/script-en.md`, 111 câu.
- Fact-check: `research/en-01/ep01-miller/fact-check.md`, mục A–F.
- Sổ nguồn và shotlist: `research/en-01/ep01-miller/sources.md`.
- Giọng và mốc thời gian từng chữ: `public/en-ep01/vo/`.
- Tư liệu: `public/en-ep01/raw/`.
- Skill dựng: `.agents/skills/style-archival-crowd-doc/SKILL.md`, bản mẫu `EN02PilotV3.tsx`.

## Việc

1. Lấy tọa độ chữ từ OCR để đánh dấu đúng câu đang đọc:
   - sách Train: file djvu XML trên archive.org;
   - báo: file ALTO.
2. Viết composition `EN-EP01-Miller` trong nhóm EN của `Root.tsx`, dùng thư viện `en-fx`.
3. Chụp still, ghép contact sheet, tự kiểm phần kỹ thuật.
4. Render, chuẩn hóa âm lượng −14 LUFS, làm thêm bản nén dưới 30 MB để xem trên điện thoại.
5. Gửi `cut-reviewer`. Sửa cho tới khi còn 0 P0 và 0 P1.
6. Viết báo cáo, cập nhật STATE và README, gửi anh Tuấn xem (cổng duyệt).

## Cổng duyệt

- ⛔ Anh Tuấn xem bản dựng sau khi `cut-reviewer` cho 0 P0/0 P1.
- Chưa đăng: kênh chưa tạo.
- Nhạc nền chưa có (cần nhạc có giấy phép do anh Tuấn tải), nên bản này không có nhạc.
