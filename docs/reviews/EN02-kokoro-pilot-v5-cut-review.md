# EN02 v5: soát bản dựng thử Kokoro "The Florida Land Boom Ran on Paper" (cut-reviewer, 30/11/2026)

**Kết luận: Đạt (cho bản thử nội bộ).** Tổng: **0 P0, 0 P1, 10 P2.** Cả 2 P1 của v4 đã hết. 4/5 P2 được nhắm sửa đã hết hẳn. P2 còn lại (số 110,637) chỉ còn sớm 0,6 s, chấp nhận được. Có 1 P2 mới nhỏ: phụ đề đè lên nhãn bưu thiếp S02. Chưa đăng được vì còn các P2 về nội dung và đóng gói (chưa có `.srt`, nhãn chưa qua fact-check, ảnh minh họa chung, chưa có nhạc), và đây vẫn là bản giọng AI thử.

File: `video-studio/out/en02/en02-kokoro-v5.mp4`. 1920×1080, 30 fps, H.264 + AAC 48 kHz stereo, **131,0 s** (3.927 frame, bằng v4).

## Đã xem / chưa xem
- **Đã xem:** contact sheet toàn tập (2 s/khung). So từng frame v5 với v4 (thu về 64×36) để khoanh vùng thay đổi. Hình thay đổi ở 0,4–6,6 · 11,8–13,2 · 48,3–56,0 · 64,1–67,0 · 74,73–74,97. Phụ đề thay đổi ở 7,9 · 11,0 · 15,5 · 31,6 · 41,7 · 47,1 · 51,0 · 53,7 · 93,2 · 110,1 · 122,4–125,0. Phần còn lại giống v4 từng frame, nên kết luận của review v4 cho các đoạn đó vẫn đúng. Đo độ sáng từng frame quanh 3 dip, cú cắt và nhảy hình toàn tập, chuyển động máy 44–62 s. Đo frame có màu đỏ để bắt lúc gạch chân S01 hiện. Xem khung lớn ở 12,5 · 78,0 · 95,6 · 121,0 · 122,6 · 124,5 s, và crop full-res nhãn nguồn ở 12,5 / 36,0 s và vùng phụ đề ở 11,9–13,1 s.
- **Âm thanh:** đo loudnorm. So tiếng v4 với v5 theo cửa sổ 0,1 s. Chỉ khác ở 4,5–5,3 s (tiếng bút S01 dời tới) và 64,1–64,7 → 66,0–66,6 s (tiếng hiệu ứng biểu đồ dời theo thanh). Phần còn lại chênh ≤ −40 dB, tức chỉ là sai số mã hóa.
- **Chưa kiểm được:** không nghe được nên chưa kiểm phát âm và âm sắc hiệu ứng. Không có `.srt` để soát. Nhãn "Coral Gables sales office" không có nguồn trong `fact-check.md` hay trong repo.

## Số đo
| Mục | v5 | v4 / mục tiêu |
|---|---|---|
| Âm lượng tích hợp | **−14,1 LUFS** | ≈ −14: đạt |
| True peak | **−1,5 dBTP** | ≤ −1: đạt |
| LRA | 3,4 LU | v4 3,4 |
| Frame đen (blackdetect) | Không có đoạn đen ≥1 frame theo ngưỡng 0,08. Đáy các dip là 1 frame độ sáng 0 (74,70 · 111,83 · 125,60) | v4 như nhau |
| Cú cắt cứng | 13,17 · 18,40 · 28,00 · 38,80 · 61,90 · 70,10 · 96,70 · 100,57 · 103,23 · 109,70 · 116,47 · 122,40. Đều ở đầu câu hoặc trong khoảng lặng | v4 như nhau |
| Khung gần đứng ≥4 s (phần lời) | 1 đoạn: S13 75,7–80,3 (4,6 s) | v4 như nhau |

