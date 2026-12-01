# T-EN04 ep01 v1: soát bản dựng "The Ponzi Scheme Before Ponzi" (cut-reviewer, 01/12/2026)

**Kết luận: Không đạt.** Tổng: **0 P0, 5 P1, 16 P2.** Phần kỹ thuật đạt: âm lượng, chuyển cảnh, không khung đen hay giật, thứ tự cảnh và dữ kiện khớp kịch bản. Năm P1 là lỗi theo tiêu chí bắt buộc:
- 23 khoảng không có sự kiện hình dài hơn 5 s (thêm 3 khoảng nữa ở màn kết);
- màn kết đứng yên 20 s;
- con dấu "CONVICTED" đè lên trang sách thật;
- dấu khoanh "stoop" ở S36 gần như không nhìn thấy;
- lower third không đọc được.

Sửa xong 5 P1 thì gửi lại.

File: `video-studio/out/en-ep01/en-ep01-v1.mp4`. 1920×1080, 30 fps, H.264 + AAC 48 kHz stereo, **865,7 s** (14:25,7). Bản điện thoại `en-ep01-v1-phone.mp4`: 1280×720, 27,8 MB (<30 MB), 865,69 s, cùng nội dung.

## Đã xem / chưa xem
- **Đã xem:**
  - Contact sheet toàn tập (2 s/khung, 433 khung, 5 tờ).
  - Khung lớn hoặc cắt full-res ở: 0,03 · 8,5 · 11,4 · 37,3 · 42,0 · 45,2 · 47,5 · 50,3 · 55 · 60 · 64 · 70–71 · 86,5 · 88,5 · 104 · 123–131 · 132 · 135 · 150 · 170 · 186 · 212,3 · 272,4–274,6 (dãy 0,2 s) · 290,5 · 331,5–332,5 · 376–384,5 · 443,1 · 479,8 · 505,6 · 559,3 · 564,7 · 578–586 · 599,5–601,5 · 610–613,5 · 656,5–657,6 · 676,9–678 · 721,0 · 727,5 · 772,5 · 780,5 · 807,0 · 815,7 · 822,0 · 829,5–833,8 · 841,5 · 846–865 s.
  - Dãy frame liên tiếp quanh 5 chỗ máy lia nhanh (120,1 · 239,0 · 361,8 · 499,7 · 655,9).
- **Đo bằng máy:**
  - Độ sáng từng frame (blackdetect).
  - Chênh lệch từng frame trên ảnh 64×30, đã bỏ dải phụ đề và chuẩn hóa flicker, để bắt khung đứng yên và cú nhảy.
  - Danh sách sự kiện hình (mark, chữ, cắt, điểm đến của máy) lấy từ scene list của bản render, đối chiếu `timing.json`.
  - Mức tiếng của hiệu ứng so với giọng.
- **Chưa kiểm được:**
  - Không nghe được, nên chưa kiểm phát âm (Ammon, Schlessinger, Manitoba) và âm sắc hiệu ứng.
  - Phụ đề chỉ soát qua khoảng 60 khung mẫu. Tất cả khớp kịch bản, nhưng chưa đọc hết từng cue.
  - Trong khoảng 130 dấu, mới soát trực tiếp trên hình khoảng 25 dấu. Số còn lại chỉ kiểm thời điểm theo scene list.
  - Không có file `.srt` để soát chồng mốc.

