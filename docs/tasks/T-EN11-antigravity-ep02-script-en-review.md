# T-EN11: Review kịch bản tiếng Anh tập 2 như một video YouTube (độ hấp dẫn, giữ chân người xem)

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code (anh Tuấn yêu cầu) · **Bước:** soát trước B4/B5
- **Trần chi phí:** 0đ. Không đọc/sửa `.env`. **Không sửa kịch bản**, chỉ ghi nhận xét và đề xuất câu viết lại.

## Bối cảnh

Đây là **kịch bản lời đọc (voice-over) của một video YouTube** khoảng 11 phút, kênh lịch sử tư liệu tiếng Anh (khán giả Mỹ/Anh, 25–55 tuổi, thích chuyện lừa đảo, bong bóng, quảng cáo xưa). Hình là tư liệu thật trước 1931 (trang sách, báo, ảnh, phim cũ), không có người dẫn trên hình. Người xem quyết định ở lại hay bấm đi trong **30 giây đầu**; nhiều người rời đi ở phút 1–2 nếu câu chuyện chưa có lý do để xem tiếp.

## Đầu vào

- Kịch bản: `research/en-01/ep02-snake-oil/script-en.md` (v2, S01–S81; nhãn `[...]` là nguồn, không đọc thành tiếng; `[Q]` là câu hỏi mở).
- Tiêu đề dự kiến: "The Real Snake Oil Salesman". Thumbnail chưa làm.
- Tư liệu kiểm trang: `research/en-01/ep02-snake-oil/ocr/great-american-fraud-1906.txt`, archive.org `greatamericanfra00adam`.
- Luật nội dung: `docs/CHANNEL.md` mục "Luật nội dung".

## Việc

1. **Đoạn đầu (trọng tâm, S01–S15, khoảng 0:00–1:30):** trả lời và giải thích:
   - Câu đầu tiên (S01) có đủ móc để giữ người xem qua 5 giây không? Nếu không, đề xuất 2–3 cách mở khác (viết thành câu tiếng Anh, chỉ dùng dữ kiện đã có trong kịch bản).
   - Trong 30 giây đầu (khoảng S01–S07, ~75 từ) người xem có biết **video này hứa gì** và **vì sao phải xem tới cuối** không? Câu "Everything except snake." có đủ mạnh làm điểm treo không?
   - Có khớp với tiêu đề "The Real Snake Oil Salesman" không (người bấm vào vì tiêu đề có thấy được trả công ngay không)?
   - Chỗ nào chậm, giải thích dài, hoặc có thể làm người xem rời đi ở phút 1–2 (ví dụ đoạn tiểu sử S08–S15)?
   - Có "vòng mở" (câu hỏi, bí ẩn) nào được gieo ở đầu và trả lời ở cuối không? Đề xuất thêm nếu thiếu.
2. **Cả bài (nhẹ hơn):** đánh dấu những đoạn nhịp chùng (người xem dễ tua hoặc rời đi), câu quá dài khi đọc to, ý lặp. Ba câu hỏi `[Q]` có tự nhiên không. Đoạn kết có làm người xem muốn xem tập sau không.
3. **Đoạn mới thêm ở v2** (bảng "Đoạn thêm ở v2" cuối kịch bản): kiểm số trang thật trong sách Adams 1906 cho S35–S40 và S47–S50; kiểm câu "They have faith in Peruna" là lời của ai theo đúng văn bản. Ghi nguyên văn ≤ 40 chữ.
4. **Không** đổi dữ kiện. Mọi câu đề xuất viết lại chỉ được dùng dữ kiện đã có trong kịch bản hoặc `notes.md`.

## Đầu ra

- `docs/reviews/T-EN11-ep02-script-en-review.md`:
  - **Mục 1 Đoạn đầu:** chấm điểm 1–10 cho móc 5 giây, 30 giây, 90 giây, có lý do; 2–3 phương án mở đầu viết sẵn (tiếng Anh, ≤ 80 từ mỗi phương án).
  - **Mục 2 Bảng:** `câu | mức (P1 dễ mất người xem / P2 góp ý) | vấn đề | đề xuất viết lại`.
  - **Mục 3 Kiểm trang đoạn v2:** `câu | trang thật | nguyên văn | đúng/sai`.
- Báo cáo `docs/reports/T-EN11-antigravity-report.md` theo `docs/templates/report.md` (≤ 40 dòng).

## Tự soát

- [ ] Đã trả lời đủ 5 câu hỏi ở mục 1 việc 1
- [ ] Có 2–3 phương án mở đầu viết sẵn, không thêm dữ kiện mới
- [ ] Đã kiểm trang thật cho S35–S40, S47–S50
- [ ] Không sửa `script-en.md`

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` ("Xong T-EN11, chờ Claude"), commit + push.
