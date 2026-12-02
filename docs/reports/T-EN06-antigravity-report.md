# Báo cáo T-EN06 (Antigravity)

- **Kết quả:** Xong
- **Thời gian máy:** ~7 phút

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `src/brand/Brand.tsx`, `src/Root.tsx` | Có | Thêm folder `Brand` (7 Still), `ThumbTemplate` tái sử dụng theo props |
| `package.json`, `package-lock.json` | Có | Cài `@remotion/google-fonts@4.0.242` (Playfair Display, Oswald, Old Standard TT) |
| `public/brand/raw/*` (4 ảnh) + `research/brand/sources.md` | Có | 3 tranh khắc đám đông (1857, 1873, 1884) + 1 trang sổ cái thật (PD) |
| `out/brand/*.png` (7 file) | Có | 3 avatar 800×800, banner 2560×1440, watermark 150×150 trong suốt, 2 thumb 1280×720 |
| `out/brand/brand-sheet.jpg` | Có | 1600×1769 px (≤ 1600 px rộng) |

## Số đo

- `npx tsc --noEmit -p .`: sạch
- `npx remotion compositions src/index.ts`: đủ 3 composition cũ (`EN-EP01-Miller` 25909 khung) + 7 Still `Brand`

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| Avatar 48 px đọc được "CL" | Đạt | Rõ nhất ở A và B; C nhỏ như `BRAND.md` dự đoán |
| Banner nằm trọn vùng an toàn 1546×423 | Đạt | Kiểm trực quan bằng khung đỏ trên `brand-sheet.jpg` |
| Thumbnail ≤ 4 chữ, góc phải dưới trống | Đạt | T1 `"10% A WEEK"` (khoanh đỏ `"520"`), T2 `"BEFORE PONZI"` + `"SWINDLE"` |
| Mọi ảnh có nguồn trong `sources.md`, 0 ảnh AI | Đạt | 4 ảnh tải Commons + 2 ảnh tập 1 tái dùng |

## Contact sheet cho Claude

- `out/brand/brand-sheet.jpg` (1600×1769 px)

## Cần Claude quyết

- Không có.

## Lệch so với task

- Bảng mục 3 liệt kê 7 composition `Brand` (`Avatar-A/B/C`, `Banner`, `Watermark`, `Thumb-EP01-T1/T2`), trong khi mục 6 ghi "8 composition Brand" — đã đăng ký đủ 7 composition theo bảng.