## Số đo
| Mục | v1 | Mục tiêu |
|---|---|---|
| Âm lượng tích hợp | **−14,1 LUFS** | −14 ±1: đạt |
| True peak | **−1,4 dBTP** | ≤ −1: đạt |
| LRA | 3,5 LU | — |
| Hiệu ứng so với giọng | Thud S01: max −5,1 dB, giọng quanh đó −2,7. Thud S94: −3,7, giọng −1,5. Pop/thud ở flash S105: −13,5, giọng −6,0. Whip S05: −11,6 | Thấp hơn giọng: đạt |
| Khung đen | Chỉ có đáy các dip (1–2 frame) ở 66,0 · 189,8 · 248,2 · 318,8 · 426,3 · 572,3 · 687,8 · 775,9 · 828,3. Hai dip vào thẻ nền tối có đoạn đen dài hơn: 50,97–51,50 (0,53 s) và 845,23–846,0 (0,77 s) | Đạt (dip có chủ ý) |
| Cắt thẳng / tổng chuyển cảnh | **59/77 = 77 %**. 12 dip, 2 whip, 2 slide, 2 flash | ≥60 %: đạt |
| Flash | 45,12 (S07) và 812,77 (S105), cách nhau 12 phút. Không đặt trên thẻ tiêu đề | Đạt |
| Chuyển cảnh không phải cắt | Đều ở đầu câu | Đạt |
| Khoảng giữa hai sự kiện hình | 464 sự kiện, **trung bình 1,85 s**, trung vị 0,98 s. **23 khoảng > 5 s** trong phần chính (dài nhất 8,4 s), thêm 3 khoảng ở màn kết | Trung bình ≤3 s: đạt. Không khoảng nào >5 s: **không đạt** |
| Khung đứng yên > 1 s | Màn kết 846–865,6: 6 đoạn đứng hẳn 1,0–1,6 s, nối nhau thành 20 s không chuyển động. Thẻ tựa S08: 51,97–53,40 · 57,03–58,20 · 63,43–64,87 (Drift 1,05 gần như không thấy). Cảnh ảnh và trang sách: không có | **Không đạt** (màn kết) |
| Giật / nhảy hình | 5 chỗ máy lia nhanh trong cùng trang (120,1 · 239,0 · 361,8 · 499,7 · 655,9). Xem từng frame thì là chuyển động có easing, không phải lỗi | Đạt |
| Tỷ lệ loại hình | Trang sách Train 580 s (**67 %**). Thẻ tự dựng 190 s (22 %). Báo 79 s (9 %). Ảnh 28 s (3 %) | Xem P2-1 |
| Bản điện thoại | 27,8 MB, cùng thời lượng | Đạt |

