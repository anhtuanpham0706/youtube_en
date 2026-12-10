# T-EN43: thumbnail tập 3 Brinkley

- **Chủ:** Antigravity · **Giao:** 10/12/2026 bởi Claude Code · **Bước:** B10 trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. Không ảnh/video AI, không dịch vụ trả phí. Không đọc/sửa `.env`.
- Tiêu đề: **"Why Kansas Almost Elected a Goat Gland Doctor"**. Chữ thumbnail không lặp tiêu đề.

## Đầu vào

- `docs/BRAND.md` mục 6; `research/en-01/ep01-ponzi/brief.md` mục "Cách làm thumbnail mới"; code mẫu `Thumb-EP02-W1` trong `src/brand/Brand.tsx`.
- Chân dung: `public/en-ep03-brinkley/raw/brinkley/brinkley-portrait-loc-bain.jpg` (nét nhất). Lá phiếu: `WriteIn` trong `src/en-fx/`.

## Việc: 3 bản 1280×720, id mới, không sửa bản cũ

Cả 3: Brinkley cắt nền sát phải, ~40–45 % khung, viền sáng mảnh, mặt sáng rõ; nền tối nhiều lớp; chữ viền đen dày, **một từ vàng**; một dấu đỏ lớn; chừa góc phải dưới.

1. **`Thumb-EP03-B1`:** chữ `NOT ON / THE BALLOT` (vàng: `NOT`). Bên trái dưới: dòng phiếu viết tay "J. R. Brinkley", vòng đỏ hoặc mũi tên đỏ.
2. **`Thumb-EP03-B2`:** Brinkley cạnh **một con dê thật** cắt nền, chữ `WHY HIM?` (vàng: `HIM?`), mũi tên đỏ từ dê sang Brinkley. Tìm ảnh dê PD trước 1931, đủ nét (Commons/LoC), mở trang gốc kiểm năm và quyền, ghi `sources.md`. Không dùng ảnh đàn dê 1921 nếu mờ.
3. **`Thumb-EP03-B3`:** Brinkley + micro đài cũ (`radio-microphone-1925-bain.jpg`) cắt nền, chữ `THEY TRUSTED / HIM` (vàng: `TRUSTED`), vòng sóng đỏ.

Tờ so `out/brand/Thumb-EP03-B-compare.jpg`: 3 bản ở 320×180 và 120 px, cạnh `Thumb-EP02-W1` và thumbnail đối thủ có sẵn trong `research/thumb-ref/`.

## Đầu ra

`out/brand/Thumb-EP03-B1.png`, `-B2.png`, `-B3.png`, tờ so; báo cáo `docs/reports/T-EN43-antigravity-report.md` (≤ 25 dòng): nguồn ảnh, đọc được ở 120 px không, bản nào mạnh nhất và vì sao.

## Tự soát

- [ ] `npx tsc --noEmit -p .` 0 lỗi; viền cắt nền không răng cưa, không halo; không mất tóc/kính.
- [ ] Đọc được chữ và nhận ra mặt ở 120 px; không chữ nào bị cắt hay đè mặt.
- [ ] Mỗi png < 2 MB (giới hạn YouTube).

## Xong thì

Ghi "Xong T-EN43, chờ Claude" vào dòng Antigravity trong `docs/STATE.md`, commit + push (không media).
