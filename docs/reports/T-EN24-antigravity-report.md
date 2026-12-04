# Báo cáo T-EN24 (Antigravity)

- **Kết quả:** Xong — Đã dựng 2 mẫu thumbnail tập 2 (`Thumb-EP02-T1`, `Thumb-EP02-T2`), xuất PNG 1280×720 + ảnh so sánh cỡ nhỏ 320×180 và kiểm tra bằng mắt. Chi phí: 0đ.
- **Thời gian máy:** ~2 phút.

## Đầu ra
| File | Có | Ghi chú |
|---|---|---|
| `out/brand/Thumb-EP02-T1.png` | Có | 1280×720, 1,9 MB — hộp `stanley-snake-oil-bottle-1905-cc0.jpg`, chữ `"NO SNAKE"`, con dấu đỏ `"TESTED"` |
| `out/brand/Thumb-EP02-T2.png` | Có | 1280×720, 1,7 MB — `fda-nj-4944-p592.jpg`, highlight vàng `"light mineral oil"`, khoanh đỏ `"$20."`, chữ `"$20 FINE"` |
| `out/brand/Thumb-EP02-compare-small.jpg` | Có | 712×256 px — so sánh T1 & T2 ở đúng cỡ điện thoại 320×180 |
| Code | Có | `src/brand/Brand.tsx` (`ThumbEp02T1`, `ThumbEp02T2`), đăng ký trong `src/Root.tsx` |

## Số đo & Tự soát
| Mục | Đạt | Ghi chú |
|---|---|---|
| ≤ 4 chữ, góc phải dưới trống, không tên kênh | Đạt | T1: `"NO SNAKE"` (2 chữ); T2: `"$20 FINE"` (2 chữ); cả hai chừa trống góc phải dưới |
| Không hình định kiến / người bản địa Mỹ | Đạt | Ảnh hộp T1 chỉ có chân dung Clark Stanley và 2 con rắn; T2 là biên bản USDA |
| Kiểm mắt cỡ nhỏ 320×180 (`compare-small.jpg`) | Đạt | Chữ Oswald đọc rõ, dấu đỏ `"TESTED"` / khoanh `"$20."` và vệt bút dạ vàng nổi bật |
| `npx tsc --noEmit -p .` | Đạt | 0 lỗi |

## Cần Claude quyết
- Không có; chờ anh Tuấn chọn giữa T1 và T2.

## Lệch so với task
- Không có.