## Bảng lỗi
| Mốc giờ | Shot | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 1,5–7,1 · 51,2–57,8 · 95,5–100,8 · 103,5–110,3 · **122,6–130,9** · 222,2–227,7 · 347,4–352,8 · 354,2–359,3 · 374,8–380,2 · 383,3–389,6 · 390,7–396,1 · 408,6–414,0 · 451,7–457,5 · 488,6–494,7 · 547,9–554,0 · **577,7–585,8** · 629,9–635,4 · 636,2–641,8 · 670,2–676,1 · 745,7–752,6 · 770,0–776,2 · 807,0–812,8 · 837,9–843,0 (cộng màn kết, xem dòng sau) | Trang sách (p129, p126, p134, p135, p136, p137, p139, p140, p144, p146, p148), thẻ S08/S13, báo cũ S100, EPL S104 | **23 khoảng > 5 s không có sự kiện hình** (luật: không khoảng nào > 5 s). Trong các khoảng này máy chỉ trôi dọc trang tới đích kế tiếp. Nặng nhất: 122,6–130,9 (S15–S16, 8,4 s, đánh dấu "every Monday" xong thì trôi tới "pedler", không dấu nào) và 577,7–585,8 (S74–S75, 8,0 s, "Ammon had the money…" không có dấu). Ảnh: `img/T-EN04-v1/gap-122-131_577-586.jpg` | **P1** | Mỗi khoảng thêm một sự kiện đúng chữ đang đọc: S16 highlight "dividends him-self" ở chữ "delivering"; S75 highlight "Ammon had the money" / "the money was stolen" ở chữ "money"; S13 hiện dòng "a large Brooklyn church" ở chữ "church"; S08 cho dòng đỏ hoặc "SOLD TO THE CROWD" vào ở chữ "first" (≈57 s); S100 khoanh "520 per cent" ở chữ "faded". Chỗ nào không có chữ đi kèm thì đẩy máy tới đích mới. Chạy lại script đo khoảng cho tới khi không còn khoảng > 5 s |
| 845,5–865,6 | Màn kết S109–S111 | Thẻ tối **đứng yên 20 s**: `EpEndCard` không có Drift. Chỉ có 3 sự kiện: tiêu đề 845,6, "Coming: Charles Ponzi…" 852,5, "Sold to the Crowd" 858,4, nguồn 858,6. Hai khoảng 7,0 s và 5,9 s, và 7,0 s cuối (858,6–865,6) không có gì. Trong đó tiếng **im hẳn 5,7 s** (859,9–865,6, −91 dB). Ảnh: `img/T-EN04-v1/endcard-846-865.jpg` | **P1** | Bọc `EpEndCard` trong `Drift` (1,03–1,04). Thêm sự kiện ở chữ "snake" (S109) và "story" (S110), ví dụ một hình public domain cho tập sau. Rút `END` từ 4,5 s xuống ≈2 s, hoặc giữ đuôi nhưng thêm một hình động. |
| 719,9–722,9 | S94, trang p125 | Con dấu đỏ **"CONVICTED"** (`Stamp`) đè lên trang sách thật. Luật skill §4: Stamp chỉ dùng cho con dấu có thật hoặc hình minh họa có ghi rõ. Con dấu còn che đúng chữ đang đọc ("June, 1903, of receiving"), và phụ đề đè lên mép dưới con dấu. Ảnh: `img/T-EN04-v1/S94-stamp-721.0.jpg` | **P1** | Bỏ Stamp. Chỉ giữ highlight "convicted… of receiving stolen goods", thêm `Underline` hoặc `Circle` ở chữ "convicted" và `DateTag` "JUNE 17, 1903". Nếu muốn giữ chữ "CONVICTED" thì làm thẻ riêng có nhãn "Illustration", không đặt lên tư liệu. |
| 272,7–274,9 | S36, trang p131 | "That is when the stoop gave way": dấu khoanh `c_stoop` bắt đầu vẽ lúc 273,5. Lúc đó máy đã rời dòng "the stoop broke down" để lia xuống đích kế tiếp ("bookkeeping"). Dòng được khoanh trôi ra mép trên, nên dấu gần như không đọc được (dưới 0,3 s). Nguyên nhân chung: `ImageCamera` tới đích 0,8 s trước chữ rồi đi ngay tới key sau, không dừng lại trên dấu. Chỗ này lộ rõ nhất vì đích sau ở xa. Ảnh: `img/T-EN04-v1/S36-circle-272.4-274.6.jpg` | **P1** | Trong `doc()`, sau mỗi key đích thêm một key giữ cùng rect tới `rel + 1.0` (hoặc tới chữ kế tiếp nếu gần hơn). Xem lại các chỗ máy lia xa ngay sau dấu: 120,1 · 239,0 · 361,8 · 499,7 · 655,9 |
| 49,6–51,2 · 68,9–71 · 330,0–333 · 600,6–601,3 · 612,5–613,5 | Lower third Ponzi, Miller, Ammon, Raymond Street Jail, Sing Sing | Lower third chữ trắng không có nền, đặt thẳng lên trang sách hoặc ảnh sáng. "William F. Miller" và "Col. Robert A. Ammon" lẫn vào chữ in. Dòng phụ ("clerk, age 21", "lawyer, New York", "Boston, 1920", "ten years") **không đọc được**. Ảnh: `img/T-EN04-v1/lowerthirds-closeup.jpg` | **P1** | Cho `LowerThird` một nền mờ (ink 70–80 %) hoặc dời lên vùng trống. Kiểm lại ở 720p (bản điện thoại) |
| 600,6–601,3 | S77, Raymond Street Jail | Lower third "Raymond Street Jail" hiện ở chữ "jail" (gần cuối câu), cảnh cắt sau 0,7 s | P2 | Cho hiện ở đầu cảnh (596,0) hoặc ở chữ "Brooklyn" |
| Toàn tập | — | **Đơn điệu**: 67 % thời lượng là trang sách Train với cùng kiểu xử lý (sepia + highlight vàng). Ảnh thật chỉ 28 s. Cold open 0–28,9 s là một trang chữ. Đây là rủi ro "slideshow" lớn nhất của tập, dù không vi phạm con số nào. Ảnh: `contact-sheets/T-EN04-v1/sheet-0*.jpg` | P2 | Trước khi đăng: tìm tư liệu đã ghi trong `sources.md` §3 (tranh khắc báo NY 11/1899 về đám đông Floyd Street, chân dung Miller/Ammon, ảnh phố Brooklyn). Ưu tiên dùng cho cold open và S33–S36. Đổi cách xử lý trang (Clipping trên Desk, SplitCompare) cho vài cảnh |
| 1,2–28,9 và 248,5–285,4 · 828,6–834,9 | p131 dùng 3 lần | Cold open, S33–S37 và S107 đều dùng p131. S35 dùng lại đúng dấu `o_fridays` của cold open, cùng màu sepia | P2 | Cảnh S33–S37 đổi xử lý (Clipping hoặc grayscale) hoặc thay bằng tư liệu khác. S107 đã đổi sang grayscale: giữ |
| 45,1–51,2 và 778,2–784,2 | Ảnh Ponzi 1915 dùng 2 lần | Lần 2 (S101) cùng ảnh, cùng grayscale, khung gần giống lần 1 | P2 | Lần 2 dùng tít báo 1920 (EPL 12/08 đã có) hoặc khung khác hẳn (cắt sát mắt) |
| 817,9–828,6 | S106 gọi lại p134 | Callback "The Post (of Boston)" lặp đúng xử lý của S50–S51 (khoanh đỏ + highlight, sepia). Nét khoanh cắt qua chữ "said" | P2 | Dùng SplitCompare (p134 bên trái, tít Ponzi 1920 bên phải) như shotlist, hoặc đổi sang grayscale |
| 607,1–613,6 · 778,2–784,2 | Sing Sing, Ponzi lần 2 | `DateTag` "APRIL 1900" đặt trên ảnh Sing Sing chụp từ máy bay, đời sau (sổ nguồn dặn "không gắn năm 1900"). "BOSTON · 1920" đặt trên ảnh Ponzi 1915. Nhãn nguồn đã ghi đúng năm nhưng date tag dễ gây hiểu lầm. Lower third S07 "Charles Ponzi / Boston, 1920" cũng vậy. Ảnh: `img/T-EN04-v1/tags-datetag-closeup.jpg` | P2 | Đặt date tag trên trang sách hoặc báo (S79 sang p143/CoA), hoặc ghi "1900: CONVICTED" trên một thẻ riêng. Đổi sub S07 thành "photographed 1915" |
| 10,8–12,6 | S02, p131 | "Nobody went home." lại highlight "People struggling to get up the steps": chữ đánh dấu không phải câu đang đọc | P2 | Dời `o_steps` sang S03 ("At the top of the steps"), S02 chỉ cho máy đi |
| 211,6–215,0 | S28, p148 | Highlight "most practical philosopher, whose only receipt" bị cắt ở cuối trang. Phần khớp lời ("hard work and thrift" = "frugality and industry") nằm ở p149 và không được hiện | P2 | Thêm cảnh ngắn p149 với `m_franklin2` ở chữ "thrift" |
| 558,7–560,1 | S72, Scranton Tribune | Lời đọc "found the doors … shut", highlight "temporary receiver of the defunct Franklin syndicate": hình không nói điều lời đọc nói | P2 | Đổi lời thành "…the Syndicate was put in the hands of a receiver", hoặc tìm báo có chữ "doors closed" |
| 442,5–444,2 | S57, p136 | Hộp `r_tel2` ("Big profits. Remit at once") bao trọn hai dòng, gồm cả "begin Saturday or Monday morning" không được đọc. Hai hộp chồng mép nhau | P2 | Chia thành 2 rect theo từng dòng (lấy `rects` thay vì `box`) |
| 285,4–292,9 · 834,9–845,5 | BigNumber S38, ClosingWords S108 | Thẻ $430,000 không có nhãn nguồn hay "Illustration". ClosingWords dùng ảnh biên lai p130 làm nền mà không có SourceTag | P2 | S38 thêm nhãn "Arthur Train (1908), pp. 132–133". S108 thêm SourceTag p130 |
| 100,8–110,3 · 834,9–845,5 · 230,2–236,5 | TextCard S13, ClosingWords S108, CourtQuote S31 | Chữ trên thẻ trùng phụ đề hơn 1 s ("People at church trusted him.", "A promise. A few real payments…", "Someone holding the bag.") | P2 | Thêm các khoảng đó vào `hideCaptions` |
| 376–390 · 828–834 | p134, p131 | Bản scan có sẵn nét bút đỏ (gạch dưới "Miller." ở p134, "on that day" ở p131), trông giống dấu của mình và làm loãng dấu thật | P2 | Đóng khung tránh các nét đó, hoặc ghi chú trong sổ nguồn. Không sửa ảnh gốc |
| 51,2–66,3 | Thẻ tựa S08 | Drift 1,05 trên 15 s gần như không thấy. Có 3 đoạn đứng 1,0–1,4 s | P2 | Drift 1,08 hoặc cho chữ "SOLD TO THE CROWD" và "the money?" hiện ở chữ |
| Toàn tập | Phụ đề | Chưa có `.srt`. Phụ đề in sẵn viết số bằng chữ ("nineteen twenty", "fifty percent in forty-five days", "four hundred and thirty thousand dollars") | P2 | Xuất `.srt` từ cue. Đổi số sang chữ số trong phụ đề, giữ chữ trong lời đọc |
| 0–28,9 | Cold open | Mở đầu 1,5–7,1 không có dấu (đã tính trong P1 về khoảng trống), và 30 s đầu chỉ có một trang chữ. Câu hook "stoop broke down" chỉ có highlight vàng | P2 | Xem P2 về đơn điệu. Ít nhất cho `Underline` đỏ + thud ở "stoop" để tách khỏi các highlight khác |

