# EN02 v3: soát bản dựng thử Kokoro "The Florida Land Boom Ran on Paper" (cut-reviewer, 30/11/2026)

**Kết luận: Đạt có điều kiện.** Đạt để làm bản thử nghiệm nội bộ, **chưa đăng được** cho tới khi sửa hết P1. Tổng: 0 P0, 4 P1, 16 P2 (chưa tính 3 chỗ dip nhẹ nằm chung dòng P1 dip).

**So với v2:** v3 sống động hơn rõ. Tổng thời gian khung đứng hoặc gần như đứng giảm từ **67,5 s (15 đoạn)** xuống **34,3 s (11 đoạn)**, đo cùng một cách trên cả hai bản. Riêng hai thẻ dòng thời gian S13–S14 trước đây đứng 10,5 s + 9,9 s, nay đã có chuyển động và chữ hiện theo nhịp. Đổi lại, v3 có 3 lỗi mới do bộ hiệu ứng: thẻ S13 chữ hiện trước lời; chữ bị cắt mép trái do đẩy máy; dip vào cảnh là một frame đen cắt cứng. Còn một lỗi tái phát từ v1: biểu đồ dân số gần như đứng yên.

File: `video-studio/out/en02/en02-kokoro-v3.mp4`. 1920×1080, 30 fps, H.264 + AAC 48 kHz stereo, **131,0 s** (3.927 frame). Lời đọc từ 0,6 đến 125,1 s, thẻ câu hỏi đến 125,5 s, thẻ nguồn 125,5–130,9 s.

## Đã xem / chưa xem
- **Đã xem:** contact sheet toàn tập (2 s/khung). Phân tích từng frame (3.927 frame, thu 96×54, đã chuẩn hóa độ sáng để loại nhấp nháy của FilmLook) để tìm cú cắt, frame đen/trắng và khung đứng. Đã xem từng frame quanh cả 18 chỗ chuyển cảnh. Đã xem khung 1080p tại 3; 24; 31; 35,5; 55; 59,5; 66; 72,5; 79; 85,5; 91; 95,5; 98; 101,8; 114; 119; 128 s, và dải mép trái 82–86 s.
- **Đã đối chiếu** mã dựng `video-studio/src/episodes/EN02PilotV3.tsx` và `src/en-fx/` để hiểu cảnh định làm gì. Mọi kết luận đều đo lại trên video xuất ra.
- **Âm thanh:** đo loudnorm. Silencedetect từng câu S01–S18 để lấy mốc cụm từ. Tách hiệu ứng âm thanh bằng cách trừ `narration.wav` (đã căn lệch 42,7 ms) khỏi tiếng trong video, rồi đo mức và mốc của 25 hiệu ứng.
- **Chưa kiểm được:** phát âm (máy không có công cụ nhận dạng giọng, reviewer không nghe được), cảm nhận âm sắc của các hiệu ứng. Mốc từng chữ trong câu chỉ **ước lượng** theo số âm tiết giữa hai khoảng lặng, sai số khoảng ±0,3 s. Không có `.srt` để soát.
- **Đối chiếu v2:** chạy cùng phép đo khung đứng và cú cắt trên `en02-kokoro-v2.mp4`. Không xem lại v2 bằng mắt.

## Số đo
| Mục | v3 | Mục tiêu / v2 |
|---|---|---|
| Âm lượng tích hợp | **−14,1 LUFS** | ≈ −14: đạt (v2 −14,1) |
| True peak | **−1,4 dBTP** | ≤ −1: đạt (v2 −1,5) |
| LRA | 3,3 LU | (v2 3,4) |
| Frame đen giữa hai cảnh | 4 lần, đều do dip (74,63 · 111,77 · 122,07 · 125,53) | v2: 74,87 · 122,30 |
| Khung đứng/gần đứng >1 s | 11 đoạn, **34,3 s** (trừ thẻ câu hỏi và thẻ nguồn cuối: 6 đoạn, 26,0 s) | v2: 15 đoạn, 67,5 s |
| Sự kiện hình trong phần lời (0–125,5 s) | **48 sự kiện**; khoảng cách TB **2,6 s**, trung vị 2,6 s, dài nhất **5,5 s** (80,6→86,1); 13 quãng >4 s | — |
| Chuyển cảnh có hiệu ứng | 14/18 (slide 4, whip 4, dip 4, flash 2) + 4 cắt thẳng | — |
| Hiệu ứng âm thanh | 25 tiếng (whoosh 4, paper 6, pop 2, pen 5, thud 5, tick 3) | — |

