# EN02 — Soát bản dựng thử Kokoro "The Florida Land Boom Ran on Paper" (cut-reviewer, 30/11/2026)

**Kết luận: Đạt có điều kiện** (đạt để làm bản thử nghiệm nội bộ; **chưa đăng được** cho đến khi sửa hết P1). 0 P0 · 4 P1 · 9 P2.

File: `video-studio/out/en02/en02-kokoro-v1.mp4` — 1920×1080, 30 fps, H.264 + AAC 48 kHz stereo, **132,5 s** (lời đọc 0,6–124,6 s; thẻ câu hỏi + nguồn 124,6–132,5 s).

## Đã xem / chưa xem
- Đã xem: contact sheet toàn tập 2 s/khung; phân tích từng khung (3.972 khung, 96×54) để tìm khung tối, khung đứng, cú cắt; khung gốc 1080p tại 3, 36, 55, 64, 98, 108,5, 128 s và dải khung quanh 70 s, 112 s.
- Âm thanh: đo loudnorm, silencedetect (khoảng lặng giữa câu).
- **Chưa kiểm được phát âm**: máy không có công cụ nhận dạng giọng (whisper…), reviewer không nghe được. Mục 7 phần "phát âm sai" **chưa xác nhận đạt**, cần anh Tuấn nghe một lượt (chú ý: "binder", "capsized", "Miami's", "1935?", "two hundred and twenty-five thousand").
- Không có file `.srt` đi kèm; phụ đề là chữ in cứng vào hình.

## Số đo
| Mục | Kết quả | Mục tiêu |
|---|---|---|
| Âm lượng tích hợp | **−14,1 LUFS** | ≈ −14 — đạt |
| True peak | **−1,5 dBTP** | ≤ −1 — đạt |
| LRA | 3,4 LU | — |
| Khung đen thật (toàn khung tối) | không có | — |
| Khung tối 1 frame lúc chuyển cảnh | 11 lần dễ thấy (xem P1-1) | 0 |
| Khung hình đứng hoàn toàn >1 s (chưa tính thẻ nguồn) | 12 đoạn, cộng lại ≈ 47 s (~38% thời gian có lời) | ≤1 s mỗi đoạn |
| Tư liệu bên thứ ba / đồ họa tự dựng | **68,4 s (52%) / 64,1 s (48%)**; bỏ thẻ nguồn 6,5 s thì 54% / 46% | — |

Chia thời lượng: tư liệu = billboard 0–7,4 + 116,4–122,4; bưu thiếp Flagler 7,4–13,1; booklet văn phòng 33,5–38,7; Venetian Islands 38,7–44,4; bản đồ LoC 44,4–61,8 (17,5 s); tháp Miami News 70,0–74,9; booklet Coral Gables 96,6–99,7; bản đồ thời tiết 103,4–106,0; sóng bão 106,0–108,8; ụ tàu 108,8–112,0; ảnh homesite 112,0–116,4. Đồ họa = thẻ tựa 13,1–18,3; binder 18,3–33,5; biểu đồ 61,8–70,0; dòng thời gian 74,9–96,6; câu hỏi 99,7–103,4 và 122,4–126,0; thẻ nguồn 126,0–132,5.

## Khớp hình với lời (theo timing.json)
Cú cắt bám rất sát đầu câu: S02 7,43/7,63 · S03 13,07/13,15 · S04 18,3/18,4 · S06 27,87/28,2 · S07 33,53/33,6 · S08 38,7/38,8 · S09 44,37/44,43 · S10 57,9/57,98 · S11 61,83/61,9 · S12 70,0/70,1 · S13 74,87/74,95 · S14 86,0/86,1 · S15 96,6/96,7 · S16 103,37/103,43 · S17 112,0/112,1 · S18 116,4/116,45 · S19 122,4/122,4. Trong S09: bảng "How Miami has grown" hiện 50,43 s, lời "Under thirty thousand" bắt đầu ≈51,15 s, khung đỏ 29.571 và 225.000 đánh đúng lúc đọc. Không có cảnh nào trễ lời; một chỗ đi trước lời (P2-3).

