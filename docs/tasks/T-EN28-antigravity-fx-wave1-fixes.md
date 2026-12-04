# T-EN28: sửa hiệu ứng đợt 1 theo soát FX-Lab

- **Chủ:** Antigravity · **Giao:** 05/12/2026 bởi Claude Code · **Bước:** nâng cấp thư viện
- **Trần chi phí:** 0đ. Không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- Soát: `docs/reviews/T-EN27-fx-lab-review.md` + ảnh `docs/reviews/img/T-EN27-fx-lab/`.
- Code: `src/en-fx/wave1.tsx`, `cards.tsx`, `type.tsx`, `src/episodes/FxLab.tsx`.

## Việc

Luật chung giữ như T-EN25: chỉ thêm prop **tùy chọn**, không đổi mặc định của component tập 1–2 đang dùng.

1. **P1 `BarCompare`:** thêm `max?`; khi `unit="%"` thì mặc định `max = 100`. Số đếm không được vượt giá trị cuối (bỏ lỗi đếm tới "1%" rồi đổi "< 0.5%": cho phép `display?` là chuỗi hiển thị riêng). Nguồn chỉ ghi một lần.
2. **P1 `DualQuote`:**
   - `clash` đổi thành `{w, at}[]`: mỗi từ đổi đỏ đúng mốc lời của nó.
   - Nền drift 1,00→1,10, blur khoảng 6 px.
   - Màu đỏ lấy từ token `C` (thêm token mới nếu `C.red` quá tối trên nền đen), không viết mã màu thẳng trong code.
   - Không mở cảnh bằng khung gần đen: câu trên hoặc nền phải hiện ngay frame đầu.
3. **P1 nội dung demo:** thay câu DualQuote trong `FxLab.tsx` bằng **nguyên văn có thật**. Câu trên lấy từ booklet 1897 (`research/en-01/ep02-snake-oil/ocr/stanley-1897.txt`). Câu dưới lấy từ N.J. 4944 (`ocr/fda-nj-1917.txt`), ví dụ đoạn "light mineral oil". Nguồn ghi đúng năm 1917. `BigNumber equiv` trong demo đổi thành giá trị giả rõ ràng ("≈ $X today") để không ai chép nhầm vào tập.
4. **`PaperLineChart`** (tập 3 cần dùng):
   - Thêm trục Y có 3–4 vạch số + nhãn đơn vị.
   - Trục X theo **thời gian thật**: `x` là ngày, khoảng cách tỷ lệ theo ngày.
   - `points[i].at` phải có tác dụng: đường vẽ tới điểm i đúng mốc lời.
5. **P2 nhỏ:**
   - `ExcerptPopout`: box rộng thì thu nhỏ ảnh nền để khối nổi vẫn đạt khoảng 1,15×; chừa lề chữ trong khối (padding).
   - `DossierCard`: thêm tiếng gõ theo từng dòng.
   - `ChapterCard`/`EpEndCard` có `bgSrc`: nền tối thêm (độ sáng ≤ 20 %), mờ thêm; nhận `bgTag?` để hiện `SourceTag` cho ảnh nền.
   - `EpEndCard` có `bgSrc`: không mở bằng khung gần đen.
6. **SKILL.md mục 4:** bổ sung các prop còn thiếu (`ExcerptPopout.filter`, `FramedFilm.crop/filter`) và mọi prop mới của task này.
7. Render lại `FX-Lab` (720p) **có âm thanh** (SFX), xuất thêm still 1080p cho 3 cảnh `DualQuote`, `BarCompare`, `PaperLineChart`.

## Đầu ra (bắt buộc đủ)

- Code + `out/fx-lab/fx-lab-v2.mp4` + `out/fx-lab/sheet-v2-*.jpg` (1 s/khung) + `out/fx-lab/still-1080-*.jpg`.
- Báo cáo `docs/reports/T-EN28-antigravity-report.md`: từng dòng P1/P2 của T-EN27 đã sửa thế nào.

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` đủ.
- [ ] Zero-diff tập 1–2 như T-EN25 (5 khung mỗi tập).
- [ ] FX-Lab không cảnh nào đứng yên > 2 s, không khung gần đen ở đầu cảnh.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN28, chờ Claude (soát FX-Lab v2)", commit + push (không media).
