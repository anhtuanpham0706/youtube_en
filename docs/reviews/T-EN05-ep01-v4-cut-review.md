# T-EN05 ep01 v4: soát bản dựng "The Ponzi Scheme Before Ponzi" (cut-reviewer, 02/12/2026)

**Kết luận: Đạt.** Tổng: **0 P0, 0 P1, 11 P2** (v3: 0 P0, 1 P1, 10 P2).

- P1 duy nhất của v3 (màn kết 846,65–852,49, 5,84 s không có sự kiện hình) **đã hết**: gạch đỏ dưới tựa hiện ở chữ "snake" (849,80). Hai khoảng còn 3,15 s và 2,69 s.
- Ngoài màn kết, hình v4 giống v3 từng frame. Kết luận của review v3 cho phần đó được giữ nguyên.
- Thêm 1 P2 mới: gạch đỏ nằm dưới "The Real Snake", không phải dưới "Snake Oil".

File: `out/en-ep01/en-ep01-v4.mp4`. 1920×1080, 30 fps, 25.909 frame, 863,70 s. Bản điện thoại `en-ep01-v4-phone.mp4`: 1280×720, 27,95 MB, 863,71 s.

## Đã xem / đo bằng máy / chưa kiểm được
- **Đo bằng máy:**
  - ffprobe cả hai bản.
  - loudnorm cả hai bản.
  - So từng frame v3 với v4, thu nhỏ 64×36 xám. Ở ngưỡng lệch pixel > 2, chỉ có **412 frame khác nhau, từ 849,87 đến 863,43** (màn kết). Từ 0 đến 849,8 hai bản giống hệt nhau.
  - Quét khung đứng và đoạn tối trên toàn bản v4.
  - Kiểm `.srt` với `timing.json`: chồng mốc, khớp chữ, khớp mốc.
  - Dựng lại các sự kiện của màn kết từ `EpEndCard` và `cue()`.
- **Đã xem:** 6 khung của màn kết, ở 849,5 · 850,4 · 852,3 · 856,0 · 859,8 · 863,0 s (`img/T-EN05-v4/endcard-849.5-863.0.jpg`).
- **Kế thừa từ review v3, không xem lại vì hình không đổi:** 30 s đầu, các thẻ chữ, nhãn nguồn, khớp dấu với lời, nhịp và tỉ lệ chuyển cảnh (cắt thẳng 59/77 = 77 %, flash ở 45,12 và 812,77).
- **Chưa kiểm được:** chưa nghe nên chưa kiểm phát âm. Không xem lại contact sheet `sheet-v4-*` vì đã có số đo frame thay thế.

## Số đo
| Mục | v4 | Mục tiêu |
|---|---|---|
| Âm lượng / true peak / LRA (bản chính) | −14,2 LUFS / −1,4 dBTP / 3,4 LU | Đạt |
| Âm lượng / true peak (bản điện thoại) | −14,3 LUFS / −1,1 dBTP, dung lượng 27,95 MB | Đạt (đỉnh sát ngưỡng −1) |
| Sự kiện hình ở màn kết | Các mốc: dip 845,5 · tựa ("man") 846,65 · gạch đỏ ("snake") 849,80 · dòng Ponzi ("Charles") 852,49 · gạch dưới dòng Ponzi ("lesson") 854,45 · "Sold to the Crowd" 858,41 · nguồn 859,21 · mờ dần 862,9. Khoảng dài nhất 3,96 s | Đạt (≤ 5 s) |
| Khung đứng > 1 s | Ngưỡng 0,1: chỉ có 856,1–857,5 (1,43 s), trong Drift. Đoạn này giống hệt v3. So khung đầu với khung cuối đoạn: chênh trung bình 0,98, tối đa 30 mức xám, tức chữ vẫn trôi. Không phải đứng hình | Đạt |
| Đoạn tối ngoài ý muốn | Không có | Đạt |
| `.srt` | 235 cue, 0 chồng mốc, 0 cue dài > 7 s, 0 cue > 84 ký tự. Chữ khớp lời 2198/2198 từ. Mốc vào khớp chữ đầu (sai ≤ 0,06 s). 4 cue một chữ được kéo dài tới 0,8 s | Đạt |

## Bảng lỗi
| Mốc giờ | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 849,80–863,4 | S109 màn kết | **Mới.** Gạch đỏ rộng 760 px, căn trái, nên nằm dưới "The Real Snake" và dừng ngay sau "Snake". Ý định là gạch dưới "Snake Oil". Đúng thời điểm, chỉ lệch vị trí | P2 | Trong `EpEndCard`, bọc "Snake Oil" bằng `<span style={{position:"relative"}}>`, đặt gạch `position:absolute; left:0; bottom:-8; width: ap(f,tSnake,16)*100%`, giống cách làm dòng Ponzi |
| Toàn tập (122,6 · 383,3 · 488,6 · 547,9 · 577,7 · 745,7 …) | Trang sách | Kế thừa v3: các khoảng > 5 s được lấp bằng push-in tự chèn, không gắn với chữ nào | P2 | Như v3 |
| 442,5–444,2 | S57, p136 | Kế thừa v3: "mit" chưa được highlight, hộp `r_tel1` cắt ngang chữ "to" | P2 | Như v3 |
| Toàn tập | — | Kế thừa v3: 67 % là trang sách, cold open chỉ có trang chữ | P2 | Như v3 |
| 0–28,9 | Cold open | Kế thừa v3: câu mở "stoop broke down" chỉ có highlight vàng | P2 | Như v3 |
| 248,5–285,4 | p131 lần 2 | Kế thừa v3: cùng trang, cùng cách xử lý với cold open | P2 | Như v3 |
| 817,9–828,6 | S106 callback p134 | Kế thừa v3: xử lý giống S50–S51 | P2 | Như v3 |
| 211,6–215,0 | S28 p148 | Kế thừa v3: chưa hiện chữ "frugality and industry" | P2 | Như v3 |
| 558,7–560,1 | S72 Scranton | Kế thừa v3: lời nói "doors … shut" nhưng chữ được highlight khác | P2 | Như v3 |
| 376–390 · 828–834 | p134, p131 | Kế thừa v3: nét bút đỏ có sẵn trong bản scan | P2 | Như v3 |
| Toàn tập | Phụ đề | `.srt` đã có và đúng mốc (v3 ghi là chưa có). Còn hai điểm: số viết bằng chữ ("eighteen ninety-nine") và cue chỉ một chữ ("Ammon." 331,6 · "shut." 558,7 · "jail." 600 · "place." 802,7) | P2 | Viết số bằng chữ số trong `.srt`. Gộp cue một chữ vào cue trước |

## Ghi chú
- Bản điện thoại có đỉnh −1,1 dBTP, còn trong ngưỡng nhưng sát. Nếu render lại, nên hạ đích xuống −1,5 dBTP trước khi mã hóa AAC 32 kHz.
- Sau khi chốt giọng ElevenLabs, mọi kết luận về nhịp và khớp lời phải soát lại vì `timing.json` sẽ đổi.

## Ảnh minh họa
- `docs/reviews/img/T-EN05-v4/endcard-849.5-863.0.jpg` (6 khung của màn kết, 1600×1350)