## 1. Hai P1 của v4
| P1 v4 | Tình trạng v5 | Bằng chứng |
|---|---|---|
| Dip vào S13 (74,73–74,97) hiện thẻ thu 2/3, tháp lộ ra, rồi cắt cứng | **Hết.** Độ sáng từng frame: 187 → 167 → … → 24 → **0 (74,70)** → 3 → 7 → 9 → 13 → 17 → 20 → 24 → 26 (= mức thẻ). Hình chữ V mượt, không còn bước nhảy 89 → 28. Thẻ dòng thời gian hiện đúng cỡ ngay từ frame đầu nửa sau, không còn ảnh tháp quanh viền. Đường thời gian bắt đầu chạy từ 74,9. | `dip-S13-74.4-75.3.jpg` |
| Bản đồ S09–S10: máy nhảy cóc lúc 48,33, rồi đứng 10 s | **Hết.** Không còn nhảy cóc. Chuyển động khung trong 0,5 s từ 47,0 tới 55,5 luôn ≥7 (v4: 0,3–1,9 trong 48,5–58,0). Máy đi theo lời: "This 1925 map" (47,06) lia bản đồ qua nhãn 1935 / MIAMI TODAY / 1925 / 1920 (47,5–48,3) → "population" (49,72) lia liền mạch xuống bảng "How Miami Has Grown" (49,8–50,55, trong khoảng nghỉ trước "Under") → "thirty" (51,38) đẩy vào và khoanh 29,571 → "Today" (53,71) dời tới dòng ToDay → "two" (55,06) khoanh 225,000 → "nineteen" S10 (58,55) kéo ra toàn bảng → "One" (59,87) khoanh 1935. Còn 2 quãng gần đứng: 55,6–58,6 (≈3,0 s, có hộp 225,000 vừa hiện lúc đầu) và 59,9–61,9 (≈2,0 s, có hộp 1935). Đều ngắn hơn 4 s và ghi chung ở P2 bên dưới. | `map-S09-S10-47-61.5.jpg`, `map-to-table-49.7-50.7.jpg` |

## 2. Các P2 v4 được nhắm sửa
| P2 v4 | Tình trạng v5 | Bằng chứng |
|---|---|---|
| S01 gạch chân và tiếng bút sớm 0,6 s | **Hết.** Màu đỏ xuất hiện ở frame **5,033 s**, nét vẽ xong lúc 5,33 s. "Florida" bắt đầu 5,04 s. Tiếng bút dời theo hình (khác biệt tiếng v4/v5 nằm đúng 4,5–5,3 s). Các mốc máy S01 cũng muộn thêm 0,6 s. | `S01-underline-4.0-5.4.jpg` |
| S11 số 110,637 hiện sớm 2,6–2,9 s | **Gần hết, chấp nhận được.** Nhãn "U.S. Census, 1930" và thanh đỏ hiện lúc 66,0 s. Số đếm lên (87,542 lúc 66,5) và đạt 110,637 khoảng 67,0 s. Lời: "about" 66,61, "hundred" 66,91, "ten thousand" 67,61. Còn sớm khoảng 0,6 s (rơi vào "Miami had"). Ghi P2 nhẹ, không bắt buộc sửa. | `chart-S11-64-69.jpg` |
| Phụ đề câu sau hiện trễ (tới 0,9 s) | **Hết.** Lúc đổi phụ đề nay trùng chữ đầu cụm trong `words` (lệch ≤0,02 s): "They didn't need…" 7,90 (7,90) · "They were planning to sell." 11,03 (11,02) · "And it ran…" 15,47 (15,48) · "Then sold again." 31,57 (31,56) · "They were trading…" 41,67 (41,68) · "This 1925 map…" **47,07** (47,06; v4 47,94) · "Under thirty…" 51,03 (51,03) · "Today, it says…" 53,73 (53,71) · "For weeks…" 93,23 (93,21) · "The storm finished it." 110,10 (110,08). Không có cue nào chồng nhau: trong một câu, cue kết thúc 0,01 s trước cue sau. Giữa các câu, đuôi +0,35 s đều kết thúc trước câu sau. | phân tích vùng phụ đề |
| S19 câu hỏi trùng phụ đề | **Hết.** Từ 122,35 s không còn phụ đề. Thẻ câu hỏi đứng một mình (122,6 / 124,5 s). | `check-v5.jpg` (hàng 2) |
| Nhãn "Flagler Street" lệch chữ in "FLAGLER AVE." | **Hết.** Nhãn nguồn S07 nay là "Flagler Ave., Miami · postcard, c. 1925", khớp chữ in trên bưu thiếp. | `labels-12.5-36.0s.jpg` (dòng 2) |

