# T-EN13: Review kịch bản tiếng Anh tập 1 như một video YouTube (độ hấp dẫn, giữ chân người xem)

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code (anh Tuấn yêu cầu) · **Bước:** soát lời trước khi đọc lại tập 1 bằng giọng ElevenLabs George (v5)
- **Trần chi phí:** 0đ. Không gọi ElevenLabs. Không đọc/sửa `.env`. **Không sửa kịch bản**, chỉ ghi nhận xét và đề xuất câu viết lại.

## Bối cảnh

Đây là **kịch bản lời đọc (voice-over) của một video YouTube** khoảng 14 phút, tập đầu tiên của kênh lịch sử tư liệu tiếng Anh The Crowd Ledger (khán giả Mỹ/Anh, 25–55 tuổi, thích chuyện lừa đảo, bong bóng, quảng cáo xưa). Giọng đọc đã chốt: ElevenLabs **George** (nam, giọng Anh, ấm, hơi mỉa mai nhẹ). Hình là tư liệu thật trước 1931 (trang sách, báo, ảnh, phim cũ), không có người dẫn trên hình. Người xem quyết định ở lại hay bấm đi trong **30 giây đầu**; nhiều người rời đi ở phút 1–2 nếu câu chuyện chưa có lý do để xem tiếp.

Kênh đang nuôi tương tác, không gấp ra tập. Mục tiêu là sửa lời **một lần cho tốt** trước khi tốn credit đọc lại cả tập. Tập 2 đã qua đúng kiểu review này (T-EN11, xem `docs/reviews/T-EN11-ep02-script-en-review.md` làm mẫu cách trình bày).

## Đầu vào

- Kịch bản: `research/en-01/ep01-miller/script-en.md` (S01–S111; nhãn `[...]` là nguồn, không đọc thành tiếng).
- **Lời sửa đã duyệt nhưng chưa ghép vào file:** `research/en-01/ep01-miller/v5-plan.md` mục 2. Bao gồm S109 thành "Next time", bỏ S111, và thêm Q1 sau S20, Q2 sau S98, Q3 thay S111. Review như thể các câu này đã có trong kịch bản.
- Tiêu đề: "The Ponzi Scheme Before Ponzi". Thumbnail đã chốt: `out/brand/Thumb-EP01-T1.png`.
- Nguồn kiểm: `research/en-01/ep01-miller/sources.md`, `fact-check.md`, `ocr/`; sách Train 1908 (archive.org `truestoriesofcri00trai`).
- Luật nội dung: `docs/CHANNEL.md` mục "Luật nội dung".

## Việc

1. **Đoạn đầu (trọng tâm: cold open S01–S08 và phần 1 tới khoảng S20, 0:00–1:30).** Trả lời và giải thích:
   - Câu đầu (S01) có đủ móc để giữ người xem qua 5 giây không? Nếu không, đề xuất 2–3 cách mở khác (viết thành câu tiếng Anh, chỉ dùng dữ kiện đã có trong kịch bản).
   - Trong 30 giây đầu, người xem có biết **video này hứa gì** và **vì sao phải xem tới cuối** không? Lời hứa ở S08 ("the person who ends up with the money isn't the one who started it") có đủ mạnh làm vòng mở không? Có quá dài hoặc quá trừu tượng không?
   - Có khớp tiêu đề "The Ponzi Scheme Before Ponzi" không? Người bấm vì tiêu đề có được trả công ngay không (chữ "Ponzi" xuất hiện ở giây thứ mấy)?
   - Chỗ nào chậm, giải thích dài, hoặc có thể làm người xem rời đi ở phút 1–2 (ví dụ đoạn tiểu sử và bucket shop S09–S14)?
   - Vòng mở nào được gieo ở đầu và trả lời ở đâu? Có khoảng nào dài mà không có câu hỏi treo mới không? Đề xuất thêm nếu thiếu.
2. **Cả bài (nhẹ hơn, tập này dài 14 phút):** đánh dấu đoạn nhịp chùng (người xem dễ tua hoặc rời đi). Ước lượng mốc phút theo khoảng 155 từ/phút. Đánh dấu câu quá dài khi đọc to, ý lặp, và đoạn có thể cắt để tập gọn lại mà không mất ý. Ghi rõ cắt câu nào và tiết kiệm bao nhiêu từ. Ba câu hỏi Q1–Q3 có đặt đúng chỗ và tự nhiên không. Đoạn kết có làm người xem muốn xem tập sau (snake oil) không.
3. **Hợp giọng George:** câu nào viết kiểu Mỹ quá hoặc khó đọc cho giọng Anh (từ, thành ngữ, cách đọc số và năm). Câu nào hợp để George nhấn mỉa mai. Không cần chạy TTS.
4. **Không** đổi dữ kiện. Mọi câu đề xuất viết lại chỉ được dùng dữ kiện đã có trong kịch bản, `sources.md` hoặc `fact-check.md`. Nếu nghi một dữ kiện sai, ghi vào "Cần Claude quyết", kèm trang Train.

## Đầu ra

- `docs/reviews/T-EN13-ep01-script-en-review.md`:
  - **Mục 1, Đoạn đầu:** chấm điểm 1–10 cho móc 5 giây, 30 giây, 90 giây, có lý do; 2–3 phương án mở đầu viết sẵn (tiếng Anh, ≤ 80 từ mỗi phương án).
  - **Mục 2, Bảng:** `câu | mức (P1 dễ mất người xem / P2 góp ý) | vấn đề | đề xuất viết lại`.
  - **Mục 3, Đề xuất cắt:** `câu | lý do | số từ bớt`, kèm tổng số từ sau khi cắt.
  - **Mục 4, Giọng George:** `câu | vấn đề | đề xuất`.
- Báo cáo `docs/reports/T-EN13-antigravity-report.md` theo `docs/templates/report.md` (≤ 40 dòng).

## Tự soát

- [ ] Đã trả lời đủ 5 câu hỏi ở mục 1 việc 1
- [ ] Có 2–3 phương án mở đầu viết sẵn, không thêm dữ kiện mới
- [ ] Đã tính lời sửa đã duyệt ở `v5-plan.md` mục 2
- [ ] Không sửa `script-en.md`

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN13, chờ Claude", commit + push.