## Quét theo tiêu chí
- **Nhịp hình:** trung bình 1,85 s, đạt. 23 khoảng > 5 s (P1), thêm 3 khoảng ở màn kết (P1). Khung đứng > 1 s chỉ có ở màn kết (P1) và thẻ tựa (P2).
- **Chuyển cảnh:** 77 % cắt thẳng. Hai flash cách nhau 12 phút. Không flash trên thẻ tiêu đề. Mọi dip, whip, slide đều nằm đầu câu. Các cú cắt giữa câu (S15 "And | every", S63 "The | best", S68 "the | elevated") là cắt thẳng vào hình đúng chữ, chấp nhận được.
- **Dấu đúng chữ, đúng chỗ:** 25 dấu soát trên hình đều hiện đúng lúc chữ được đọc (lệch ≤0,1 s) và đúng dòng OCR. Ví dụ: "ten" S05 31,66 → highlight 31,7; "cried" S85 657,56 → 657,6; "jig's", "Nowhere", "dense", "surrendered", "Post". Lỗi: S36 (P1), S02, S28, S57, S72 (P2). Ảnh: `img/T-EN04-v1/mark-sync-15-samples.jpg`, `img/T-EN04-v1/mark-sync-S05-S85-S87-S48.jpg`.
- **Nhãn nguồn:** mọi trang sách, báo và ảnh có SourceTag. Các thẻ tự dựng ghi "Illustration" hoặc "Court record, transcribed". Còn thiếu ở S38 và S108 (P2). Nhãn khớp hình, trừ date tag trên ảnh đời sau (P2).
- **Chữ trên màn hình mà lời không nói:** không thấy chữ nào ngoài lời hoặc fact-check. Thẻ tựa, tên chương, "HOW THE MONEY MOVED" là tiêu đề, chấp nhận được. Mọi con số trên màn hình ($430,000; 1 triệu / 12.000; ≥4 năm / 10 năm; 50 % / 45 ngày) khớp kịch bản và fact-check.
- **Thứ tự cảnh, dữ kiện:** cảnh đi đúng S01→S111. Ngày tháng (Feb 1899, Nov 21/24 1899, April 1900, June 1903, Aug 2/12 1920) và tên (Schlessinger hai chữ s) khớp kịch bản.
- **Phụ đề che chữ:** không thấy phụ đề che chữ đang được đánh dấu. Có che mép dưới con dấu S94 (gộp vào P1 Stamp).
- **Kỹ thuật:** không có khung đen ngoài dip, không có frame lỗi, không có chữ bị cắt mép. Lower third không đọc được (P1).
- **Âm thanh:** đạt mức. Không có nhạc nền (đúng chủ ý). Đuôi im 5,7 s (gộp vào P1 màn kết).
- **Lặp shot / mượn shot sau / độn:** không mượn shot sau. Lặp tư liệu: p131 ×3, Ponzi ×2, p134 ×2 với xử lý gần giống (P2). Đuôi 5,7 s sau lời cuối là phần độn nhẹ (gộp vào P1 màn kết).

## Ảnh minh họa
- Contact sheet: `handoff/reviews/contact-sheets/T-EN04-v1/sheet-01.jpg` … `sheet-05.jpg` (2 s/khung, 10 cột, mỗi tờ 200 s; tờ n, ô i ↔ giây (n−1)·200 + 2·i)
- `handoff/reviews/img/T-EN04-v1/gap-122-131_577-586.jpg`
- `handoff/reviews/img/T-EN04-v1/endcard-846-865.jpg`
- `handoff/reviews/img/T-EN04-v1/S94-stamp-721.0.jpg`
- `handoff/reviews/img/T-EN04-v1/S36-circle-272.4-274.6.jpg`
- `handoff/reviews/img/T-EN04-v1/lowerthirds-closeup.jpg`, `lowerthirds-callbacks-end.jpg`
- `handoff/reviews/img/T-EN04-v1/tags-datetag-closeup.jpg`
- `handoff/reviews/img/T-EN04-v1/mark-sync-15-samples.jpg`, `mark-sync-S05-S85-S87-S48.jpg`
- `handoff/reviews/img/T-EN04-v1/S107-S36-S38-S95.jpg`, `cards-thesis-bucket-machine.jpg`, `fast-pans-238.6-655.5.jpg`
