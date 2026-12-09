# T-EN37: B1 tư liệu tập 3 Brinkley + soát kịch bản nháp

- **Chủ:** Antigravity · **Giao:** 09/12/2026 bởi Claude Code · **Bước:** B1 (luật 2a nghiên cứu sâu) + soát B2
- **Trần chi phí:** 0đ. Không dịch vụ trả phí, không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- `research/en-01/ep03-brinkley/brief.md` (bảng tư liệu 8 dòng, rủi ro bản quyền), `notes-pre-b1.md` (mốc thời gian từ nguồn thứ cấp, chỗ lệch, "Chi tiết đắt", mục Thiếu), `script-vi.md` (nháp v1, 57 câu, có đoạn tiếng Anh 30 s đầu đã qua `voice_lint`).
- Thư mục: `public/en-ep03-brinkley/raw/`, `public/en-ep03-brinkley/film/` (mới; **không đụng** `public/en-ep03/` của Ponzi). Mẫu cách làm: `research/en-01/ep02-snake-oil/` (`sources.md`, `notes.md`).

## Việc

**Phần A. Tư liệu (B1):**
1. ≥ 30 hình dùng được, ≥ 3 phim (illustrative được, ghi rõ), ≥ 3 loại nguồn gốc độc lập; báo ≥ 3 tờ, nhiều ngày (ưu tiên 05–11/1930: FRC, hội đồng y khoa, tranh cử, kết quả, phiếu bị loại).
2. Nơi tìm: Chronicling America/LoC (nay có báo tới 1963), Kansas Memory, Wichita State SOAR, KU Archives, archive.org (Prelinger, sách/tạp chí 1920s), HathiTrust (FRC annual report 1930), Radio Digest 1930 (worldradiohistory.com). **Kiểm quyền từng tệp**; ảnh "rights mixed" phải có lý do PD (xuất bản trước 1931 không ghi bản quyền, hoặc chủ sở hữu ghi PD). Không dùng Time/Life, kho trả phí, watermark.
3. `notes.md` (nguồn **gốc**, có ngày/trang) lấp mục "Thiếu" trong `notes-pre-b1.md`, nhất là: lời "No. 61 … ten years", quy định "J. R. Brinkley", số phiếu 1930 chính thức, ước tính phiếu bị loại, lời Woodring thừa nhận, ngày hội đồng thu hồi, loạt Kansas City Star, Radio Digest. Mục **"Chi tiết đắt"** 5–10 mục có nguồn gốc. Có biến thể viết tên bị loại thật nào được báo đăng không (cho S41)?
4. `sources.md`, `refs.md` (5–8 video/bài/sách để hiểu, kể cả video XERF 275 nghìn view `https://youtu.be/OpozgLldN-U`: góc kể, câu hỏi người xem; không dùng hình/lời).
5. `public/en-ep03-brinkley/contact-sheet-raw.jpg`; mở xem, loại ảnh sai người (nhiều "Brinkley" khác: David Brinkley, thị trấn Brinkley AR), ảnh hiện đại.

**Phần B. Soát kịch bản nháp** → `docs/reviews/T-EN37-ep03-script-vi-review.md`:
1. Mỗi câu S01–S57: **Đúng / Sai / Chưa có nguồn gốc** theo tư liệu tìm được, kèm nguồn.
2. **Giữ chân:** 40 s đầu có đủ móc không (lá phiếu, con số, câu hỏi, chuyển sang radio)? Có chỗ nào > 20 s không có thông tin mới hoặc hình mới? Đề xuất cụ thể, không viết lại cả đoạn.
3. **Hình:** câu nào chưa có hình phù hợp từ tư liệu tìm được.
4. Ý kiến 3 câu hỏi mở cuối `script-vi.md`.

## Đầu ra

- `public/en-ep03-brinkley/raw/`, `film/`, `contact-sheet-raw.jpg`
- `research/en-01/ep03-brinkley/notes.md`, `sources.md`, `refs.md`
- `docs/reviews/T-EN37-ep03-script-vi-review.md`
- Báo cáo `docs/reports/T-EN37-antigravity-report.md`: đếm hình/phim/nguồn so mức tối thiểu, việc cần anh Tuấn tải tay (kèm URL).

## Tự soát

- [ ] ≥ 30 hình, ≥ 3 phim, ≥ 3 loại nguồn; mỗi tệp có dòng `sources.md` (URL, giấy phép, lý do PD).
- [ ] Đã xem contact sheet, loại ảnh sai người/hiện đại.
- [ ] Không sửa `script-vi.md` (chỉ ghi vào review).

## Không làm

Không viết lại kịch bản, không chạy `fact-checker`, không tạo ảnh AI. Chỗ không làm được ghi "Cần Claude quyết".

## Xong thì

Ghi "Xong T-EN37, chờ Claude" vào dòng Antigravity trong `docs/STATE.md`, commit + push (không media).
