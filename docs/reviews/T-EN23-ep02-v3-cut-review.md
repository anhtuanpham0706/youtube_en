**Đạt.** P0: 0 · P1: 0 · P2: 2 (nhỏ, không chặn bàn giao). So với v2 (P0 0 · P1 2 · P2 4): hết cả 2 P1, hết 4 P2 cũ.

# T-EN23: soát nhanh bản dựng tập 2 v3 (Snake oil), vòng 3

- Người soát: cut-reviewer (Claude Code), 04/12/2026. Bản soát: `out/en-ep02/en-ep02-v3.mp4` (+ phone)
- Phạm vi hẹp: các cảnh sửa ở T-EN22, cộng so frame v2–v3 cho phần còn lại. Phần không đổi kế thừa kết luận T-EN21 và T-EN18.

## Đã xem / đo bằng máy / chưa kiểm được

- **Đo bằng máy:**
  - Bản chính: 1920×1080, 30 fps, 639,57 s, AAC 48 kHz, −14,5 LUFS, −1,4 dBTP, LRA 2,4: **đạt**.
  - Bản phone: 1280×720, 30 fps, 639,57 s, 22,2 MB, AAC 48 kHz, −14,7 LUFS, **−1,6 dBTP** (≤ −1,5): **đạt**.
  - So frame 64×36 (10 fps) v2–v3: thay đổi lớn chỉ ở 0:16,3–0:19,0 (S03), 1:35,3–1:38,8 (S15), 10:28,1–10:31,4 (S84). Có 13 vùng chênh nhỏ (trung bình 6–9/255) ở 0:02–0:07, 1:28, 1:31, 1:45, 2:29, 2:37, 3:34, 4:15, 6:27, 6:48, 7:12, 8:35, 9:45. Tất cả đều nằm trong đoạn phim chuyển động, mức chênh thấp hơn chênh giữa hai frame liền nhau, và không phải lệch thời gian. Đã xem 6 cặp v2/v3 (0:03,8, 1:31,9, 2:29,5, 2:52,5, 4:15,3, 7:13,5): nội dung, chữ và nhãn giống hệt nhau. Kết luận: do mã hóa hoặc nhiễu hạt phim, **không có thay đổi ngoài ý muốn**.
  - Khung đứng yên > 1 s (ngưỡng 0,15): 4 chỗ, dài nhất 1,8 s (10:25,0–10:26,8, S84, có đẩy chậm). **Không còn chỗ nào > 2 s.**
  - Khung tối: 10 đoạn, mỗi đoạn ≤ 0,3 s (các `dip`), giống v2.
  - Đối chiếu mã với `timing.json`: `S15_Q` = 98,63 s ("The only" 98,78). Highlight Moki ở `t("S15")+0,3` = 95,32 s. Tít "Boston" 624,47 s, thumb Miller ở "Miller's" 627,82 s, Ponzi ở "Ponzi" 630,07 s. Khoảng không có sự kiện dài nhất trong S84 là 3,35 s (< 5 s).
- **Đã xem bằng mắt:** `sheet-v3-fix.jpg` (31 khung), lưới S03/S24/S81/S39 (480 px), 2 khung cắt full-res của S84 (thumb Columbian, ảnh Ponzi).
- **Chưa kiểm được:** chưa nghe âm thanh ở chỗ cắt. `.srt` không đổi kể từ v2 (file 15:01 04/12), nên kế thừa kết quả T-EN21. Ngày ảnh Ponzi ("1915 · Library of Congress") và dữ kiện thuộc phần fact-checker.

## Kiểm từng mục

| # | Mục | Kết quả |
|---|---|---|
| 1 | S15: highlight Moki, PullQuote | **Đạt.** Trang p26 có "Moki" tô vàng rõ từ 1:36 đến 1:38. PullQuote bắt đầu 1:39 với "The only", gõ khớp lời, xong "booklet.”" lúc 1:41. Không có phụ đề trên thẻ |
| 2 | S84: sự kiện ở "Miller's" và "Ponzi", đứng yên | **Đạt.** Mẩu Columbian 1899 đáp lúc 10:28, đọc được "520 per cent per annum". Ảnh Ponzi và tên "Charles Ponzi" (gạch đỏ) đáp lúc 10:30. Đứng yên dài nhất 1,8 s |
| 3 | S03 và S24 lặp mặt tiền | **Đạt.** S03 giờ là gian nhà vòm trang trí, mái hiên sọc. S24 là hàng cột trắng với đám ô, S81 là hàng cột khác. Không còn nhìn ra là lặp. Cả 3 cảnh đều có nhãn "Edison film, Buffalo, 1901 (illustrative)" |
| 4a | Dấu ” rơi dòng | **Đạt.** S15 "booklet.”", S39 "him.”" (4:37), S83 "promise.”" đều nằm cùng dòng với chữ cuối |
| 4b | Chú thích S45 | **Đạt.** Ghi "Stanley's own ad page (booklet), 1897" |
| 5 | Độ dài, LUFS/dBTP, phone | **Đạt** (số đo ở trên) |
| 6 | Thay đổi ngoài ý muốn | **Không có** (xem phần so frame) |

## Lỗi còn lại

| Mốc | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 10:28–10:31 | S84 thumb Miller | Chú thích "The Columbian, 1899 (520% Miller)" bị ngắt hai dòng: "(520%" ở dòng trên, "Miller)" ở dòng dưới. Cách viết cũng khó hiểu. Ảnh: `img/T-EN23-ep02-v3/s84-caption-wrap-629.2s.jpg` | P2 | `EnEp02SnakeOil.tsx:922`: đổi thành `"Miller's 520%, 1899"` hoặc `"The Columbian, 1899"`. Nếu tiện thì làm ở tập sau, không cần render lại |
| 10:25–10:27 | S84 | Từ "Boston" (624,5) tới "Miller's" (627,8) chỉ có tít đứng trên nền tối. Đẩy chậm 1,03 gần như không thấy (đứng yên đo được 1,8 s) | P2 | Chấp nhận được. Có thể tăng đẩy chậm lên 1,00→1,05 ở mẫu `EpEndCard` cho các tập sau |

## Kết luận

Bàn giao được cho anh Tuấn. Không cần render lại v3.