## Bảng lỗi
| Mốc giờ | Shot | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 7,43 · 13,07 · 33,53 · 38,70 · 44,33 · 61,80 · **70,00** · 106,03 · 108,83 · **112,00** · 116,37 | Mọi chỗ chuyển cảnh | **Nháy tối 1 frame**: khung trước biến mất, còn 1 frame nền nâu trống (độ sáng 17/255), rồi cảnh mới hiện trong 2–5 frame. Giữa hai ảnh sáng (70,0: 201→17→72; 112,0: 155→17→82; 61,8: 188→17) trông như chớp/giật. Có hệ thống ở mọi cảnh mới, các cú cắt giữa hai nền tối (18,3; 27,87; 74,87; 86,0; 96,6; 99,7; 122,4) ít thấy hơn. Ảnh: `img/EN02-kokoro/flash-frames-70s-112s.jpg` | **P1** | Sửa ở `sc()`/hiệu ứng vào cảnh: cho cảnh cũ chồng 6–8 frame lên cảnh mới (crossfade thật) hoặc cắt thẳng; không để frame nào chỉ có nền. Rồi đo lại: không frame nào sáng dưới 30 khi hai cảnh liền kề đều sáng. |
| 74,87–86,0 (S13) | Thẻ "Railroad embargo" | Đứng yên **10,4 s** (so khung 76 s và 85,5 s chỉ khác chữ phụ đề). Câu dài nhất, nặng dữ kiện nhất lại là khung chết lâu nhất. Đúng kiểu slideshow. | **P1** | Chia S13 thành 2–3 nhịp: tàu hỏa/toa chở hàng (ảnh PD hoặc vẽ) → đống vật liệu chờ ở ga → chữ "food and fuel only" đóng dấu. Ít nhất cho đồ họa chuyển động liên tục (đẩy máy, đường ray chạy vào, dấu EMBARGO đập xuống khi đọc "refused"). |
| 63,8–69,6 (S11) · 86,8–96,3 (S14) | Biểu đồ dân số · thẻ "Ship capsizes" | Biểu đồ đứng 5,8 s sau khi thanh chạy xong; thẻ tàu lật đứng 6,6 s + 2,9 s (chỉ phụ đề đổi). | **P1** | Biểu đồ: cho thanh 110.637 chạy chậm theo lời "about a hundred and ten thousand" và đẩy máy nhẹ vào khoảng chênh 225.000 ↔ 110.637. S14: thêm hình minh họa tàu chặn luồng (vẽ, vì ảnh Prinz Valdemar đã bị loại) hoặc ảnh cảng Miami 1925–26 có nguồn chắc; mốc "For weeks, the port was nearly shut" nên có thay đổi hình. |
| 106,0–108,8 (S16) | Ảnh "Storm surge, Miami Beach, Sept. 1926" | **Không có trong thẻ nguồn** (thẻ nguồn chỉ có LoC billboard/bản đồ/ụ tàu, NOAA, bưu thiếp + booklet, Flickr homesite). Thẻ trên hình cũng không ghi nơi giữ ảnh. Không rõ bản quyền. | **P1** | Xác định nguồn và giấy phép (fact-checker/người dựng ghi lại URL). Nếu không chứng minh được PD/CC thì thay ảnh. Thêm vào thẻ nguồn và mô tả. |
| 13,7–17,9 · 19,1–21,0 · 24,1–27,9 · 32,4–33,5 · 55,2–57,8 · 58,4–61,5 · 100,7–102,9 · 122,9–125,9 | Thẻ tựa, binder, bảng bản đồ, thẻ câu hỏi | Các khung đứng 1,1–4,2 s. Thẻ tựa đứng 4,2 s; danh sách binder đứng 3,8 s; bảng bản đồ đứng 2,6 s + 3,1 s giữa hai lần đánh dấu. | P2 | Thêm chuyển động chậm liên tục (đẩy máy 2–3%, chữ hiện theo nhịp lời). Riêng thẻ câu hỏi cuối có thể giữ vì là nhịp kết, nhưng nên ≤2 s rồi chuyển sang thẻ nguồn. |
| 33,5–38,7 (S07) | Booklet "Coral Gables sales office" | Lời nói "men trading them **on the streets of Miami**", hình là nội thất văn phòng trống, không người, không đường phố. Ảnh: `img/EN02-kokoro/mismatch-3s-36s-98s-108s.jpg` (ô trên phải) | P2 | Dùng ảnh phố Miami đông người 1925 (vd. Flagler St.; `miami_burdines_c1920.jpg` chưa dùng) cho S07; dời văn phòng bán hàng sang S05 hoặc bỏ. |
| 96,6–99,7 (S15) | Booklet "Coral Gables, 1925" (tòa nhà) | "Buyers up north began asking…": hình là một tòa nhà Coral Gables, không liên quan người mua ở miền Bắc. Ảnh booklet có vân moiré chéo thấy rõ. | P2 | Thay bằng hình gợi miền Bắc/người mua (quảng cáo bán đất đăng báo phương Bắc, ga tàu đi Florida) hoặc đồ họa bản đồ mũi tên Bắc → Florida đổi hướng. Nếu giữ ảnh booklet thì làm mờ nhẹ để bớt moiré. |
| 99,7–100,67 (S15) | Thẻ "Who is going to buy this from me?" | Thẻ câu hỏi hiện **≈1 s trước khi đọc** (câu thứ hai của S15 bắt đầu ≈100,67 s); trong lúc đó phụ đề vẫn là câu trước. | P2 | Dời thẻ vào đúng 100,6 s (hoặc gõ chữ hiện theo lời). |
| 0–7,4 (S01) | Billboard Altos del Mar | Lời "In the summer of 1925", thẻ nguồn trên hình ghi rõ "**1922**". Người xem tinh ý thấy lệch năm ngay câu đầu. | P2 | Đổi thẻ thành "Altos del Mar billboard, early 1920s" không giúp được nhiều; tốt hơn là mở bằng ảnh 1925 (đám đông văn phòng bán đất 1925) và để billboard 1922 ở chỗ khác. |
| 116,4–122,4 (S18) | Billboard (chi tiết) lặp lại | Lặp tư liệu S01. Có chủ đích (khép vòng, thẻ ghi "detail", khung cắt khác) nên chấp nhận được; nhưng lời nói về "binder boys' question" còn hình là quảng cáo của chủ đầu tư. | P2 | Chấp nhận. Nếu sửa S01 theo dòng trên thì lần lặp này thành lần đầu dùng, hết lặp. |
| 70,0–74,9 (S12) | Bưu thiếp tháp Miami News/Alcazar 1926 | Hình minh họa chung chung cho "needs everything else to keep moving"; không báo trước chuyện đường sắt/cảng. | P2 | Thay bằng hình đường ray/xe tải/công trường đang xây 1925, cầu nối sang S13. |
| 108,8–112,0 (S16) | Ảnh ụ tàu (panorama) | Lia ngang nhanh (sai khác ~10–12/frame ở 96 px suốt ~1,5 s), dễ rung ở 30 fps. | P2 | Lia chậm lại (giữ 3,2 s nhưng quãng lia ngắn hơn) hoặc lia trên bản cắt hẹp hơn. |
| Toàn tập | Thẻ nguồn nhỏ góc trên trái | Chữ xám nhạt trên ảnh sáng (billboard 0–7 s, sóng bão 106–109 s) gần như không đọc được. Ảnh: `img/EN02-kokoro/source-tags-lowcontrast.jpg` | P2 | Thêm nền tối mờ hoặc bóng chữ cho thẻ nguồn. |
| 124,6–132,5 | Thẻ nguồn | Lặng 8,3 s, thẻ chữ đứng 6,3 s; không có nhạc nền suốt video. Chấp nhận với bản thử, không hợp khi đăng. | P2 | Khi đăng: rút thẻ nguồn còn ~3 s có nhạc/ambient, chuyển ghi công chi tiết xuống mô tả. Cân nhắc nhạc nền nhỏ (−28 đến −30 LUFS dưới giọng). |

