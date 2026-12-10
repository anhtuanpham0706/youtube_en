# T-EN41: tập 3 bản v2, sửa theo cut-review (B8)

- **Chủ:** Antigravity · **Giao:** 10/12/2026 bởi Claude Code · **Bước:** B8 trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. Không `--go`, không đọc lại giọng, không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

`docs/reviews/T-EN40-v1-cut-review.md` (2 P0, 13 P1, 18 P2, có cách sửa), ảnh lỗi `docs/reviews/img/T-EN40-v1/p0-p1.jpg`, `src/episodes/EnEp03Brinkley.tsx`, `research/en-01/ep03-brinkley/`.

## Việc

1. Sửa **đủ 2 P0 và 13 P1**. Chốt của Claude:
   - **Lịch:** 1/11/1930 là thứ Bảy, 4/11 thứ Ba, 17/11 thứ Hai.
   - **S81:** bỏ "COURT RECORD"; nhãn ghi đúng nguồn thứ cấp trong `fact-check.md`. Chữ hiện theo lời, đọc được trên điện thoại, không hiệu ứng.
   - **CHARLATAN / FINISHED / LIBEL SUIT LOST:** đặt trên ảnh Brinkley, hoặc thẻ chữ có tên người bị nói tới. Không để trên mặt Fishbein.
   - **Phim Nhà Trắng:** tối đa 2 lần cả tập, không chữ nào gợi đó là Kansas. Ba chỗ còn lại thay bằng tư liệu có sẵn (WriteIn, phim gặt lúa, bản đồ Kansas) hoặc phim đám đông/phòng phiếu PD khác, nhãn "(illustrative)".
   - **Ảnh mổ 1921:** nhãn "Brinkley's operating room, 1921 (illustrative)"; bỏ chữ "LIVE".
   - **Nguồn biểu đồ:** 217,171 và 216,920 là số phê chuẩn cuối (`notes.md` dòng 110), không phải số của Tribune: ghi "Official count, 1930", bỏ tên báo.
   - **Phụ đề cháy** không được đè chữ/nhãn trên hình: đặt lại vị trí hình ở các cảnh bị nêu.
2. P2: sửa hết các dòng 0đ, **bắt buộc** có: lệch ngoặc kép phụ đề; số chạy 0:10 không hiện số lẻ; 3,5 s cuối giữ nhạc nền rồi nhỏ dần.
3. Render `out/en-ep03/en-ep03-v2.mp4`, `-phone.mp4` (< 120 MB), `.srt`, `sheet-v2-*.jpg`, `soat.mjs … --ra out/en-ep03/soat-v2 --loai dai`. Mục tiêu mp4 ≤ 400 MB (crf cao hơn một chút, hình không xấu đi). Render lại đoạn thay đổi rồi ghép cũng được, miễn tiếng không lệch.

## Đầu ra

Các tệp trên + `docs/reports/T-EN41-antigravity-report.md` (≤ 45 dòng): bảng từng P0/P1/P2 → đã sửa thế nào, **mốc giây v2 và đã mở khung nào kiểm**.

## Tự soát

- [ ] Mở khung thật tại mỗi mốc P0/P1 trong v2; `soat.mjs` không bắt được các lỗi này.
- [ ] Mọi dấu tô/gạch nằm đúng chữ. Chữ không hiện trước lời. Không khoảng > 4 s không có sự kiện.
- [ ] `npx tsc --noEmit -p .` 0 lỗi; tập 1–2 không đổi hình.

## Không làm

Không sửa `script-en.md`, `fact-check.md`. Không đụng `public/en-ep03/`. Giọng S43 chờ anh Tuấn.

## Xong thì

Ghi "Xong T-EN41, chờ Claude" vào dòng Antigravity trong `docs/STATE.md`, commit + push (không media).
