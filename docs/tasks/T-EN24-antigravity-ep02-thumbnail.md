# T-EN24: thumbnail tập 2 (2 mẫu)

- **Chủ:** Antigravity · **Giao:** 04/12/2026 bởi Claude Code · **Bước:** B10 trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. Không ảnh AI. Không đọc/sửa `.env`.

## Đầu vào

- Hệ thống thumbnail: `docs/BRAND.md` mục 6 (một ảnh tư liệu cả khung, tối đa 4 chữ Oswald, một dấu đỏ, chừa góc phải dưới, không tên kênh).
- Mẫu code: composition `Thumb-EP01-T1` trong `src/Root.tsx` (đổi ảnh và chữ, không viết lại từ đầu).
- Ảnh: `public/en-ep02/raw/` (xem `research/en-01/ep02-snake-oil/sources.md`).

## Việc

Dựng 2 composition `Thumb-EP02-T1`, `Thumb-EP02-T2` (1280×720), xuất bằng `npx remotion still`:

1. **T1:** ảnh hộp `objects/stanley-snake-oil-bottle-1905-cc0.jpg` cả khung. Chữ **"NO SNAKE"**. Dấu đỏ kiểu con dấu **"TESTED"** hoặc gạch chéo lên chữ "Snake" trên nhãn.
2. **T2:** trang `notice/fda-nj-4944-p592.jpg`, bút dạ vàng trên dòng kết quả xét nghiệm "light mineral oil" (đọc OCR `research/en-01/ep02-snake-oil/ocr/fda-nj-1917.txt` để tìm đúng dòng). Khoanh đỏ quanh **"$20"** (dòng phạt). Chữ **"NO SNAKE"** hoặc **"$20 FINE"**.
3. **Không** dùng hình người bản địa Mỹ hay tranh Kickapoo/"Indian Medicine Show" làm thumbnail (brief tập 2: tránh hình định kiến). Nếu ảnh hộp T1 có hình định kiến ở chỗ nổi bật thì crop bỏ đi. Không crop được thì báo ở mục "Cần Claude quyết".
4. Xem cả hai ở cỡ nhỏ (320×180) như trên điện thoại: chữ phải đọc được, dấu đỏ thấy rõ.

## Đầu ra (bắt buộc đủ)

- `out/brand/Thumb-EP02-T1.png`, `out/brand/Thumb-EP02-T2.png`, và một ảnh so sánh 2 mẫu ở cỡ nhỏ: `out/brand/Thumb-EP02-compare-small.jpg`.
- Code các composition trong `src/` (đăng ký trong `Root.tsx`).
- Báo cáo `docs/reports/T-EN24-antigravity-report.md`.

## Tự soát trước khi báo xong

- [ ] ≤ 4 chữ; góc phải dưới trống; không tên kênh.
- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` liệt kê đủ.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN24, chờ anh Tuấn chọn thumbnail", commit + push (không media).