**Sự kiện hình được tính:** cắt/chuyển cảnh, điểm bắt đầu một chuyển động máy mới, gạch/khoanh/hộp, chữ hoặc vật thể hiện ra. Danh sách theo giây: 0 · 2,4 · 4,2 · 4,4 · 7,2 · 8,8 · 10,3 · 13,0 · 13,4 · 18,0 · 20,7 · 22,1 · 23,5 · 27,6 · 28,6 · 29,6 · 30,6 · 33,3 · 33,9 · 38,8 · 44,0 · 46,6 · 49,8 · 50,4 · 52,6 · 53,0 · 57,4 · 58,1 · 61,6 · 63,0 · 65,2 · 70,1 · 74,6 · 77,8 · 80,6 · 86,1 · 87,6 · 90,6 · 91,1 · 96,3 · 100,6 · 103,2 · 104,6 · 106,6 · 111,8 · 116,2 · 117,2 · 122,1.

**Các quãng >4 s không có sự kiện mới:**
- 80,6→86,1 (5,5 s): dòng thời gian, đẩy máy chậm.
- 38,8→44,0 (5,2 s): Venetian, có đẩy máy.
- 106,6→111,8 (5,2 s): lia ụ tàu.
- 91,1→96,3 (5,2 s).
- 117,2→122,1 (4,9 s).
- 33,9→38,8 (4,9 s).
- 65,2→70,1 (4,9 s): biểu đồ **đứng**.
- 13,4→18,0 (4,6 s): thẻ tựa **đứng**.
- 70,1→74,6 (4,5 s).
- 111,8→116,2 (4,4 s).
- 53,0→57,4 (4,3 s): bản đồ **đứng**.

Quãng có máy lia/đẩy liên tục thì chấp nhận được. Ba quãng đánh dấu **đứng** là chỗ trông như slideshow.

## Khớp hình với lời
Mọi cảnh mới bắt đầu đúng đầu câu theo `timing.json`. Hiệu ứng chuyển cảnh bắt đầu sớm 0,2–0,4 s, chấp nhận được. Không có cảnh nào trễ lời. Có hai vấn đề:
1. **Hình trong cảnh chạy trước lời.** Chữ và chi tiết đồ họa hiện theo mốc giây cố định, không theo chữ được đọc. Lệch từ 1 đến 4,5 s ở S05, S09, S11, S13, S14 (xem bảng lỗi).
2. **Mốc trong cảnh lệch thêm 0,27–0,4 s ở mọi cảnh có chuyển cảnh.** Đồng hồ cảnh tính từ lúc *bắt đầu chuyển cảnh*, nhưng mốc hiệu ứng âm thanh lại tính từ `from`. Vì vậy hình đi sớm, tiếng đi trễ (xem P2 về tiếng bút).

