# T-EN39: tập 3 duyệt chéo rồi dựng 60 giây đầu (B6a)

- **Chủ:** Antigravity · **Giao:** 10/12/2026 bởi Claude Code (anh Tuấn bảo "duyệt chéo rồi dựng") · **Bước:** B6a trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. Không `--go`, không đọc lại giọng, không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- `research/en-01/ep03-brinkley/`: `script-en.md` (90 câu), `fact-check.md`, `notes.md`, `sources.md`, `shotlist.md`.
- Giọng: `public/en-ep03-brinkley/vo/` (`narration.wav`, `timing.json`, 10:33). Ảnh/phim: `public/en-ep03-brinkley/`.
- Code: `src/en-fx/`, `src/episodes/EnEp02SnakeOil.tsx` (mẫu), skill `.agents/skills/style-archival-crowd-doc/SKILL.md`.

## Phần A. Duyệt chéo → `docs/reviews/T-EN39-ep03-crosscheck.md` (tối đa 60 dòng)

Đọc độc lập, đừng chiều theo Claude. Mỗi mục ghi mức **P0** (sai sự thật / hỏng), **P1** (nên sửa trước khi dựng), **P2**.

1. **Kịch bản:** câu nào trong `script-en.md` còn lệch `fact-check.md` hoặc ảnh gốc; câu nào nghe không tự nhiên với người Mỹ; chỗ nào > 20 s không có tin mới. 30 giây đầu có khiến người xem ở lại không, vì sao?
2. **Giọng:** chép lại `narration.wav` bằng công cụ miễn phí có sẵn trên máy (whisper/MMS_FA), so từng câu với `script-en.md`: thiếu chữ, đọc sai, vấp. Kiểm riêng "KFKB", "Fishbein", "Woodring", "inimical", "Topeka" và khoảng nghỉ quá dài/ngắn. Ghi câu + mốc giây.
3. **Shotlist:** ảnh nào không có chi tiết mà shotlist đòi (mở ảnh kiểm); mốc chữ nào không có trong `timing.json`; ảnh nào quá nhỏ để phóng. Phim `henry-ford-farm-1926` có đúng thập niên 1920 không (cảnh bàn ăn trông muộn hơn)? Không chắc thì chỉ ghi "(illustrative)", không ghi năm.

**Cổng:** có P0, hoặc P1 đòi đổi lời đọc → vẫn dựng phần B nếu 60 s đầu không bị ảnh hưởng, còn chỗ đó để Claude quyết. P1/P2 về hình thì tự sửa khi dựng và ghi lại. Không tự sửa `script-en.md`.

## Phần B. Dựng 60 giây đầu

1. `src/episodes/EnEp03Brinkley.tsx` (id `EN-EP03-Brinkley`, 1920×1080, 30 fps), đăng ký trong `Root.tsx`; dựng cảnh 1–13 theo shotlist (S01 → hết S12, ~71 s).
2. Component mới cần cho đoạn này: `WriteIn` (lá phiếu + bút chì), đặt ở `src/en-fx/`. Nét chữ viết tay tự nhiên, không phải font máy chạy từ trái sang.
3. Nhạc, tiếng, độ to như tập 2 (mục tiêu −14,5 LUFS).
4. Render `out/en-ep03/en-ep03-hook-v1.mp4` + bản điện thoại < 30 MB + tờ khung 1 s/khung `out/en-ep03/sheet-hook-v1.jpg` (rộng ≤ 1600 px).
5. `node ~/Downloads/youtube-machine/tools/soat.mjs out/en-ep03/en-ep03-hook-v1.mp4 --ra out/en-ep03/soat-hook-v1 --loai dai`.

## Đầu ra

- `docs/reviews/T-EN39-ep03-crosscheck.md`; code; các tệp `out/en-ep03/` trên.
- Báo cáo `docs/reports/T-EN39-antigravity-report.md` (≤ 40 dòng): số P0/P1/P2, số chính `soat.md`, số lần đổi cảnh 30 s đầu, chỗ làm khác shotlist.

## Tự soát

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` có id mới; tập 1–2 không đổi.
- [ ] ≥ 10 lần đổi cảnh trong 30 s đầu; không khoảng > 4 s không có sự kiện hình; không khung đen.
- [ ] Số/chữ không hiện trước lời; nhãn "(illustrative)"/"Illustration" đủ.
- [ ] Xem tờ khung và bản thu nhỏ cỡ điện thoại.

## Không làm

Không dựng cả tập (Claude soát hook đạt rồi mới giao tiếp). Không sửa `script-en.md`, `fact-check.md`. Không đụng `public/en-ep03/` (Ponzi). Chỗ không làm được ghi "Cần Claude quyết".

## Xong thì

Ghi "Xong T-EN39, chờ Claude" vào dòng Antigravity trong `docs/STATE.md`, commit + push (không media).