## Phụ đề (mục 5)
- Chữ in cứng, trắng trên hộp đen mờ, cỡ chữ ≈36 px ở 1080p, đọc được; tách theo câu, nội dung khớp đúng từng chữ với kịch bản ở mọi khung đã xem (S01–S19). Không thấy chồng mốc.
- Không che chi tiết quan trọng. Chỗ che nhiều nhất là dòng "OWNERS & DEVELOPERS / GEO. A. DANDEL" của billboard (3 s) và mép dưới ảnh booklet (36 s, 98 s) — chấp nhận.
- P2: số đọc thành chữ trong phụ đề ("two hundred and twenty-five thousand", "a hundred and ten thousand") — nên dùng số (225,000; 110,637) cho dễ đọc, khớp với bảng trên hình.
- P2: không có `.srt`. Kênh tiếng Anh nên có thêm `.srt` để tải lên YouTube (và cân nhắc bỏ chữ in cứng, vì người xem không tắt được).

## Ghi nguồn và CC BY (mục 8)
Thẻ nguồn 126–132,5 s (ảnh `img/EN02-kokoro/credits-128s.jpg`) có: LoC (billboard 1922, bản đồ 1925, ụ tàu R. S. Clements 1926); NOAA bản đồ thời tiết 18/9/1926; bưu thiếp Curt Teich/Tichnor và booklet Coral Gables 1925 qua Wikimedia Commons; "Hurricane homesite photos: 'Richard' (rich701), Flickr, CC BY 2.0"; điều tra dân số 1920/1930; Tindall 1965, Allen 1931. Dòng cuối: "Narration: AI voice (Kokoro)… Test cut — not for publication." Ảnh Prinz Valdemar đúng là **không** dùng, khớp fact-check.
- **Thiếu:** ảnh sóng bão Miami Beach (P1, đã ghi ở bảng).
- **CC BY 2.0 chưa đủ:** có tác giả + tên giấy phép (cả thẻ trên hình ở 112 s), nhưng thiếu tên/đường dẫn ảnh gốc, đường dẫn giấy phép và ghi chú đã chỉnh sửa (cắt, chỉnh tông, zoom). Ghi bổ sung trong mô tả YouTube khi đăng (P2). Thẻ ghi "photos" số nhiều nhưng chỉ dùng 1 ảnh homesite (`hurricane_homesite_3.jpg` không xuất hiện).
- Ghi giọng AI có ghi trên thẻ nguồn. Khi đăng cần bật nhãn "altered or synthetic content" của YouTube nếu chính sách yêu cầu với giọng tổng hợp.
- Thẻ nguồn chữ nhỏ (~24 px), màu xám trên nền nâu, chỉ đọc được khi dừng hình. Chấp nhận nếu mô tả có đủ.

