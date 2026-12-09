# Báo cáo T-EN35 (Antigravity)

- **Kết quả:** Xong · **Chi phí:** 0đ (không ảnh AI, không dịch vụ trả phí)
- **Thời gian máy:** ~10 phút (render ~1 phút)

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `out/brand/Thumb-EP03-A1.png` | Có | 1280×720, 1056 KB — Ponzi cắt nền + báo 1920 + vòng đỏ tít thật + `WHY PONZI / FELL` + `19 DAYS` |
| `out/brand/Thumb-EP03-A2.png` | Có | 1280×720, 998 KB — Ponzi cắt nền + báo 1920 + `PAID / EVERYONE?` + mũi tên đỏ vào mặt |
| `out/brand/Thumb-EP02-W1.png` | Có | 1280×720, 1254 KB — Stanley cắt nền + biên bản USDA + nhãn `SNAKE OIL` + `WHY / NO SNAKES?` |
| `out/brand/Thumb-EP01-W1.png` | Có | 1280×720, 1073 KB — Ponzi 1915 cắt nền + áp phích đám đông + `1899` + `10% / A WEEK` + mũi tên đỏ |
| `out/brand/Thumb-new-style-compare.jpg` | Có | 1380×910 (≤ 1600 px), 382 KB — cũ vs mới 320×180 cạnh 4 đối thủ (`5.webp`) + kiểm 160×90 & 120×68 |
| `public/brand/cutouts/*.png` | Có | `ponzi-1915-cutout.png` (1394×1662), `stanley-1897-cutout.png` (752×1069) |

## Nguồn ảnh & cách cắt nền

- **Ảnh:** Ponzi LoC Bain 1915 (`loc-bain-1915-ponzi.jpg`, 3840×5338, bản lớn nhất trong repo; `p8-ponzi-1920-photo.jpg` chỉ 600×360 quá nhỏ); Clark Stanley (`en-ep02/raw/book/stanley-portrait.jpg`), nhãn chai (`stanley-snake-oil-bottle-1905-cc0.jpg`), biên bản USDA (`fda-nj-4944-p592.jpg`); đám đông 1896 (`p0-bank-run-poster.jpg`).
- **Trang báo 1920:** *Evening Public Ledger* (Philadelphia), 12/08/1920, tr. 1 (`pa-evening-public-ledger-1920-08-12-p1-ponzi.jpg`, Pennsylvania Newspaper Archive / NDNP, Public Domain, sẵn trong repo). Vòng đỏ A1 khoanh đúng tít thật *"PONZI IS ARRESTED ON FRAUD CHARGE; GIVES HIMSELF UP"*.
- **Cắt nền (0đ):** Apple Vision `VNGenerateForegroundInstanceMaskRequest` qua Swift cục bộ + Pillow `MinFilter(3)`/làm mềm alpha 0,7–0,9 px để khử viền sáng, rồi thêm viền sáng mảnh trong Remotion (`Brand.tsx`).

## Tự soát & đánh giá thành thật (320×180 và 120×68)

| Mục | Đạt | Ghi chú |
|---|---|---|
| `npx tsc --noEmit -p .` & `compositions` | Có | 0 lỗi; đủ 4 id `Thumb-EP03-A1`, `A2`, `Thumb-EP02-W1`, `Thumb-EP01-W1` |
| Mép cắt nền (1280×720 & 320×180) | Có | Mép tóc/mũ/vai sạch, không răng cưa hay halo trắng |
| Luật chữ & màu | Có | ≤ 3 chữ lớn/bản, 1 từ tô vàng, viền đen dày `paint-order: stroke fill`, chừa góc phải dưới |
| Đọc ở 320×180 / 160×90 / 120×68 | Có | Cả 4 bản đọc chữ + nhận mặt tức thì; đồng hồ thời lượng góc phải dưới không che chữ |

- **EP02-W1 vs V1:** **Tốt hơn rõ** — mặt + mũ Clark Stanley cắt nền bật hẳn khỏi nền tối (V1 bị hòa xám), chữ gọn màu hơn (chỉ 1 từ vàng vs 3 màu ở V1), câu hỏi `WHY NO SNAKES?` kích tò mò hơn. Điểm kém nhẹ: nhãn `SNAKE OIL` nhỏ hơi lùi ở cỡ 120 px.
- **EP01-W1 vs V2:** Bắt mắt nhanh hơn nhờ mặt cắt nền + viền đen dày; nhưng **kém V2** ở 2 điểm: đám đông chạy ngân hàng tối/mờ hơn, và đặt mặt Ponzi cạnh `1899 / 10% A WEEK` không có chữ "BEFORE PONZI" dễ khiến người lướt nhầm Ponzi là nhân vật 1899.
- **EP03-A1 vs A2:** A1 giàu lớp nhất (vòng đỏ khoanh tít báo thật + `19 DAYS`), nổi ngang đối thủ dù tông trầm hơn bản đồ màu sáng; A2 gọn nhất (`PAID EVERYONE?` + mũi tên), đọc cực nhanh ở 120 px nhưng nền ít điểm neo phụ hơn A1.

## Cần Claude quyết & lệch task

1. `Thumb-EP01-W1`: nếu định dùng thật cho tập 1, cân nhắc giữ `V2` hoặc thêm `BEFORE PONZI` để tránh nhầm mặt Ponzi là nhân vật 1899 (đã giữ đúng đề bài T-EN35).
- Lệch so với task: không có. Không sửa thumbnail cũ (`T/N/V`).
