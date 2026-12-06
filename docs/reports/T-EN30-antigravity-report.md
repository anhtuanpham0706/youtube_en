# Báo cáo T-EN30 (Antigravity)

- **Kết quả:** Xong — Đã dựng 3 mẫu thumbnail mới cho tập 1 (`Thumb-EP01-V1`, `V2`, `V3`), giữ nguyên N1–N3, xuất PNG 1280×720 + ảnh so sánh 4 bản (N3, V1, V2, V3) ở cỡ trang chủ 320×180. Chi phí: 0đ.
- **Thời gian máy:** ~5 phút (render 3 still < 1 phút).

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `out/brand/Thumb-EP01-V1.png` | Có | 1280×720, 1,1 MB — ảnh `loc-bain-1915-ponzi.jpg` nửa phải đen trắng tương phản cao + dấu X đỏ (cả 2 mắt rõ), nền trái mờ `p1-10dollar-1880-note.jpg`, chữ vàng `BEFORE` / `PONZI` + hộp đỏ `1899` |
| `out/brand/Thumb-EP01-V2.png` | Có | 1280×720, 1,7 MB — ảnh đám đông `p0-bank-run-poster.jpg` toàn khung (cắt sạch chữ tiêu đề áp phích), phủ tối trái, chữ `10%` vàng + `A WEEK!` trắng/đỏ + hộp đỏ `1899` |
| `out/brand/Thumb-EP01-V3.png` | Có | 1280×720, 1,0 MB — chân dung mờ `loc-bain-1915-ponzi.jpg` góc trái trên kèm nhãn `PONZI 1920`, mũi tên đỏ cong sang `1899` + `10% A WEEK` trên nền tối mờ `p1-10dollar-1880-note.jpg` |
| `out/brand/Thumb-EP01-V-compare.jpg` | Có | 1360×428 px (≤ 1600 px), 201 KB — so N3, V1, V2, V3 ở 320×180 và cỡ nhỏ trên nền tối & nền sáng (xuất bằng `lam-thumbnail.mjs`) |
| Code | Có | `src/brand/Brand.tsx` (`ThumbEp01V1..V3`), đăng ký trong `src/Root.tsx` (không sửa N1–N3) |

## Số đo & Tự soát

| Mục | Kết quả | Ghi chú |
|---|---|---|
| `npx tsc --noEmit -p .` | 0 lỗi | Sạch |
| `npx remotion compositions src/index.ts` | Có đủ 3 id | `Thumb-EP01-V1`, `Thumb-EP01-V2`, `Thumb-EP01-V3` (1280×720 Still) |
| ≤ 4 chữ lớn (trừ `1899`), góc phải dưới trống | Kiểm xong | V1: 2 chữ (`BEFORE PONZI`); V2: 3 chữ (`10% A WEEK!`); V3: 3 chữ (`10% A WEEK`); cả 3 chừa trống + làm tối góc phải dưới |
| Đọc ở 320×180 (`Thumb-EP01-V-compare.jpg`) | Kiểm mắt | V1 & V2 đọc rất rõ cả 320×180 lẫn cỡ sidebar; V3 đọc rõ ở 320×180 (ở cỡ sidebar cực nhỏ, nhãn `PONZI 1920` mảnh hơn `1899` nhưng vẫn nhận ra) |
| Đúng sự thật & không ảnh AI | Kiểm xong | 1899, 10%/tuần khớp Miller; ảnh Ponzi ở V1 gạch chéo đỏ ("trước Ponzi"), ở V3 ghi đúng nhãn `PONZI 1920` |

## Cần Claude quyết

- Soát `out/brand/Thumb-EP01-V-compare.jpg` và chọn cùng anh Tuấn phương án thay `N3` (V1, V2 hay V3).

## Lệch so với task

- Không có.