## Dữ kiện trên hình (đối chiếu fact-check.md)
Khớp: 29.571 (1920), 225.000 "ToDay", 1.000.000 năm 1935, 110.637 (1930) trên biểu đồ; thẻ "Freight refused… almost everything but food and fuel" khớp câu đã sửa của S13; mốc dòng thời gian Fall 1925 / Jan. 1926 / Sept. 18, 1926 đúng. Không đọc "54 square miles" (đúng khuyến nghị). Bảng bản đồ trên hình vẫn thấy cột "54." — không đọc ra lời, chấp nhận.

## Ảnh minh họa
`/Users/anhtuan/Documents/Build Youtube Chanel/handoff/reviews/img/EN02-kokoro/`
- `contact-000-070s.jpg`, `contact-072-132s.jpg` — contact sheet 2 s/khung
- `flash-frames-70s-112s.jpg` — dải 6 frame quanh 70,0 s và 112,0 s (frame thứ 4 là nền trống)
- `mismatch-3s-36s-98s-108s.jpg` — S01 billboard 1922, S07 văn phòng, S15 tòa nhà, S16 sóng bão (không nguồn)
- `credits-128s.jpg`, `source-tags-lowcontrast.jpg`

---
## Đã sửa trong v2 (Claude Code, 30/11/2026) — `out/en02/en02-kokoro-v2.mp4`
- P1.1 nháy tối: bỏ fade-in từ nền tối, chuyển sang cắt thẳng.
- P1.2 thẻ cấm vận: thêm đẩy máy chậm + hai dòng "Allowed / Refused" hiện theo lời.
- P1.3 biểu đồ dân số: thêm đẩy máy + dòng chú thích "Less than half of the map's 'today'" (110.637 / 225.000 = 49%). Thẻ tàu lật: thêm sơ đồ luồng cảng (ghi "Illustration") có tàu lật và thuyền kẹt.
- P1.4 ảnh nước dâng không rõ nguồn: đã bỏ; bản đồ thời tiết dài hơn, lia ụ tàu chậm hơn.
- P2 đã sửa: S07 đổi sang ảnh phố Miami; thẻ câu hỏi lùi đúng lúc đọc; nhãn nguồn có nền tối; ghi công CC BY đủ link tác giả, link giấy phép, ghi chú đã cắt/zoom; thẻ cuối rút còn 5 s.
- P2 chưa sửa: không có nhạc nền; phụ đề đọc số bằng chữ; chưa có .srt; S12/S15 hình minh họa chung; chưa có người nghe soát phát âm.
- v2 chưa qua `cut-reviewer` lần hai.
