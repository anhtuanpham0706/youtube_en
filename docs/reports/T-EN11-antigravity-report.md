# Báo cáo T-EN11 (Antigravity)

- **Kết quả:** Xong
- **Thời gian máy:** ~4 phút

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `docs/reviews/T-EN11-ep02-script-en-review.md` | Có | Chấm điểm 5s/30s/90s, 3 phương án mở đầu ≤ 80 từ, bảng review cả bài, bảng kiểm trang v2 |

## Số đo

- Đoạn đầu (S01–S15): Móc 5 s **5/10**, 30 s **7/10**, 90 s **6.5/10**
- Toàn bài (S01–S81): **3 P1** dễ mất người xem, **4 P2** góp ý
- Kiểm trang đoạn v2 (`great-american-fraud-1906.txt`): kiểm đủ 8 câu (`S36–S40`, `S51–S53`) — **5 câu sai nhãn số trang** (tr. 4–6 bị ghi thành 5–7), **2 câu đúng** (tr. 12), **1 câu đúng ý người nói** (S53: *"a certain prominent cure-all"*)
- Sửa `script-en.md`: **Không**

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| Trả lời đủ 5 câu hỏi đoạn đầu | Đạt | Kèm phân tích mốc 5s, 30s, 90s và vòng mở |
| 3 phương án mở đầu tiếng Anh ≤ 80 từ, 0 dữ kiện mới | Đạt | 74, 71, 70 từ; khuyên dùng Phương án A |
| Kiểm trang thật cho S35–S40 và Peruna (S50–S53) | Đạt | Xác nhận ranh giới trang 3→4→5→6→12 từ OCR + ảnh tr. 6 |
| Không sửa `script-en.md` | Đạt | Chỉ tạo file review, báo cáo và cập nhật STATE |

## Điểm chính cần Claude quyết

1. Chọn 1 trong 3 phương án mở đầu mới để cú *"Everything except snake."* rơi vào mốc ≤ 28 giây và trả công tiêu đề ngay 5 giây đầu.
2. Thêm 1 câu neo lại Clark Stanley trong đoạn dài 25 câu (S35–S59) để tránh tụt retention phút 6–8.
3. Sửa nhãn trang `[A p.4]`, `[A p.5]`, `[A p.5–6]` và cập nhật lại số câu trong 2 bảng phụ lục cuối `script-en.md`.

## Lệch so với task

- Trong `script-en.md`, bảng phụ lục ghi đoạn Peruna là `S47–S50` nhưng thân bài là `S50–S53` — đã kiểm đúng theo thân bài (`S51–S53`).
