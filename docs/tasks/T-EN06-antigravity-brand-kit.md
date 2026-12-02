# T-EN06: Bộ nhận diện kênh (avatar, banner, watermark, thumbnail tập 1)

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code · **Bước:** chuẩn bị kênh (ngoài B0–B10)
- **Tên kênh đã chốt: The Crowd Ledger** (02/12/2026). Làm theo `docs/BRAND.md` bản mới nhất (avatar sổ cái + dấu "CL"), không dùng "Sold to the Crowd" hay dấu "SOLD".
- **Trần chi phí:** 0đ. **Không ảnh AI**, không dịch vụ trả phí. Không đọc/sửa `.env`.
- **Thứ tự:** làm trước T-EN07 (tư liệu bổ sung tập 1).

## Đầu vào

- Phương án: `docs/BRAND.md` (màu, font, mô tả từng mẫu). Làm đúng theo đó.
- Thư viện dựng: `src/en-fx/` (`theme.ts`, `Stamp` trong `marks.tsx`, `Circle`, `Highlight`, `FilmLook`).
- Ảnh tập 1: `public/en-ep01/raw/`.

## Việc

1. Cài font: `npm install @remotion/google-fonts@4.0.242` (đúng phiên bản Remotion). Dùng Playfair Display, Oswald, Old Standard TT.
2. Tìm 2–3 tranh khắc đám đông public domain trước 1931 cho banner (ứng viên trong `docs/BRAND.md` mục 5) trên Wikimedia Commons (header UA, giãn nhịp tải). Lưu vào `public/brand/raw/`, ghi từng ảnh vào `research/brand/sources.md`: tên, năm, nguồn gốc, link Commons, giấy phép.
3. Viết `src/brand/Brand.tsx` và đăng ký trong `src/Root.tsx`, folder `Brand`, mỗi mẫu một composition (1 khung, dùng `Still` hoặc `durationInFrames={1}`):

   | Composition | Kích thước | Nội dung |
   |---|---|---|
   | `Brand-Avatar-A`, `-B`, `-C` | 800×800 | 3 mẫu avatar mục 4 |
   | `Brand-Banner` | 2560×1440 | Mục 5, dùng tranh tốt nhất từ bước 2 |
   | `Brand-Watermark` | 150×150 | Mục 7, nền trong suốt (xuất PNG) |
   | `Thumb-EP01-T1`, `-T2` | 1280×720 | Mục 6 |

   Thumbnail viết dạng component nhận props (ảnh, chữ, vị trí khoanh) để tập sau dùng lại.
4. Xuất: `npx remotion still <id> out/brand/<id>.png`.
5. Làm **một** tờ xem nhanh cho Claude và anh Tuấn: `out/brand/brand-sheet.jpg`, rộng ≤ 1600 px, gồm:
   - 3 avatar ở cỡ 200 px **và** cỡ 48 px (để thấy độ đọc được khi nhỏ), có che tròn như YouTube;
   - banner thu nhỏ, kẻ khung vùng an toàn 1546×423;
   - 2 thumbnail cạnh nhau.
6. Kiểm: `npx tsc --noEmit -p .`, `npx remotion compositions src/index.ts` (phải thêm 8 composition Brand, 3 composition cũ không đổi).

## Đầu ra (bắt buộc đủ)

- `src/brand/Brand.tsx`, `src/Root.tsx` (thêm folder Brand), `package.json`/`package-lock.json` (font)
- `public/brand/raw/*` + `research/brand/sources.md`
- `out/brand/*.png`, `out/brand/brand-sheet.jpg` (không commit)
- Báo cáo `docs/reports/T-EN06-antigravity-report.md` theo mẫu `docs/templates/report.md`

## Tự soát trước khi báo xong

- [ ] Avatar 48 px: đọc được chữ "CL"
- [ ] Banner: logo + tagline nằm trọn trong vùng an toàn
- [ ] Thumbnail: ≤ 4 chữ, góc phải dưới trống, chữ đọc được khi thu còn 320×180
- [ ] Mọi ảnh dùng có dòng trong `research/brand/sources.md`; không ảnh AI
- [ ] `tsc` sạch; composition cũ vẫn đủ (EN-EP01-Miller 25909 khung)

## Không làm

- Không tạo kênh YouTube, không tải ảnh lên đâu cả. Không đổi màu/font/chữ ngoài `docs/BRAND.md`; muốn đổi thì ghi vào "Cần Claude quyết".

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN06, chờ Claude", commit + push (không media; ảnh tư liệu trong `public/brand/raw/` được commit).