## Bảng lỗi
| Mốc giờ | Shot | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 11,8–13,2 (S02) | Bưu thiếp nội thất | **Mới.** Nhãn trên ảnh đổi từ "Sales office" thành "**Coral Gables sales office**", cụ thể hơn nhưng vẫn chưa có nguồn: không thấy trong `fact-check.md` hay ghi chú ảnh nào trong repo. Phụ đề cũng đè lên góc dưới trái bưu thiếp, che chân chữ "C" trong "Coral" (12,4–13,2, cả hai cue "They were planning to sell." và "This was the Florida land boom."). Ảnh: `S02-label-vs-caption-11.9-13.1s.jpg`, `check-v5.jpg` (ô 12,5) | P2 | Đưa fact-checker xác nhận tiêu đề gốc của `coral_gables_office_1925.jpg`. Nếu chưa xác nhận được thì ghi chung chung ("Office interior, postcard") hoặc bỏ nhãn. Dời bưu thiếp thứ ba lên hoặc sang phải khoảng 60 px để mép dưới nằm trên dải phụ đề (y ≤ ~860). |
| 75,7–80,3 (S13) · 86,8–89,6 (S14) · 55,6–58,6 và 59,9–61,9 (S09–S10) | Thẻ dòng thời gian, bảng bản đồ | **Còn.** S13 gần đứng 4,6 s, vẫn là đoạn đứng ≥4 s duy nhất trong phần lời. S14 gần đứng 2,8 s. Bản đồ còn hai quãng 2–3 s ít chuyển động sau khi khoanh hộp. | P2 | Như review v4: hiện dòng thân thẻ S13 lúc "the railroads" (77,51) hoặc "jammed" (79,66). Cho tàu S14 chạy vào từ "an old sailing ship" (88,97). Bản đồ: thêm đẩy chậm (≈1 %/s) sau mỗi hộp. |
| 7,23–7,8 (slide S02) · 33,33–33,9 (whip S07) | Desk + bưu thiếp | **Còn** (giống v4 từng frame). Chuyển cảnh đưa vào mặt bàn trống, bưu thiếp rơi hoặc trượt vào sau. | P2 | Cho bưu thiếp đầu (`at: 0`) nằm sẵn ở frame 0, hoặc đổi S07 sang cắt thẳng. |
| 66,0–67,0 (S11) | Biểu đồ | Số đếm bắt đầu 66,0, sớm khoảng 0,6 s so với "about" (66,61). Tiếng hiệu ứng đi cùng thanh lúc 66,0. | P2 (nhẹ) | Tùy chọn: dời `start` sang `rel("about")`. |
| Toàn tập | Phụ đề | **Còn.** Chưa có `.srt`. Số lớn vẫn viết bằng chữ ("two hundred and twenty-five thousand", "Under thirty thousand"). | P2 | Xuất `.srt` từ `buildCues`. Đổi số sang chữ số trong phụ đề. |
| 96,7–100,56 (S15) | Booklet Coral Gables | **Còn.** Hình không liên quan "buyers up north", có vân moiré. | P2 | Thay bằng quảng cáo báo phương Bắc hoặc ga tàu đi Florida. |
| 0–7,2 (S01) | Billboard Altos del Mar | **Còn.** Lời "1925", nhãn "1922". | P2 | Mở bằng ảnh 1925, giữ billboard cho S18. |
| 70,1–74,7 (S12) | Bưu thiếp News Tower + Alcazar | **Còn.** Hình minh họa chung cho "needs everything else to keep moving". | P2 | Ảnh ga, toa hàng hoặc cầu cảng 1925. |
| 75–96 (S13–S14) | Thẻ dòng thời gian | **Còn.** "Sept. 18, 1926" kết thúc ở x ≈ 1880 px, ngoài vùng an toàn chữ. Không bị cắt. Ảnh: `check-v5.jpg` (ô 78,0 / 95,6) | P2 | Giảm `x1` của `Timeline` xuống ≤1640. |
| 125,6–130,9 | Thẻ nguồn | **Còn.** Đứng 5,3 s, cả tập không có nhạc nền. Chấp nhận cho bản thử. | P2 | Khi đăng: nhạc hoặc ambient nhỏ (−28 đến −30 LUFS dưới giọng). |

