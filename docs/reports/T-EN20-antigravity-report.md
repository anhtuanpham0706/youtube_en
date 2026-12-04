# Báo cáo T-EN20 (Antigravity)

- **Kết quả:** Xong — Hoàn thành catalog hiệu ứng 8 kênh (11 loại cảnh + Top 10 đề xuất) và gom đủ 20 đoạn phim tư liệu public domain trước 1931 (0 watermark, đã xem contact sheet). Chi phí: 0đ.
- **Thời gian máy:** ~10 phút (storyboard 8 kênh ~1 phút; tải 20 phim Prelinger ~3 phút; dựng 4 contact sheet ~1 phút).

## Đầu ra
| File | Có | Ghi chú |
|---|---|---|
| `research/fx-ref/fx-catalog.md` | Có | 8 kênh, link + mốc thời gian thật, 11 loại cảnh, Top 10 hiệu ứng nên thêm |
| `research/fx-ref/stock-pd.md` | Có | Sổ nguồn 20 đoạn phim PD (Prelinger Archives, 1906–1928) |
| `public/stock-pd/*/*.mp4` | Có | 20 đoạn (~1,03 GB, không commit; chia 6 chủ đề: `crowds`, `streets`, `commerce`, `trains`, `industry`, `police`) |
| `out/stock-pd/sheet-1..4.jpg` | Có | 4 tờ contact sheet (1520×1100 px, 4 khung/phim, ghi tên file + mốc) |

## Số đo
- Kênh tham khảo: **8 kênh** (Markets of the Past, Business Casual, LEMMiNO, Johnny Harris, Vox, Defunctland, BobbyBroccoli, How Money Works). Không tải video hay lưu ảnh kênh khác trong repo/`public/`.
- Phim PD đã gom: **20/20 đoạn** (mục tiêu 15–25), năm 1906–1928, tổng dung lượng ~1,03 GB.
- Kiểm tra git: 0 file media được stage.

## Tự soát
| Mục | Đạt | Ghi chú |
|---|---|---|
| Link + mốc thời gian thật trong `fx-catalog.md` | Đạt | Xác minh trực tiếp từ storyboard YouTube (đã xóa thư mục tạm `out/fx-ref-tmp/`) |
| Không file kênh khác trong repo/`public/` | Đạt | Đã kiểm tra `git status` |
| Mọi phim PD đã xem thu nhỏ, 0 watermark | Đạt | Đã mở mắt xem đủ 4 tờ `out/stock-pd/sheet-1..4.jpg` (80 khung): 0 watermark, 0 logo stock |
| Không sửa `src/en-fx/` hay code tập 1–2 | Đạt | Chỉ tạo file tài liệu nghiên cứu và kho phim `public/stock-pd/` |

## Contact sheet cho Claude
- `out/stock-pd/sheet-1.jpg` .. `out/stock-pd/sheet-4.jpg` (mỗi tờ 1520×1100 px, ≤ 1600 px).

## Cần Claude quyết
- Chọn các hiệu ứng từ Top 10 trong `research/fx-ref/fx-catalog.md` để ghi vào skill `style-archival-crowd-doc` và giao task cài đặt vào `src/en-fx/`.

## Lệch so với task
- Không có.
