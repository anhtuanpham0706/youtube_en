# T-EN35: thumbnail khuôn mới, tập 3 (mới) + tập 2 (làm lại để so)

- **Chủ:** Antigravity · **Giao:** 09/12/2026 bởi Claude Code · **Bước:** B10 thumbnail
- **Trần chi phí:** 0đ. Không ảnh/video AI. Không đọc/sửa `.env`.

## Vì sao

Anh Tuấn chốt tập 3: **"The Real Reason Ponzi Collapsed in 19 Days"**. Đối thủ (lưới ảnh anh gửi 09/12) có khuôn rõ hơn thumbnail tập 1–2 của mình: mặt người cắt nền chiếm ~40 % khung, nền nhiều lớp mờ (báo/bản đồ) + vòng/mũi tên đỏ, chữ 2–4 từ viền đen dày, **một từ tô màu**, câu hỏi "WHY…". Đọc `docs/BRAND.md` mục 6 và `research/en-01/ep01-ponzi/brief.md` mục "Cách làm thumbnail mới". Chỗ hai tài liệu lệch: **trang báo chỉ làm lớp nền rất tối, mờ, không phải chủ thể** (giữ luật "không trang chữ đặc làm nền chính"); mặt người cắt nền là mới.

## Đầu vào

- `src/brand/Brand.tsx`, `src/Root.tsx`; ví dụ `ThumbEp01V1`, `ThumbEp02N2`.
- Ponzi: `public/en-ep01/raw/loc-bain-1915-ponzi.jpg` (LoC Bain, PD). Kiểm xem đã có bản độ phân giải cao hơn ở `public/en-ep01/` chưa.
- Clark Stanley (tập 2): ảnh đã dùng cho `Thumb-EP02-V1` (`public/en-ep02/...`).
- Trang báo 1920: chưa có Boston Post. Dùng bất kỳ trang báo PD 1920 sẵn trong repo hoặc tải 1 trang NY Tribune/Evening Star 1920 từ Chronicling America làm lớp nền; ghi nguồn vào báo cáo. Không có thì dùng giấy cũ + chữ in mờ tự dựng (chữ không đọc được, không bịa nội dung).
- Cắt nền miễn phí: công cụ có sẵn (ví dụ `rembg` qua Python/`pip`, hoặc mask tay bằng Remotion/ffmpeg). Tự chọn, ghi cách làm; **cấm** dịch vụ trả phí.

## Việc

Thêm id mới (không sửa bản cũ):

1. **`Thumb-EP03-A1`:** Ponzi cắt nền, sát mép phải, ~40–45 % khung, viền sáng mảnh, tăng tương phản; nền nhiều lớp tối (trang báo 1920 mờ + gradient nâu đen), **vòng đỏ dày** quanh một mảng tít trên nền; chữ trái 2 dòng, viền đen dày: `WHY PONZI` (trắng) / `FELL` (vàng), nhãn nhỏ `19 DAYS` đặt trong hộp đỏ cạnh chữ. Chừa góc phải dưới.
2. **`Thumb-EP03-A2`:** như A1 nhưng chữ `PAID EVERYONE?` (chuẩn bị phương án B của brief), mũi tên đỏ chỉ từ chữ sang tay/tiền nếu ảnh cho phép; không thì mũi tên chỉ vào mặt.
3. **`Thumb-EP02-W1`:** làm lại tập 2 theo khuôn mới để so với V1 đã chốt: Clark Stanley cắt nền sát phải, nền nhiều lớp (biên bản USDA mờ + nhãn "SNAKE OIL" nhỏ), chữ 2 dòng viền đen: `WHY` / `NO SNAKES?` hoặc `0 SNAKES` (chỉ **một từ** tô vàng).
4. **`Thumb-EP01-W1`:** làm lại tập 1 theo khuôn mới: Ponzi 1915 cắt nền, nền áp phích đám đông mờ, chữ `10% A WEEK` viền đen, vòng/mũi tên đỏ vào `10%`, nhãn `1899`.
5. Bản so: `out/brand/Thumb-new-style-compare.jpg` gồm **V cũ vs W1/A1 mới** của từng tập ở 320×180, cạnh 4 thumbnail đối thủ (ảnh anh Tuấn gửi nằm ở `/private/tmp/claude-502/-Users-anhtuan-Documents-EN-Sold-to-the-Crowd/2498a8ab-034a-4bad-a97e-a0318339e1f4/images/5.webp`; nếu không mở được thì dùng `research/thumb-ref/`). Dùng `lam-thumbnail.mjs so` hoặc ffmpeg.

## Đầu ra (bắt buộc đủ)

- `out/brand/Thumb-EP03-A1.png`, `A2.png`, `Thumb-EP02-W1.png`, `Thumb-EP01-W1.png` (1280×720) và `Thumb-new-style-compare.jpg`.
- Báo cáo `docs/reports/T-EN35-antigravity-report.md`: ảnh nào, nguồn trang báo, cách cắt nền, đọc được ở 320×180 không, mỗi bản tốt hơn hay kém bản cũ ở điểm nào (thành thật).

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` có đủ 4 id.
- [ ] Mặt cắt nền không còn viền răng cưa/halo ở cỡ 1280×720 và 320×180.
- [ ] Mỗi bản ≤ 4 chữ lớn (không tính nhãn `19 DAYS`/`1899`), **một từ** tô màu, một màu nóng chính.
- [ ] Không chữ sai sự thật; Ponzi ghi đúng là Ponzi, tờ báo nền không có chữ giả đọc được.

## Không làm

- Không đổi thumbnail V cũ, tiêu đề, video; không đăng. Không ảnh AI cho mặt người. Chỗ không làm được ghi vào "Cần Claude quyết".

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN35, chờ Claude", commit + push (không media).
