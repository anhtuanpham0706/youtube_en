# T-EN29: đánh bóng hiệu ứng đợt 1 (7 P2 sau soát FX-Lab v2)

- **Chủ:** Antigravity · **Giao:** 06/12/2026 bởi Claude Code · **Bước:** nâng cấp thư viện (trước shotlist tập 3)
- **Trần chi phí:** 0đ. Không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- Soát: `docs/reviews/T-EN28-fx-lab-v2-review.md` (mục P2, có mốc giây).
- Code: `src/en-fx/wave1.tsx`, `cards.tsx`, `theme.ts`, `src/episodes/FxLab.tsx`, mẫu SFX đang dùng.

Luật chung như T-EN25/28: chỉ thêm prop **tùy chọn**, không đổi mặc định mà tập 1–2 đang dùng.

## Việc

1. `PaperLineChart`: số vạch và nhãn ngày lên **30 px** (ở 1080p), nhãn đơn vị **28 px**.
2. `PaperLineChart`: thêm `marks[].pos?` (`above|below|left|right`). Trong demo, đặt nhãn "Collapse" sao cho không đè đường đi xuống (28,5–30 s).
3. `PaperLineChart`: bỏ ngày trong nhãn "Peak" của demo, vì ngày đã có trên trục X.
4. `ChapterCard` có `bgSrc`: độ mờ nền 12 → **18 px**. Ở 46,5 s, chữ lớn trong ảnh nền không còn đọc được.
5. SFX `paper`: chuẩn hóa mẫu tiếng để đỉnh khoảng −14 dBFS như các SFX khác. Hiện chỉ khoảng −30 dBFS ở các mốc 1,1 / 30,1 / 56,8 / 57,8 s.
6. `wave1.tsx`: đưa 7 mã màu đang viết thẳng trong code vào token `C`.
7. `DualQuote`: từ sắp đổi đỏ chỉ in đậm từ lúc đổi màu (mốc `at`), không in đậm từ khung đầu.
8. `SKILL.md` mục 4: thêm `marks[].pos`.
9. Render lại `FX-Lab` v3 (720p, có SFX). Ghi dung lượng file vào báo cáo; v2 nặng 28,3 MB.

## Đầu ra (bắt buộc đủ)

- Code, `out/fx-lab/fx-lab-v3.mp4`, `out/fx-lab/sheet-v3-*.jpg` (1 s/khung), `out/fx-lab/still-1080-paperlinechart-v3.jpg`.
- Báo cáo `docs/reports/T-EN29-antigravity-report.md` theo mẫu: sửa từng mục 1–7 thế nào. Đính số chính của `soat.mjs` (`docs/WORKFLOW.md` mục 2c).

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` đủ.
- [ ] Zero-diff tập 1–2 như T-EN28 (5 khung mỗi tập).
- [ ] `node ~/Downloads/youtube-machine/tools/soat.mjs out/fx-lab/fx-lab-v3.mp4 --ra out/fx-lab/soat-v3 --loai dai` (không có ffmpeg trong PATH thì ghi vào "Lệch so với task").
- [ ] Đỉnh SFX `paper` đo được khoảng −14 dBFS.

## Không làm

- Không đổi kịch bản hay shotlist. Chỗ không làm được thì ghi vào "Cần Claude quyết".

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN29, chờ Claude", rồi commit + push (không media).
