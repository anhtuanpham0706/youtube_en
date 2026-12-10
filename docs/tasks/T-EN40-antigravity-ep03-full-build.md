# T-EN40: tập 3, sửa hook rồi dựng cả tập (B6)

- **Chủ:** Antigravity · **Giao:** 10/12/2026 bởi Claude Code · **Bước:** B6 trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. Không `--go`, không đọc lại giọng, không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- `docs/reviews/T-EN39-hook-review.md` (8 P1, 11 P2, mốc giây + cách sửa), `docs/reviews/T-EN39-ep03-crosscheck.md`.
- `research/en-01/ep03-brinkley/shotlist.md` (78 cảnh), `script-en.md`, `fact-check.md`, `sources.md`; giọng `public/en-ep03-brinkley/vo/`; code `src/episodes/EnEp03Brinkley.tsx`.

## Việc

1. **Tư liệu trước:**
   - **Bản đồ (2 P0):** tìm bản đồ PD thật: (a) bang Kansas có Milford hoặc Junction City, ~1900–1930; (b) cả nước Mỹ có Kansas, Texas, biên giới Mexico (Library of Congress, Wikimedia, archive.org). Mở ảnh kiểm, ghi nguồn + giấy phép vào `sources.md`, ghi rõ 2 file cũ sai. Không có thì giữ bản đồ tự vẽ, nhãn "Illustration".
   - **Phim `wheats-worth`:** mở trang archive.org kiểm năm và giấy phép (mã "19_36_01_01" có thể là mã giờ hoặc năm 1936). Không chắc năm thì nhãn chỉ "(illustrative)", không ghi năm. Giấy phép không rõ PD thì bỏ hẳn, gỡ cả khỏi hook.
   - **Đồng ruộng (cảnh 23, 34):** tìm 1 phim PD nông trại Mỹ thập niên 1920–30 (Prelinger, NARA). Không có thì dùng KINO máy kéo, nhãn "(illustrative)".
2. **Sửa hook:** đủ 8 P1 và các P2 trong hook-review. Riêng hai P2 lặp cả tập phải sửa ở component dùng chung trước khi dựng tiếp: nhãn "Illustration" đọc được trên điện thoại; `DateTag` không hiện ô đỏ trống. **Tập 1–2 không được đổi hình** (thêm prop, giữ mặc định cũ).
3. **Dựng hết cảnh 14–78** theo shotlist, với các sửa từ duyệt chéo:
   - Cảnh bếp (34, 35, 50, 67): không dùng đoạn FORD từ 2:16 nếu nhìn ra thập niên 1930–40.
   - Ảnh dưới ~620 px: đặt `Print` trên `Desk` hoặc `FramedFilm`, không phóng cận.
   - Một chân dung không lặp quá 2 lần trong một phần; bưu thiếp và ảnh Bain là một tấm.
   - Cảnh 63 và 65: không hiện số phiếu chính xác của Brinkley, chỉ "180,000+".
   - Lời KFKB ngoài tr. 3, 12, 13, 165: chỉ thẻ chữ, không dựng giả trang.
4. Nhạc, tiếng như tập 2 (−14,5 LUFS). S35–S39 và S81–S82 hạ nhẹ, không hiệu ứng vui.
5. Render `out/en-ep03/en-ep03-v1.mp4`, `-phone.mp4` (< 120 MB), `.srt` (`scripts/make_srt.py`), tờ khung `sheet-v1-*.jpg`, `soat.mjs … --ra out/en-ep03/soat-v1 --loai dai`.

## Đầu ra

Các tệp trên + báo cáo `docs/reports/T-EN40-antigravity-report.md` (≤ 50 dòng): bảng 8 P1 + 11 P2 (đã sửa/không, vì sao), tư liệu mới, tỷ lệ trang chữ, danh sách `GIỮ`, chỗ khác shotlist.

## Tự soát

- [ ] `npx tsc --noEmit -p .` 0 lỗi; tập 1–2 không đổi.
- [ ] Đủ 90 câu, dài ~10:33 + đuôi; 0 khung đen. **Xem bằng mắt khung đầu và cuối của mọi `FilmClip`** (bảng chữ phim câm không được lọt).
- [ ] Không khoảng > 4 s không có sự kiện; không cảnh > 20 s; chữ/số không hiện trước lời (so `timing.json`).
- [ ] Chữ không che mặt; nhãn đủ và đọc được; mọi trích dẫn trên hình khớp ảnh gốc.

## Không làm

Không sửa `script-en.md`, `fact-check.md`. Không đụng `public/en-ep03/`. Giọng S43 để Claude quyết.

## Xong thì

Ghi "Xong T-EN40, chờ Claude" vào dòng Antigravity trong `docs/STATE.md`, commit + push (không media).
