# T-EN42: tập 3 bản v3, sửa nốt và kiểm năm/quyền ảnh (B8)

- **Chủ:** Antigravity · **Giao:** 10/12/2026 bởi Claude Code · **Bước:** B8 trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. Không `--go`, không đọc lại giọng, không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

`docs/reviews/T-EN41-v2-cut-review.md` (1 P0, 2 P1, 12 P2, kèm cách sửa), `src/episodes/EnEp03Brinkley.tsx`, `research/en-01/ep03-brinkley/sources.md`.

## Việc

1. **Kiểm năm và quyền mọi ảnh/phim đang dùng trong v2, làm trước khi render.** Mở trang gốc (Commons, LoC, NARA, archive.org) của từng tệp, so năm chụp, địa điểm, giấy phép với `sources.md` và nhãn trên hình. Ghi bảng vào báo cáo: tệp · năm thật · quyền · nhãn đang ghi · đúng/sai · link đã mở. Không mở được thì ghi "chưa kiểm", không đoán.
   - Sai nhãn: sửa nhãn. Không chứng minh được PD: thay ảnh. Cùng sửa `sources.md`.
2. **P0:** bỏ ảnh `mrs-fresdahl-ballot` (chụp 1948) khỏi 0:00 và 7:33 theo cách sửa trong review. Khung mở đầu phải có hình động ngay từ khung 0.
3. **P1-1** (4:19 phiếu bầu thay phiếu mua báo) và **P1-2** (nhãn 9:28 → "Illustration · per later biographies").
4. **P2:** sửa hết các dòng 0đ trong review.
5. Render lại đoạn đổi rồi ghép (hoặc cả tập): `out/en-ep03/en-ep03-v3.mp4`, `-phone.mp4`, `.srt`, `sheet-v3-*.jpg`, `soat.mjs … --ra out/en-ep03/soat-v3 --loai dai`.

## Đầu ra

Các tệp trên + `docs/reports/T-EN42-antigravity-report.md` (≤ 60 dòng): bảng sửa (mốc v3, khung đã mở) + bảng năm/quyền ảnh.

## Tự soát

- [ ] Mở khung thật ở mọi mốc đã sửa; tiếng v3 không lệch v2; 0 khung đen.
- [ ] Chữ không hiện trước lời, không đè mặt/phụ đề; ảnh mới thêm không lặp quá 2 lần một phần.
- [ ] `npx tsc --noEmit -p .` 0 lỗi; tập 1–2 không đổi hình.

## Không làm

Không sửa `script-en.md`, `fact-check.md`. Không đụng `public/en-ep03/`. Giọng S43 chờ anh Tuấn.

## Xong thì

Ghi "Xong T-EN42, chờ Claude" vào dòng Antigravity trong `docs/STATE.md`, commit + push (không media).