## Bảng lỗi
| Mốc giờ | Shot | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 77,8 · 80,6 (S13) · 86,4–94,1 (S14) | Thẻ "Railroad embargo" · thẻ "Ship capsizes" + sơ đồ luồng | **Đồ họa nói trước lời.** S13: dòng "✓ Allowed: food, fuel, perishables" hiện lúc 77,8 s, khi lời mới tới "the railroads into South Florida". Cụm "food and fuel" đọc khoảng 82,3 s, tức hình đi sớm khoảng 4,5 s. Thứ tự cũng ngược: lời nói "refused…" (≈80,2 s) trước, "but food and fuel" sau; hình hiện Allowed trước, Refused sau. S14: tàu lật trên sơ đồ 87,6–89,1 s, trước chữ "capsized" (≈90,1 s). Chữ "PORT BLOCKED" và tiếng thud hiện 90,6 s, khi lời còn ở "…in the channel to Miami's harbor". Câu "For weeks, the port was nearly shut" bắt đầu 93,3 s, chữ "shut" ≈95,2 s, tức sớm 3–4,5 s. Ảnh: `check-B-66-79-91-119s.jpg` (ô 79 s, 91 s) | **P1** | Đặt mốc theo cụm lời (khoảng lặng trong `S13.wav`: 0,34–2,03 / 2,50–8,27 / 8,73–10,19 s; trong `S14.wav`: 0,32–2,59 / 2,94–6,54 / 7,20–7,77 / 8,07–9,31 s). Gợi ý: "✗ Refused" lúc ≈80,2 s; "✓ Allowed" lúc ≈82,3 s ("food and fuel"); "building materials" sáng lên lúc ≈83,7 s. Tàu lật lúc ≈89,9 s; "PORT BLOCKED" + thud lúc ≈94,2 s ("the port was nearly shut"). Tốt nhất là lấy mốc từng chữ (forced alignment) cho mọi `at` trong cảnh. |
| 13,5–18,0 · 53,1–57,4 · 63,1–69,5 | Thẻ tựa · bảng "How Miami has grown" · biểu đồ "map vs. the count" | **Khung đứng ≥4 s.** Thẻ tựa đứng 4,5 s (không đẩy máy). Bản đồ giữ khung 4,3 s trong lúc đọc "Today, it says, two hundred and twenty-five thousand", chỉ có hộp đỏ 225,000 hiện lúc 53,0 s. Biểu đồ **gần như đứng 6,4 s**: có đẩy 6% trong 8,2 s, nhưng đo không phân biệt được với khung tĩnh, tức người xem cũng không thấy. **Tái phát P1-3 của v1** ("biểu đồ đứng 5,8 s"): v2 thêm đẩy máy và chú thích nhưng chưa đủ. Ảnh: `check-C-24-31-55-114s.jpg` (ô 55 s), `check-B-66-79-91-119s.jpg` (ô 66 s) | **P1** | Thẻ tựa: rút còn ≤2 s hoặc cho chữ "Paper" đổi màu/gạch đúng lúc đọc "a piece of paper" (≈16,5 s). Đẩy máy ≥3%/s. Bản đồ: bỏ khóa khung 52,6–57,4, đẩy chậm từ "ToDay" sang "225,000", hoặc cho hộp vẽ đúng lúc "two hundred…" (≈55,1 s). Biểu đồ: thanh 110,637 chạy theo lời "about a hundred and ten thousand" (≈67,0 s), đẩy máy ≥10% hoặc gióng vạch nối 225,000 ↔ 110,637 lúc 67–69 s. |
| ≈82–86,1 (S13) | Thẻ "Railroad embargo" (Push 1.1) | **Chữ bị cắt mép trái.** Đẩy máy 10% quanh tâm làm cột chữ tràn ra ngoài vùng an toàn từ khoảng 79 s. Tới ≈85 s, "Freight" thành "reight", "everything" thành "verything", dấu ✓/✗ và chữ "R" bị xén. Ảnh: `S13-left-edge-crop-82-86s.jpg`, `check-D-85-95-59-72s.jpg` (ô 85,5 s) | **P1** | Đặt tâm đẩy máy vào cột chữ (transform-origin bên trái), hoặc giảm còn 1.04, hoặc dời cột chữ vào ≥120 px. Kiểm lại frame cuối mỗi cảnh có `Push`. |
| **111,77** (chính) · 74,63 · 122,07 · 125,53 | Dip vào homesite S17 · dòng thời gian S13 · thẻ câu hỏi · thẻ nguồn | **Dip làm một nửa: cắt cứng sang frame đen.** Cảnh cũ không mờ dần, mà biến mất trong 1 frame xuống đen tuyền (độ sáng 154→1 lúc 111,77; 177→2 lúc 74,63; 124→2 lúc 122,07), rồi cảnh mới hiện dần trong 10 frame. Ở 111,77 hai cảnh đều sáng (ụ tàu → homesite), nên trông như chớp tắt/mất tín hiệu, cùng cảm giác với **P1-1 của v1**. Ở 74,63 và 122,07 cảnh sau tối nên đỡ hơn. Ảnh: `transitions-2.jpg` (hàng 2, 4, 5), `transitions-1.jpg` (hàng 7) | **P1** (111,77) · P2 (còn lại) | Sửa `TransitionIn` kiểu `dip`: cho cảnh cũ mờ xuống đen trong 5 frame **rồi** cảnh mới hiện trong 5 frame (cần lớp đen phủ lên cả cảnh cũ), hoặc đổi 111,77 thành cắt thẳng hoặc hòa hình. |
| 63,0–68,7 (S11) | Biểu đồ | Thanh và số "110,637" hiện lúc 63,0 s, chú thích "Less than half…" lúc 65,2 s. Lời "about a hundred and ten thousand" ≈67,0 s, tức sớm khoảng 4 s. Nhãn "U.S. Census, 1930" khớp với "Even in 1930, when the census…" nên chỉ ở mức P2. | P2 | Gộp với sửa P1 biểu đồ: cho số chạy từ ≈66,0 s, chú thích hiện sau khi đọc xong số (≈68,7 s). |
| 20,7 · 22,1 · 23,5 (S05) · 53,0 (S09) | Gạch đầu dòng binder · hộp 225,000 | Ba gạch đầu dòng hiện cách đều 1,4 s, không theo lời. "first real payment due later" hiện 23,5 s, lời ≈25,4 s (sớm 1,9 s). Hộp 225,000 hiện 53,0 s, lời "two hundred and twenty-five thousand" bắt đầu 55,1 s (sớm 2,1 s; trước cả "Today" 53,8 s). | P2 | Mốc theo cụm lời: S05 cụm 2 bắt đầu 25,36 s. Hộp 225,000 lúc ≈55,1 s. |
| 106,56 (S16) | Whip bản đồ bão → ụ tàu | **Chuyển cảnh giữa câu.** Whip rơi vào giữa cụm "when a major hurricane hit Miami" (105,8–107,7 s). Tiếng whoosh (−17 dB RMS) to hơn giọng lúc đó (−20 dB) đúng chữ "hurricane". Ảnh thiệt hại ụ tàu hiện lúc lời nói "the boom was already fading". | P2 | Dời whip về khoảng lặng 109,5–110,2 s, ngay trước "The storm finished it." Giữ bản đồ bão (khoanh tâm bão đã có) tới đó. |
| 29,2 · 30,2 (S06) · 4,4 (S01) | Thud dấu "RESOLD" · bút gạch chân | Thud ngang mức giọng (−17,4 dB so với giọng −16,7/−17,9 dB) đè lên giữa cụm "the binder itself could be sold". Tiếng bút ở 4,4 s (−19,3 dB) to hơn giọng tại chỗ đó (−21,6 dB, "pieces of Florida"). | P2 | Hạ thud khi có lời xuống `vol` 0.4–0.5 (≈ −6 dB), hoặc đặt dấu thứ hai vào khoảng lặng 31,15–31,6 s. Chung một quy tắc: hiệu ứng nằm dưới giọng ≥6 dB khi chồng lên lời. |
| 50,43/50,83 · 53,03/53,43 · 58,08/58,48 | Hộp đỏ trên bản đồ (hình / tiếng) | **Tiếng bút trễ hình 0,4 s.** Hộp vẽ xong trong 0,35 s, tiếng bút bắt đầu khi hộp đã vẽ xong. Nguyên nhân: đồng hồ cảnh bắt đầu sớm hơn `from` 12 frame (slide) nhưng `sfx.at` tính từ `from`. Cùng lỗi hệ thống ở mọi cảnh có chuyển cảnh: S02 paper trễ khoảng 0,4 s so với lúc ảnh bắt đầu bay vào, S11 tick trễ 0,27 s. | P2 | Trong `EpisodeTrack`, cộng `TRANSITION_FRAMES[kind]/FPS` vào sfx của cảnh (hoặc trừ ở hình) để hai đồng hồ trùng nhau. |
| 12,96 · 103,21 | Flash (tiếng pop) | Hai tiếng pop là tiếng hiệu ứng to nhất (−13,3 / −14,5 dB RMS, ngang khoảng 85–90% âm tiết to nhất của giọng). Rơi vào khoảng lặng nên nghe như tiếng nổ. Đỉnh −6,6 dBTP, không vượt giọng. | P2 | Hạ pop khoảng −6 dB. Flash ở thẻ tựa (13 s) không phải "sự thật gây sốc", cân nhắc đổi sang slide hoặc cắt thẳng, chỉ giữ flash cho cơn bão. |
| Toàn tập | Hiệu ứng chuyển cảnh | 14/18 chỗ đổi cảnh có hiệu ứng, kèm 25 tiếng hiệu ứng trong 125 s (khoảng 1 tiếng/5 s). Ý nghĩa nhìn chung hợp (slide = tư liệu mới, whip = cùng chuyện, dip = nhảy thời gian, flash = bão), nhưng mật độ dễ thành "mẫu template". Không thấy giật hay hở nền ở whip/slide: cảnh cũ vẫn nằm dưới, nền dưới slide là cảnh cũ. | P2 | Đổi 2–3 chỗ sang cắt thẳng (gợi ý: S04 slide 18,0 · S11 whip 61,6 · S19 dip 122,1). Bỏ tiếng paper ở slide khi cảnh có tiếng giấy riêng. |
| 35,5 (S07) | Bưu thiếp Burdines + lower third "The 'binder boys' / Miami, 1925" | Ảnh là mặt tiền cửa hàng Burdine's, vỉa hè trống, không có người hay cảnh buôn bán, nhưng lower third ghi "The 'binder boys'". Nhãn nguồn trên cùng khung ghi "c. 1920", lower third ghi "1925", hai mốc năm vênh nhau. Ảnh: `check-A-3-35-98-101s.jpg` (ô 35,5 s) | P2 | Dùng ảnh phố Flagler đông người. Đổi lower third thành "Flagler Street, Miami" và để chữ "binder boys" nằm trong phụ đề, hoặc đổi năm cho khớp nhãn nguồn. |
| 7,2–13,1 (S02) · 70,1–74,6 (S12) | Bưu thiếp Miami News Tower | **Lặp chủ thể:** cùng một tòa tháp (Miami News/Freedom Tower) xuất hiện ở S02 (`miami_news_building_1925.jpg`) và lại chiếm cả S12 (`miami_alcazar_newstower_1926.jpg`). S12 vẫn là hình minh họa chung cho "needs everything else to keep moving" (P2 v1 chưa sửa). | P2 | Thay S12 bằng hình gợi vận tải hoặc công trường: ga, toa hàng, cầu cảng 1925. Việc này còn nối sang cấm vận S13. |
| 96,3–100,6 · 100,6–103,2 (S15) | Booklet Coral Gables (tháp) · pull quote trên ảnh văn phòng xám | Hình vẫn không liên quan "buyers up north" (P2 v1 chưa sửa). Ảnh booklet còn vân moiré. Nền pull quote (`coral_gables_office_1925.jpg`, xám) có vệt sọc dọc rất nặng, trông như bản quét hỏng, và **không có nhãn nguồn** trên hình. Chữ pull quote gõ từng chữ **trùng y hệt phụ đề** ngay bên dưới, thành hai lần cùng một câu. Ảnh: `check-A-3-35-98-101s.jpg` (ô 98, 101,8 s) | P2 | Nền pull quote đổi sang màu trơn/giấy hoặc làm mờ mạnh. Ẩn phụ đề khi pull quote đang hiện cùng câu. S15 câu 1: hình người mua miền Bắc (quảng cáo báo phương Bắc, ga tàu đi Florida). |
| 0–7,4 (S01) | Billboard Altos del Mar | Lời "In the summer of 1925", nhãn nguồn trên hình ghi "1922" ngay câu đầu (P2 v1 chưa sửa). | P2 | Như v1: mở bằng ảnh 1925, để billboard cho S18. |
| 55,0 · 59,5 (S09–S10) | Bảng bản đồ | Khung zoom cắt chữ ở mép: "ToDay" thành "oDay" (55 s), đúng lúc đọc "Today, it says"; hộp đỏ dòng "1935 1,000,000 POPULATION" chạm hoặc vượt mép phải (59,5 s). Ảnh: `check-C-24-31-55-114s.jpg`, `check-D-85-95-59-72s.jpg` | P2 | Nới khung zoom 52,6–57,4 sang trái ≈60 px. Khung cuối rộng thêm ≈5% để hộp 1935 nằm trọn. |
| 66,0 (S11) | Dòng "Sources: map by A. C. Douglas…" trên biểu đồ | Phụ đề hai dòng che gần hết dòng nguồn. Ảnh: `check-B-66-79-91-119s.jpg` (ô 66 s) | P2 | Đưa dòng nguồn lên trên vùng phụ đề (bottom ≥ 260 px) hoặc sang góc trên như các nhãn nguồn khác. |
| Toàn tập | Phụ đề / `.srt` | Phụ đề in cứng. Đã soát các khung xem: khớp chữ với kịch bản, không chồng mốc (cue kéo dài +0,35 s nhưng không đè câu sau). Vẫn đọc số bằng chữ ("two hundred and twenty-five thousand") và vẫn chưa có `.srt` (P2 v1 chưa sửa). | P2 | Xuất `.srt` từ `timing.json`. Dùng số trong phụ đề. |
| 125,5–130,9 | Thẻ nguồn | Đứng 5 s, không tiếng, không nhạc nền suốt tập (P2 v1 chưa sửa). Chấp nhận cho bản thử. | P2 | Khi đăng: thêm nhạc/ambient nhỏ (−28 đến −30 LUFS dưới giọng). |
| 128 | Thẻ nguồn: CC BY | Đã có tác giả, link tác giả, tên và link giấy phép, ghi chú "cropped and zoomed". Còn thiếu **tên/link ảnh gốc cụ thể** trên Flickr. Dòng "on-screen" bổ sung "perishables" ở S13 không có trong lời và chưa có trong `fact-check.md`. | P2 | Thêm URL ảnh Flickr vào thẻ nguồn hoặc mô tả. Cho fact-checker xác nhận "perishables" hoặc bỏ chữ này. |

