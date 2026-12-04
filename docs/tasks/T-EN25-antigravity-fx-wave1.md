# T-EN25: cài hiệu ứng đợt 1 vào `src/en-fx` + bản demo FX-Lab

- **Chủ:** Antigravity · **Giao:** 04/12/2026 bởi Claude Code · **Bước:** nâng cấp thư viện, ngoài B0–B10
- **Thứ tự:** làm **sau T-EN24** (thumbnail tập 2).
- **Trần chi phí:** 0đ. Không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- Danh sách đã chọn và cách dùng: `.agents/skills/style-archival-crowd-doc/SKILL.md` mục **2b** (Claude chốt từ `research/fx-ref/fx-catalog.md`).
- Thư viện: `src/en-fx/` (theme `C`, `CardDrift`, `Desk`, `Print`, `Spotlight`, `PullQuote`, `BigNumber`, `FilmClip`, `ChapterCard`, `QuestionCard`, `EpEndCard`, `DateTag`).
- Biểu đồ viết tay sẵn có: `src/episodes/EnEp01Parts.tsx`, `src/episodes/EnEp02Parts.tsx` (lấy làm gốc cho `BarCompare`).

## Việc

**Luật chung:** chỉ **thêm** component mới hoặc prop **tùy chọn**. Mặc định giữ nguyên, để render lại tập 1–2 vẫn ra y hệt. Không sửa file tập. Mọi chữ và hình hiện theo word clock (`at` tính bằng giây), không tự chạy theo frame 0.

1. **`ExcerptPopout`**: ảnh trang tài liệu + `box [x,y,w,h]` (tọa độ ảnh gốc) + `at`. Trang tối dần 50 %, khối chữ trong box nổi ra 1,15× có bóng đổ (spring khoảng 0,4 s), rồi đẩy chậm.
2. **`DossierCard`**: `src` chân dung (bên trái, khung mảnh), `rows: {label, value, at}[]` (Name / Born / Role…) gõ theo mốc. Nền giấy tối, có `CardDrift`. Tiếng gõ máy nhẹ (dùng SFX có sẵn nếu có).
3. **`DualQuote`**: `top` + `bottom`, mỗi bên `{text, source, at, clash?: string[]}`. Câu trên mờ còn 60 % khi câu dưới hiện. Từ trong `clash` tô đỏ `C.red`. Ẩn phụ đề như `PullQuote`.
4. **`BarCompare`**: `bars: {label, value, at, accent?}[]`, `unit`, `sourceTag`. Thanh chạy trong 0,8 s, số chạy theo, chữ "Illustration" + nguồn ở góc. Chuẩn hóa từ biểu đồ tập 1–2.
5. **`PaperLineChart`**: `points: {x, y, at?}[]`, `marks: {i, label, at}[]` (chấm đỏ + nhãn ngày). Đường vẽ dần (stroke-dashoffset) trên tờ giấy đặt trên `Desk`. Trục tối giản, có nhãn "Illustration".
6. **`FramedFilm`** (hoặc prop `framed` cho `FilmClip`): clip nằm trong khung print viền trắng, có bóng, đặt nghiêng ±2° trên `Desk`, đẩy chậm.
7. **`bgSrc` tùy chọn** cho `ChapterCard`, `QuestionCard`, `EpEndCard`: ảnh nền tối (độ sáng khoảng 25 %), mờ nhẹ, trôi chậm suốt cảnh.
8. **Prop nhỏ:** `BigNumber` thêm `equiv?: {text, at}` (dòng "≈ $X today", kèm nhãn "Illustration · CPI estimate"). `DateTag` thêm `size?: "lg"` (chữ lớn đặt trong khung ảnh).
9. **Composition `FX-Lab`** (đăng ký trong `Root.tsx`, khoảng 60 s): mỗi hiệu ứng một cảnh 5–7 s. Dùng ảnh tập 1–2 và một đoạn ngắn trong `public/stock-pd/`. Mốc `at` tự đặt, có 2–3 sự kiện mỗi cảnh. Mỗi cảnh có nhãn tên component ở góc (chỉ trong FX-Lab).
10. Cập nhật **SKILL.md mục 4 (Library API)**: chữ ký props + một ví dụ ngắn cho mỗi component mới. Mục 2b đổi *(T-EN25)* thành "có".

## Đầu ra (bắt buộc đủ)

- Code trong `src/en-fx/` (export qua `index.ts`) + `FX-Lab` trong `Root.tsx`.
- `out/fx-lab/fx-lab.mp4` (720p là đủ) + contact sheet 1 s/khung `out/fx-lab/sheet-1..N.jpg` (≤ 1600 px, ghi tên component trên khung).
- Báo cáo `docs/reports/T-EN25-antigravity-report.md`.

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` có `EN-EP01-Miller`, `EN-EP02-SnakeOil`, `FX-Lab`.
- [ ] Tập 1–2 không đổi: render still 5 khung bất kỳ của mỗi tập (có cảnh `ChapterCard`, `QuestionCard`, `PullQuote`, `EpEndCard`) và so với v5c / v3 bằng diff ảnh (chênh ≈ 0).
- [ ] Trong FX-Lab không có cảnh nào đứng yên > 2 s; chữ không tràn mép ở 1080p.

## Không làm

- Không dùng component mới trong tập 1–2. Tập 3 sẽ dùng theo shotlist của Claude.
- Chưa làm `CalendarZoom`, `Map25D` (đợt 2).

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN25, chờ Claude (soát FX-Lab)", commit + push (không media).