P2 về nhãn "Sales office" của v4 đã gộp vào dòng đầu bảng. Nhãn "Flagler" đã hết nên không tính.

## 3. Quét lỗi mới hoặc tái phát
- **Khung đen:** không có. Ba dip đều hình chữ V, đáy 1 frame (74,70 · 111,83 · 125,60). Dip S17 và thẻ nguồn giống v4 từng frame.
- **Cắt cứng:** 12 cú cắt thẳng, cùng mốc với v4, đều ở đầu câu hoặc khoảng lặng. Không có nhảy hình mới. Chỗ nhảy cóc 48,33 đã hết.
- **Chữ cắt mép:** không có. Chỉ có "Sept. 18, 1926" sát mép phải (P2 cũ). Bản đồ không còn "oDay" và hộp không chạm mép.
- **Hình lệch lời:** các mốc đã sửa nay đều lệch ≤0,1 s (S01, S09, phụ đề). Phần không đổi giống v4 (đã lệch ≤0,1 s). Riêng số biểu đồ sớm 0,6 s (P2 nhẹ).
- **Phụ đề che chữ:** có một chỗ mới ở S02 (P2, nêu trên). Lower third S07, dòng nguồn S11, gạch đầu dòng S05, S13, S14, bản đồ: không đổi so với v4, không bị che.
- **Âm lượng:** −14,1 LUFS / −1,5 dBTP, đạt. Chỉ có 2 hiệu ứng dời mốc (bút S01, hiệu ứng biểu đồ), mức tiếng không đổi.
- **Lặp shot / mượn shot sau / độn:** không có. Thời lượng giữ nguyên 131,0 s.

## Ảnh minh họa
`/Users/anhtuan/Documents/Build Youtube Chanel/handoff/reviews/img/EN02-kokoro-v5/`
- `contact-000-130s.jpg`: contact sheet 2 s/khung (0–130 s)
- `dip-S13-74.4-75.3.jpg`: 14 frame cách 2 frame quanh dip S13
- `map-S09-S10-47-61.5.jpg`: bản đồ S09–S10, 0,5 s/khung
- `map-to-table-49.7-50.7.jpg`: lia từ bản đồ xuống bảng, 0,1 s/khung
- `S01-underline-4.0-5.4.jpg`: gạch chân S01, 0,2 s/khung
- `chart-S11-64-69.jpg`: biểu đồ S11, 0,5 s/khung
- `labels-12.5-36.0s.jpg`: crop full-res nhãn S02 và S07
- `S02-label-vs-caption-11.9-13.1s.jpg`: phụ đề đè nhãn bưu thiếp S02
- `check-v5.jpg`: 12,5 · 78,0 · 95,6 · 121,0 · 122,6 · 124,5 s
