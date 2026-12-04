# Báo cáo T-EN26 (Antigravity)

- **Kết quả:** Xong — Đã khảo sát 54 video của 9 kênh cùng mảng (19 outlier ≥ 1,0× view/sub), rút 9 quy luật có số liệu và dựng 6 mẫu thumbnail mới hoàn toàn khác hướng (`Thumb-EP01-N1..N3`, `Thumb-EP02-N1..N3`) kèm ảnh so sánh cỡ điện thoại cạnh đối thủ. Chi phí: 0đ.
- **Thời gian máy:** ~6 phút.

## Đầu ra
| File | Có | Ghi chú |
|---|---|---|
| `research/thumb-ref/thumb-survey.md` | Có | Bảng 54 video (9 kênh), 9 quy luật có số liệu, phân tích điểm thiếu của mẫu cũ |
| `out/thumb-ref/survey-sheet.jpg` | Có | Lưới 54 thumbnail đối thủ (1560×1566 px, ghi tỷ lệ view/sub; không commit) |
| `out/brand/Thumb-EP01-N1..N3.png` | Có | 3 mẫu mới Tập 1 (1280×720): N1 mặt người + `520%`, N2 tờ $10 1880 + mũi tên đỏ cắm xuống, N3 chia đôi đám đông + `520% SWINDLE` |
| `out/brand/Thumb-EP02-N1..N3.png` | Có | 3 mẫu mới Tập 2 (1280×720): N1 mặt Clark Stanley + `0% SNAKE`, N2 nhãn hộp nổi trên nền tối + dấu X đỏ + `NO SNAKE`, N3 chia đôi nhãn hộp vs `$20 FINE` |
| `out/brand/Thumb-new-compare-small.jpg` | Có | 1370×690 px — so sánh mẫu cũ + 6 mẫu mới cạnh 4 outlier đối thủ ở cỡ 320×180 |
| Code | Có | `src/brand/Brand.tsx` (`ThumbEp01N1..N3`, `ThumbEp02N1..N3`), đăng ký trong `src/Root.tsx` |

## Tự soát
| Mục | Đạt | Ghi chú |
|---|---|---|
| Quy luật có số liệu đếm từ bảng | Đạt | 0/54 dùng trang chữ full-bleed; 87% nền tối/bão hòa (95% outlier); 63% mặt người; 79% outlier ≤ 4 chữ |
| 6 mẫu đọc rõ ở 320×180, ≤ 4 chữ, 0 AI, 0 tên kênh | Đạt | Đã xem mắt trên `Thumb-new-compare-small.jpg`, góc phải dưới trống tuyệt đối |
| `npx tsc --noEmit -p .` | Đạt | 0 lỗi |
| `git status` không stage ảnh kênh khác / media | Đạt | `out/thumb-ref/` và `out/brand/` nằm trong `.gitignore` |

## Cần Claude quyết
1. Chọn hướng thumbnail cho tập 1 (đề xuất **N1** hoặc **N2**) và tập 2 (đề xuất **N2** hoặc **N3**) và cập nhật `docs/BRAND.md` mục 6 (cho phép nền tối `#0e0b08` + chữ vàng `#ffd60a` không hộp gò bó như 6 mẫu mới).
2. Có cho phép tô màu ảnh cổ hay không: khảo sát cho thấy Markets of the Past (`2.90x`) và BobbyBroccoli (`9.07x`) vẫn thắng lớn bằng ảnh đen trắng tương phản cao + điểm nhấn đỏ/vàng, nên **không cần** tô màu AI.

## Lệch so với task
- Không có.