## Lỗi P1 của review v1: có tái phát không
| P1 v1 | Tình trạng ở v3 |
|---|---|
| P1-1 nháy tối 1 frame ở mọi chuyển cảnh | Đã hết kiểu nháy cũ (slide/whip/flash/cắt thẳng đều sạch). Nhưng **dip mới** sinh frame đen cắt cứng ở 4 chỗ, rõ nhất 111,77 (sáng → đen → sáng). Tái phát một phần, ghi P1. |
| P1-2 thẻ cấm vận đứng 10,4 s | **Đã sửa** (đoạn đứng dài nhất trong S13–S14 còn 1,6 s). Phát sinh lỗi mới: chữ đi trước lời (P1) và chữ cắt mép (P1). |
| P1-3 biểu đồ đứng 5,8 s · thẻ tàu lật đứng | Thẻ tàu lật: **đã sửa** (sơ đồ luồng, có chuyển động). Biểu đồ: **tái phát**, gần như đứng 6,4 s (P1). |
| P1-4 ảnh nước dâng không nguồn | **Đã sửa**: ảnh không còn trong video, thẻ nguồn đủ cho các ảnh đang dùng. |

## Ghi nguồn và CC BY
Nhãn nguồn từng ảnh có nền tối, đọc được. Đã có nhãn ở billboard, bưu thiếp, Burdines, Venetian, bản đồ, tháp, booklet, bản đồ thời tiết, ụ tàu, homesite, billboard chi tiết. **Thiếu nhãn** ở nền pull quote 100,6–103,2 s. Thẻ nguồn cuối phủ đủ các nhóm: LoC, NOAA, bưu thiếp/booklet PD qua Commons, CC BY 2.0 (thiếu link ảnh gốc), điều tra dân số, sách tham khảo. Có ghi "AI voice (Kokoro)… Test cut — not for publication". Ảnh Prinz Valdemar không dùng, khớp fact-check.

