# Báo cáo T-EN10 (Antigravity)

- **Kết quả:** Xong
- **Thời gian máy:** ~5 phút

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `docs/reviews/T-EN10-ep02-script-vi-check.md` | Có | Đủ bảng lỗi (4 P0, 5 P1, 5 P2), bảng nguyên văn EN cho mọi trích dẫn, kết luận 12 dòng cần kiểm |

## Số đo

- Số câu đã đối chiếu OCR/ảnh: 56/56 câu (`S01`–`S56`), 24/24 đường dẫn hình/phim đều tồn tại trên đĩa
- Phát hiện: **4 P0**, **5 P1**, **5 P2**
- Sửa `script-vi.md`: **Không** (đúng quy định task)

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| Đối chiếu mọi câu có nhãn nguồn với OCR | Đạt | Kèm nguyên văn EN ≤ 40 chữ cho Claude viết bản EN |
| Kết luận 12 dòng "Dữ kiện cần kiểm" | Đạt | Đầy đủ đúng / sai / không thấy nguồn |
| Mở kiểm mọi file hình được nhắc | Đạt | Phát hiện sai file S17, sai 3 báo PA S28/S48, sai năm nhãn S13 |
| Không sửa `script-vi.md` | Đạt | `git diff` chỉ thêm file review, báo cáo và cập nhật STATE |

## Điểm nóng cần Claude xử lý trước khi trình anh Tuấn (P0)

1. **S28 & S48 (P0):** 3 tờ báo PA trong `raw/ads/` thực tế khớp nhầm từ rời ("Stanley Matthews", "Governor Stanley", "Stan Stanley") — không phải quảng cáo Clark Stanley's Snake Oil.
2. **S02–S03 (P0):** Sách Stanley tr. 26 không nhắc "bao tải" hay "nấu" ở đoạn Chicago 1893.
3. **S36 (P0):** Luật 30/06/1906 ban đầu chưa cấm lời hứa chữa bệnh sai (*U.S. v. Johnson* 1911); cần nhắc **Sherley Amendment 1912**.
4. **S17 (P0/P1):** Sai file ảnh (`stanley-p27-bio.jpg` là tranh Round-up; bài *Boston Transcript* ở `stanley-p29-fair.jpg`).

## Lệch so với task

- Không có.
