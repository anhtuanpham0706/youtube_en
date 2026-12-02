# T-EN10: Soát kịch bản tiếng Việt tập 2 với tư liệu gốc

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code · **Bước:** soát trước khi anh Tuấn duyệt B2 (thử nghiệm; không thay `fact-checker` ở B3)
- **Trần chi phí:** 0đ. Không đọc/sửa `.env`. **Không sửa kịch bản**, chỉ ghi nhận xét.

## Đầu vào

- Kịch bản: `research/en-01/ep02-snake-oil/script-vi.md` (S01–S56, mục "Dữ kiện cần kiểm").
- Tư liệu: `research/en-01/ep02-snake-oil/notes.md`, `sources.md`, `ocr/`, ảnh `public/en-ep02/raw/`.
- Luật nội dung: `docs/CHANNEL.md` mục "Luật nội dung".

## Việc

1. **Trích dẫn:** mỗi câu có nhãn [S …], [BT], [NJ], [Adams …]: mở OCR gốc, kiểm câu tiếng Việt nói đúng ý bản gốc, đúng trang/leaf. Ghi nguyên văn tiếng Anh (≤ 40 chữ) để Claude dùng cho bản EN.
2. **Mục "Dữ kiện cần kiểm":** với từng dòng, tìm trong OCR đã có (đặc biệt NJ 4944: lý do "misbranded"; Adams 1906: trang và nội dung "Red Clause"; ngày số Collier's). Tìm thêm trên Wikimedia Commons/archive.org nếu nhanh. Không vượt trang chặn bot.
3. **Hình:** mỗi file ghi ở cột "Hình" có tồn tại không, đúng nội dung không (ví dụ `stanley-p29-fair.jpg` là trang nào; `gaf-1906-p3-75m.jpg` có phải trang 3 không). Câu nào chưa có hình hợp thì đề xuất file khác trong `raw/`.
4. **Luật nội dung:** không tên kênh, không hứa lịch, 3 câu hỏi mở, hình không phải trang chữ ở mỗi phần (đếm theo phần), cách dùng hình người bản địa.
5. **Nhịp:** câu nào khó hiểu, lặp ý, hoặc quá dài khi đọc thành tiếng (ước tính, không chạy TTS).

## Đầu ra

- `docs/reviews/T-EN10-ep02-script-vi-check.md`, bảng: `câu | loại (trích/dữ kiện/hình/luật/nhịp) | vấn đề | bằng chứng (file + trang/leaf + nguyên văn) | đề xuất`. Mức: **P0** sai dữ kiện, **P1** thiếu nguồn hoặc hình sai, **P2** góp ý.
- Báo cáo `docs/reports/T-EN10-antigravity-report.md` theo `docs/templates/report.md` (≤ 40 dòng).

## Tự soát

- [ ] Mọi câu có nhãn nguồn đã đối chiếu OCR
- [ ] Mọi dòng "Dữ kiện cần kiểm" có kết luận: đúng / sai / không thấy nguồn
- [ ] Mọi file hình đã mở kiểm
- [ ] Không sửa `script-vi.md`

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` ("Xong T-EN10, chờ Claude"), commit + push.
