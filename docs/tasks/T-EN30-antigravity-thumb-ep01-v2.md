# T-EN30: thumbnail tập 1 dễ hiểu hơn (thay N3 đang chạy)

- **Chủ:** Antigravity · **Giao:** 06/12/2026 bởi Claude Code · **Bước:** B11 (học từ số liệu) → B10 thumbnail
- **Trần chi phí:** 0đ. Không ảnh/video AI. Không đọc/sửa `.env`.

## Vì sao

Tập 1 ("The Ponzi Scheme Before Ponzi") có 166 lượt hiển thị nhưng CTR chỉ 0,6% (1 lượt xem), số liệu Studio đến 06/12. N3 hiện đang dùng (đám đông + `520% SWINDLE`) có hai vấn đề với người xem Mỹ lướt qua:

- "520%" không nói lên điều gì nếu chưa biết chuyện.
- "Swindle" chung chung, không nối với tiêu đề.

Từ khán giả đã biết là **Ponzi**, còn lời hứa dễ hiểu ngay là **10% mỗi tuần**. Thumbnail mới phải nối với tiêu đề và hiểu được trong 1 giây.

## Đầu vào

- Code: `src/brand/Brand.tsx` (`ThumbEp01N1..N3`), `src/Root.tsx`.
- Ảnh: `public/en-ep01/raw/loc-bain-1915-ponzi.jpg` (Ponzi, LoC Bain), ảnh đám đông của N3, tờ $10 của N2.
- Quy luật: `research/thumb-ref/thumb-survey.md` (≤ 4 chữ, nền tối, mặt người, góc phải dưới trống) và `docs/BRAND.md` mục 6.

## Việc

Dựng 3 bản mới, đặt id `Thumb-EP01-V1`, `V2`, `V3` (chỉ thêm, không sửa N1–N3):

1. **V1 "BEFORE PONZI":** ảnh Ponzi chiếm khoảng nửa phải, đen trắng tương phản cao, có dấu X đỏ hoặc gạch đỏ chéo trên mặt (vẫn nhận ra mặt). Bên trái để chữ vàng lớn `BEFORE` / `PONZI`, kèm chữ nhỏ `1899` trong hộp đỏ.
2. **V2 "10% A WEEK":** ảnh đám đông của N3 làm nền, phủ tối. Chữ lớn `10%` / `A WEEK` có dấu `!`, kèm hộp đỏ nhỏ `1899`. Đây là lời hứa vô lý, thêm cảnh người ta chen nhau nộp tiền.
3. **V3 kết hợp:** mặt Ponzi nhỏ mờ ở góc trái trên, kèm nhãn nhỏ `PONZI 1920`. Mũi tên đỏ trỏ ngược thời gian sang chữ lớn `1899` / `10% A WEEK`. Ý: có người làm trước Ponzi 21 năm.
4. Ảnh so cỡ trang chủ:

   ```
   node ~/Downloads/youtube-machine/tools/thumbnail/lam-thumbnail.mjs so out/brand/Thumb-EP01-N3.png out/brand/Thumb-EP01-V1.png out/brand/Thumb-EP01-V2.png out/brand/Thumb-EP01-V3.png --ra out/brand/Thumb-EP01-V-compare.jpg
   ```

   (Nếu công cụ chỉ nhận 3 ảnh thì chạy 2 lần, hoặc ghép tay bằng ffmpeg ở cỡ 320×180.)

## Đầu ra (bắt buộc đủ)

- `out/brand/Thumb-EP01-V1.png`, `V2.png`, `V3.png` (1280×720) và `out/brand/Thumb-EP01-V-compare.jpg`.
- Báo cáo `docs/reports/T-EN30-antigravity-report.md`: mỗi bản dùng ảnh nào, chữ gì, đọc được ở 320×180 không.

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` có 3 id mới.
- [ ] Mỗi bản ≤ 4 chữ lớn (không tính `1899`), góc phải dưới trống (chỗ YouTube hiện thời lượng).
- [ ] Đọc được ở 320×180 trên ảnh so sánh.
- [ ] Không chữ nào sai sự thật: Miller hứa 10%/tuần, năm 1899; ảnh Ponzi ghi đúng là Ponzi, không gán là Miller.

## Không làm

- Không sửa N1–N3, tiêu đề, video. Không tạo ảnh AI. Chỗ không làm được ghi vào "Cần Claude quyết".

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN30, chờ Claude", commit + push (không media).
