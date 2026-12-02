# T-EN09: Tìm tư liệu và rút ghi chú cho tập 2 "The Real Snake Oil Salesman"

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code · **Bước:** B1 (`docs/WORKFLOW.md`)
- **Trần chi phí:** 0đ. **Không ảnh/video AI**, không ảnh tô màu, không stock hiện đại. Không đọc/sửa `.env`.
- **Thứ tự:** làm sau T-EN06, **trước** T-EN07 (tập 2 phải chạy kịp lịch 1 tập/tuần; T-EN07 chờ anh Tuấn chọn giọng).

## Đầu vào

- Brief đã chốt: `research/en-01/ep02-snake-oil/brief.md` (bảng "Tư liệu cần tìm" 10 dòng, "Câu hỏi cần nguồn" 8 câu).
- Luật tư liệu: `docs/CHANNEL.md` ("Nguồn tư liệu", "Luật nội dung").
- Mẫu cách làm: tập 1 (`research/en-01/ep01-miller/sources.md`, `ocr/`, `public/en-ep01/raw/`).

## Việc

1. **Tải tư liệu** theo bảng 10 dòng trong brief. Mỗi dòng 1–4 ứng viên tốt nhất.
   - Sách/báo: bản scan trang (ảnh) **và** OCR (djvu/ALTO/txt) để sau này lấy tọa độ chữ.
   - Ảnh: cạnh dài ≥ 1600 px nếu có; > 15 MB thì nén JPG chất lượng 90.
   - Phim (dòng 5): lưu `public/en-ep02/film/` (không commit).
   - Lưu ảnh ở `public/en-ep02/raw/<nhóm>/...` (nhóm: `book`, `notice`, `colliers`, `fair`, `shows`, `ads`, `objects`, `lab`).
2. **Sổ nguồn** `research/en-01/ep02-snake-oil/sources.md`: mỗi file một dòng `file | mô tả | năm | nguồn gốc | link | giấy phép | đúng sự kiện hay minh họa`.
3. **Ghi chú** `research/en-01/ep02-snake-oil/notes.md` (Claude viết kịch bản chỉ từ file này, nên phải đủ và chính xác):
   - Theo từng "Câu hỏi cần nguồn" (1–8) trong brief: trích **nguyên văn ngắn** (≤ 40 chữ mỗi trích) kèm **nguồn + trang + link**. Không tìm được thì ghi "không thấy nguồn".
   - Mục "Chi tiết đắt giá": 10–20 trích dẫn hay nhất từ sách Stanley, biên bản phạt, Collier's, báo (lời quảng cáo, lời chứng, câu bình luận), mỗi trích có nguồn + trang.
   - Mục "Mốc thời gian": các năm/ngày quan trọng, mỗi mốc một nguồn.
   - Tối đa khoảng 4 trang A4. Không chép cả chương.
4. **Tờ xem nhanh** theo nhóm: `public/en-ep02/contact-sheet-raw.jpg` (rộng ≤ 1600 px, có nhãn tên file nhỏ; nhiều tờ thì `-1`, `-2`...).
5. Nguồn bị chặn bot (Chronicling America, loc.gov): **không vượt**; ghi tên + link vào báo cáo mục "Anh Tuấn tải tay".
6. Không viết kịch bản, không viết code dựng.

## Đầu ra (bắt buộc đủ)

- `public/en-ep02/raw/**` (ảnh, commit được), `public/en-ep02/film/*` (không commit)
- `research/en-01/ep02-snake-oil/sources.md`, `notes.md`, OCR trong `research/en-01/ep02-snake-oil/ocr/`
- `public/en-ep02/contact-sheet-raw*.jpg`
- Báo cáo `docs/reports/T-EN09-antigravity-report.md` theo `docs/templates/report.md`, thêm bảng `dòng brief | số ứng viên | thiếu gì` và bảng `câu hỏi 1–8 | có nguồn? | nguồn chính`

## Tự soát trước khi báo xong

- [ ] Có bản scan + OCR của sách Stanley và biên bản phạt (hai nguồn xương sống)
- [ ] Mọi file có dòng trong `sources.md`, có giấy phép; ảnh Smithsonian chỉ lấy loại CC0
- [ ] Mỗi câu hỏi 1–8 có trả lời hoặc ghi "không thấy nguồn"
- [ ] Không ảnh AI, không ảnh tô màu; không ảnh động vật máu me
- [ ] `notes.md` ≤ khoảng 4 trang, mọi trích có nguồn + trang

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` ("Xong T-EN09, chờ Claude"), commit + push (ảnh trong `raw/` và text được commit; phim, `out/` không commit). Ghi trong báo cáo dung lượng phim để anh Tuấn sao lưu Drive.