## Dữ kiện trên hình (đối chiếu `fact-check.md`)
Khớp: 29,571 / 225,000 / 1,000,000 (1935) trên bản đồ; 110,637 (1930); Fall 1925 / Jan. 1926 / Sept. 18, 1926; "Freight refused… almost everything but food and fuel"; "blocks the way into Miami's port for weeks". Chú thích "Less than half of the map's 'today'" đúng toán học (110.637/225.000 = 49%). Chưa kiểm: "perishables" (xem bảng lỗi).

## Ảnh minh họa
`/Users/anhtuan/Documents/Build Youtube Chanel/handoff/reviews/img/EN02-kokoro-v3/`
- `contact-000-064s.jpg`, `contact-066-130s.jpg`: contact sheet 2 s/khung, có mốc giây
- `transitions-1.jpg`, `transitions-2.jpg`: 9 frame cách 2 frame quanh mỗi chỗ chuyển cảnh (slide 7,3/18,0/44,1/96,3; flash 13,0/103,2; whip 33,3/61,6/106,6/116,2; dip 74,6/111,8/122,1/125,5; cắt 38,8/70,1/100,6)
- `check-A-3-35-98-101s.jpg`: billboard 1922, Burdines + lower third, booklet moiré, pull quote trùng phụ đề
- `check-B-66-79-91-119s.jpg`: phụ đề che dòng nguồn, Allowed hiện sớm, PORT BLOCKED hiện sớm, khoanh $745
- `check-C-24-31-55-114s.jpg`: gạch đầu dòng binder, chuỗi RESOLD, "oDay" cắt mép, homesite CC BY
- `check-D-85-95-59-72s.jpg`: chữ S13 cắt mép trái, S14 cuối, hộp 1935 chạm mép, tháp S12 (lặp chủ thể S02)
- `S13-left-edge-crop-82-86s.jpg`: dải mép trái 82–86 s
- `credits-128s.jpg`: thẻ nguồn
