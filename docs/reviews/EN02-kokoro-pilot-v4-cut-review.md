# EN02 v4: soát bản dựng thử Kokoro "The Florida Land Boom Ran on Paper" (cut-reviewer, 30/11/2026)

**Kết luận: Đạt có điều kiện.** Bản này đạt để xem nội bộ, **chưa đăng được** cho tới khi sửa 2 lỗi P1. Tổng: 0 P0, 2 P1, 12 P2.

**So với v3:** v4 sửa được cả 4 P1 cũ. Đồ họa S13–S14 nay hiện đúng chữ (lệch ≤0,1 s). Chữ không còn bị cắt mép. Dip ở S17 và thẻ nguồn đã thành chữ V mượt. Biểu đồ và thẻ tựa không còn đứng ≥4 s. Ngoài ra v4 sửa 9 P2 cũ: tiếng hiệu ứng nhỏ hơn 4–9 dB, whip giữa câu S16, bộ ba mốc sai trong S05 và S09, dòng nguồn bị che, "oDay", lặp tháp News Tower, Burdines/lower third, link CC BY, "perishables".

Hai lỗi P1 mới đều do mã. (1) Dip vào S13 hiện một khung hỏng: thẻ dòng thời gian thu nhỏ còn 2/3, ảnh tháp lộ ra xung quanh, rồi cắt cứng. (2) Một mốc máy quay trên bản đồ S09 bắt nhầm chữ "twenty-five", nên máy nhảy cóc giữa câu lúc 48,33 s và mất hết chuyển động trong 10 s.

File: `video-studio/out/en02/en02-kokoro-v4.mp4`. 1920×1080, 30 fps, H.264 + AAC 48 kHz stereo, **131,0 s** (3.927 frame). Lời đọc 0,9–125,1 s, thẻ câu hỏi 122,4–125,6 s, thẻ nguồn 125,6–131,0 s.

## Đã xem / chưa xem
- **Đã xem:** contact sheet toàn tập (2 s/khung). Phân tích toàn bộ 3.927 frame (thu về 64×36, chuẩn hóa độ sáng để loại nhấp nháy FilmLook). Đo ba thứ: cú cắt và frame tối, chuyển động toàn khung trong 0,5 s, chuyển động cục bộ theo ô (để bắt chữ hoặc dấu hiện ra). Xem từng frame quanh mọi chuyển cảnh không phải cắt thẳng (slide 7,6 / 44,4; whip 33,6; flash 103,4; dip 74,95 / 112,1 / 125,9), quanh mọi cú cắt (so frame 0 với frame 1 của cảnh mới) và chỗ nhảy 48,33. Đã xem khung lớn tại 1,0; 12,3; 16,5; 37,6; 55,8; 61,5; 66,0; 74,85; 85,6; 95,6; 98,5; 102,3; 108,5; 114,0; 128,0 s, và mép phải thẻ dòng thời gian lúc 86,0 / 96,6 s.
- **Mốc chữ:** lấy từ trường `words` trong `timing.json`. Đã kiểm lại bằng silencedetect trên `narration.wav`: đầu các cụm từ lệch ≤0,1 s so với `words`, nên đủ tin để đo. Tiếng trong video trễ hơn narration 42,7 ms (không đáng kể).
- **Âm thanh:** đo loudnorm. Tách hiệu ứng bằng cách trừ `narration.wav` khỏi tiếng trong video (căn lệch 1.024 mẫu ở 24 kHz, hệ số 2,53, phần dư còn khoảng −22 dB). Đo cả 20 hiệu ứng v4, và đo lại 7 hiệu ứng v3 cùng phương pháp để so.
- **Mã:** đọc `EN02PilotV3.tsx`, `EN02Pilot.tsx`, `en-fx/episode.tsx`, `film.tsx`, `camera.tsx` để tìm nguyên nhân. Mọi kết luận đều đo trên video xuất ra.
- **Chưa kiểm được:** phát âm và âm sắc hiệu ứng (không nghe được). Không có `.srt` để soát. Chưa đối chiếu nhãn "Sales office" và "Flagler Street" với nguồn ảnh vì `fact-check.md` không có mục ảnh.

## Số đo
| Mục | v4 | v3 (cùng phép đo) / mục tiêu |
|---|---|---|
| Âm lượng tích hợp | **−14,1 LUFS** | ≈ −14: đạt |
| True peak | **−1,4 dBTP** | ≤ −1: đạt |
| LRA | 3,4 LU | v3 3,3 |
| Frame đen | 3 chỗ, đều là đáy dip hình chữ V (74,70 · 111,83 · 125,60), mỗi chỗ 1 frame | v3: 4 chỗ cắt cứng sang đen |
| Khung đứng/gần đứng ≥1 s (phần lời, ≤125,6 s) | 21 đoạn, 46,8 s | v3: 19 đoạn, 44,0 s |
| Khung đứng ≥4 s | **1 đoạn trong phần lời:** S13 75,67–80,30 (4,6 s). Thêm thẻ nguồn 125,6–130,9 (5,3 s) | v3: 3 đoạn trong phần lời (thẻ tựa 4,0; bản đồ 4,0; biểu đồ 4,5) + đuôi 8,2 s |
| Sự kiện hình (0–125,5 s) | **56 sự kiện**, khoảng cách TB **2,24 s**, trung vị 2,0 s, dài nhất **5,23 s** (38,8→44,0 Venetian, có đẩy máy). 7 quãng >4 s | v3: 48 sự kiện, TB 2,6 s, dài nhất 5,5 s, 13 quãng >4 s |
| Chuyển cảnh không phải cắt thẳng | **7/18 = 39 %** (slide 2, whip 1, dip 3, flash 1) | v3: 14/18 = 78 % |
| Hiệu ứng âm thanh | 20 tiếng (paper 4, pen 6, thud 5, tick 4, whoosh 1, pop 1) | v3: 25 |

Định nghĩa "đứng/gần đứng": trong 0,5 s, chuyển động toàn khung <0,6 (thang 0–255, sau chuẩn hóa độ sáng) **và** không ô nào thay đổi >3. Ngưỡng này bắt được đẩy máy chậm hơn khoảng 0,5 %/giây. Tổng giây đứng của v4 hơi cao hơn v3. Lý do: bản đồ S09 mất chuyển động máy (P1-2), và Push của S13–S14 giảm từ 1,1 xuống 1,05, mắt gần như không thấy. Tuy vậy, mọi đoạn đứng trong phần lời đều bị cắt ngắn bởi chữ hoặc dấu hiện đúng lời, nên chỉ còn 1 đoạn ≥4 s.

**Sự kiện hình v4 (giây):** 0 · 3,09 · 4,44 · 7,23 · 7,8 · 10,28 · 11,79 · 13,15 · 13,6 · 18,4 · 22,25 · 24,42 · 26,25 · 28,0 · 30,69 · 31,16 · 31,9 · 32,37 · 32,52 · 32,99 · 33,33 · 33,7 · 36,98 · 38,8 · 44,03 · 47,06 · 48,33 · 51,39 · 55,06 · 58,55 · 59,86 · 61,9 · 62,17 · 64,06 · 66,91 · 68,08 · 70,1 · 74,42 · 75,3 · 80,23 · 82,14 · 84,0 · 86,1 · 90,21 · 93,41 · 94,2 · 96,7 · 100,56 · 103,23 · 106,15 · 106,35 · 109,69 · 111,57 · 116,45 · 118,23 · 122,4.

**Quãng >4 s:** 38,8→44,0 (Venetian, có đẩy) · 75,3→80,2 (S13, **đứng**) · 111,6→116,5 (homesite, có máy) · 13,6→18,4 (thẻ tựa, đẩy 1.1, chậm nhưng thấy được) · 70,1→74,4 (tháp, có Ken Burns) · 118,2→122,4 (billboard, có máy) · 86,1→90,2 (S14, gần đứng 86,8–90,5).

## Khớp hình với lời (mốc `words`)
| Chỗ | Hình | Lời | Lệch |
|---|---|---|---|
| S01 gạch chân + tiếng bút | 4,44 (vẽ 4,4–4,8) | "Florida" 5,04 | **−0,6 s** (P2) |
| S02 bưu thiếp 2 và 3 | 10,28 · 11,79 | "live" 10,28 · "sell" 11,79 | 0 |
| S05 ba gạch đầu dòng | 22,25 · 24,42 · 26,25 | "small" 22,38 · "month" 24,55 · "payment" 26,38 | −0,13 (chủ ý) |
| S06 người giữ 2–4 / dấu RESOLD + thud | 30,69 / 31,16 · 31,9 / 32,37 · 32,52 / 32,99 | "sold" 30,69 · "sold" 31,90 · "again" 32,25 | 0; dấu trễ 0,47 s (chủ ý, khớp thud) |
| S07 lower third | 36,98 | "binder" 36,98 | 0 |
| S09 hộp 29,571 / 225,000 / 1935 | 51,39 · 55,06 · 59,86 | "thirty" 51,39 · "two" 55,06 · "One" 59,86 | 0 |
| S11 thanh 110,637 | 64,06 | "census" 64,06; số được đọc 66,61–67,88 | số hiện **sớm 2,6–2,9 s** (P2) |
| S11 chú thích "Less than half…" | 68,08 | "people" 68,28 | −0,2 |
| S13 ✗ Refused / ✓ Except / ✗ Including | 80,23 · 82,14 · 84,00 | "refused" 80,33 · "food" 82,24 · "building" 84,10 | −0,1; thứ tự đúng lời |
| S14 tàu lật / thuyền dồn / PORT BLOCKED + thud | 90,21 · 93,41 · 94,20 | "capsized" 90,21 · "weeks" 93,41 · "port" 94,20 | 0 |
| S15 pull quote (gõ 0,2 s/chữ) | 100,56–102,0 | "Who…me" 100,56–101,95 | 0 |
| S16 khoanh tâm bão + bút | 106,35 (vẽ 106,4–106,7) | "hurricane" 106,35 | 0 |
| S16→ụ tàu (cắt) | 109,69 | khoảng lặng 109,5–110,09 | đúng chỗ nghỉ |
| S18 khoanh $745 + bút | 118,23 (vẽ 118,3–118,6) | "price" 118,23 | 0 |

Tiếng hiệu ứng nay đi cùng hình. Đồng hồ cảnh tính từ `from`, và mốc tiếng cũng tính từ `from` (ví dụ hộp bản đồ và tiếng bút cùng 51,39, đo được tiếng bắt đầu 51,45, tức chỉ chênh 43 ms do độ trễ chung của tiếng).

## Bảng lỗi
| Mốc giờ | Shot | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| **74,73–74,97** (dip vào S13) | Tháp News Tower → thẻ "Railroad embargo" | **Dip vào S13 hiện khung hỏng rồi cắt cứng.** Nửa đầu dip mờ xuống đen đúng (74,47–74,70). Nửa sau thì khác: thẻ dòng thời gian hiện ra **thu nhỏ còn khoảng 2/3**, nằm lệch trong một ô tối 1280×720 ở góc trên trái, đường thời gian kéo ra ngoài ô. Xung quanh ô, **ảnh tháp của cảnh cũ hiện lại** và sáng dần (độ sáng 2 → 89). Lúc 74,97 cắt cứng sang thẻ đúng cỡ (độ sáng 89 → 28). Người xem sẽ thấy một khung nháy lỗi trong 0,27 s. Nguyên nhân khớp số đo: trong lúc chuyển cảnh, `<Freeze frame={0}>` trong `EpisodeTrack` khiến `useCurrentFrame()` của cảnh con trả về số âm (0 trừ độ dời của Sequence). `Push` không chặn trái, nên `scale = 1 + 0,05 × (−2233/334,5) ≈ 0,667`. Con số này đúng bằng tỷ lệ đo được trên hình. Dip S17 (ImageCamera, mốc đầu giữ nguyên khi t<0) không bị. Ảnh: `S13-dip-74.85s.jpg`, `dips.jpg` (hàng 1) | **P1** | Sửa ở `EpisodeTrack`: đừng dùng `Freeze` để giữ frame 0. Thay bằng `<Sequence from={-ov}>` bọc khung đầu, hoặc truyền frame 0 qua context. Cách tạm: thêm `extrapolateLeft: "clamp"` cho `Push`, `Timeline.draw` và mọi `interpolate` theo frame trong `EN02Pilot.tsx`. Sau khi sửa, kiểm lại cả 7 chuyển cảnh (xem P2 "khung trống" bên dưới, cùng nguyên nhân). |
| **48,33** · 48,33–58,55 (S09) | Bản đồ 1925 | **Máy quay nhảy cóc giữa câu, sau đó mất chuyển động 10 s.** Máy đang lia trên bản đồ thì lúc 48,33 nhảy thẳng tới khung bảng "How Miami Has Grown" đã zoom, rơi giữa câu "This 1925 map \| lists Miami's population". Sau đó máy đứng yên trên cùng một khung tới 58,55. Trong 10 s đó chỉ có hai hộp đỏ (51,39 · 55,06), nên đo ra ba đoạn gần đứng 3,1 + 3,4 + 3,2 s. Mất bốn mốc máy đã định: "population", "Under", "thousand", "Today". Nguyên nhân: mốc `w("S09", "twenty-five") + 0.5` bắt chữ "twenty-five" **đầu tiên** trong S09, tức "nineteen twenty-five" (47,80 s), chứ không phải "two hundred and twenty-five" (55,85 s). Vì vậy mốc này nằm ở 3,875 s, sai thứ tự. Vòng lặp trong `ImageCamera` gán thẳng rect của mốc này cho mọi t > 3,875, và nội suy từ đó tới mốc "nineteen" (S10) với hai rect giống nhau. Ảnh: `transitions.jpg` (hàng 4–5, 48,20–48,47), `map-55.8s.jpg` | **P1** | Đổi thành `w("S09", "twenty-five", 1)`. Thêm kiểm tra trong `ImageCamera`: báo lỗi khi `keys` không tăng dần. Sau khi sửa, đo lại đoạn 48–58 s. |
| 75,67–80,30 (S13) | Thẻ "Railroad embargo" | **Khung gần đứng 4,6 s**, đoạn đứng ≥4 s duy nhất trong phần lời. Tiêu đề và thân thẻ hiện lúc 75,3, sau đó không có gì cho tới "✗ Refused" lúc 80,23. Push đã giảm từ 1.1 xuống 1.05 (để sửa lỗi cắt mép), tức khoảng 0,45 %/giây, mắt gần như không thấy. S14 cũng gần đứng 86,8–90,5 (3,7 s). | P2 | Cho chấm "Fall 1925" và đường thời gian chạy lúc "the railroads" (77,51) hoặc "jammed" (79,66). Hoặc hiện thân thẻ (dòng "Freight refused…") lúc 77,5 thay vì cùng tiêu đề. S14: cho tàu chạy vào luồng từ "an old sailing ship" (88,97). |
| 7,23–7,8 (slide S02) · 33,33–33,7 (whip S07) | Desk + bưu thiếp | **Chuyển cảnh mang vào một mặt bàn trống.** Slide đẩy vào một khung desk trống, bưu thiếp Burdines chỉ rơi xuống sau đó (7,8). Whip S07 cũng quét vào desk trống, rồi bưu thiếp Flagler mới trượt vào từ phải (33,7–34,0). Thành hai chuyển động nối nhau, mà chuyển động đầu không có nội dung. Cùng nguyên nhân với P1 dip: frame giữ trong lúc chuyển cảnh là "thời điểm âm", nên vật thể chưa xuất hiện. Ảnh: `transitions.jpg` (hàng 1–2) | P2 | Sửa cùng P1 dip. Sau đó, cho bưu thiếp đầu (`at: 0`) đã nằm sẵn trên bàn ở frame 0, hoặc đổi S07 sang cắt thẳng. |
| 4,4–4,8 (S01) | Billboard, gạch chân + tiếng bút | Gạch chân và tiếng bút đến **sớm 0,6 s** so với "Florida" (5,04 s), rơi vào "pieces of". Cảnh S01 có `from: 0`, nhưng `w("S01", …)` trừ mốc đầu câu 0,6 s. Các mốc máy S01 cũng sớm 0,6 s. Gạch chân nằm dưới "50 FOOT LOTS HERE" chứ không dưới chữ nào liên quan tới "Florida". | P2 | Trong S01 dùng `wordAt(...) - 0` (mốc tuyệt đối), hoặc đặt `from: t("S01")` và để 0–0,6 s là đen hay mờ vào. |
| 64,06–66,9 (S11) | Biểu đồ | Thanh và số "110,637" hiện lúc "census" (64,06), sớm 2,6–2,9 s so với lúc đọc "about a hundred and ten thousand" (66,61–67,88). Đã đỡ hơn v3 (sớm 4 s), và có lý vì lời đang nói về cuộc điều tra. | P2 | Cho số đếm lên từ "about" (66,61), thanh mọc trước từ "census". |
| 47,9 · 32,4 · 11,56 | Phụ đề in cứng | Cue chia theo **số ký tự** chứ không theo `words`, và cue trước kéo thêm +0,35 s. Vì vậy câu sau hiện trễ: "This 1925 map…" hiện 47,94 khi lời đã bắt đầu 47,06 (**trễ 0,9 s**). "Then sold again." trễ 0,84 s (31,56 → 32,40). "They were planning to sell." trễ 0,5 s. Các cue khác lệch ≤0,2 s. Vẫn chưa có `.srt`, số lớn vẫn viết bằng chữ ("two hundred and twenty-five thousand"). | P2 | Trong `buildCues`, lấy t0 của chữ đầu mỗi cụm từ `words`. Chỉ kéo +0,35 s khi không đè cue sau. Xuất `.srt` từ cùng hàm. |
| 122,4–125,5 (S19) | Thẻ câu hỏi | Câu "Who is going to buy this from me?" hiện **hai lần**: chữ to trên thẻ và phụ đề ngay dưới. S15 đã ẩn phụ đề khi có pull quote, còn S19 thì chưa. | P2 | Thêm `[at("S19"), TOTAL + 0.8]` vào `hideCaptions`. |
| 96,7–100,56 (S15) | Booklet Coral Gables | Hình vẫn không liên quan "buyers up north" (từ v1). Ảnh còn vân moiré sọc dọc. Ảnh: `check-B.jpg` (ô 98,5 s) | P2 | Thay bằng quảng cáo báo phương Bắc hoặc ga tàu đi Florida. |
| 0–7,2 (S01) | Billboard Altos del Mar | Lời "In the summer of 1925", nhãn nguồn ghi "1922" (từ v1). Ảnh: `check-A.jpg` (ô 1,0 s) | P2 | Mở bằng ảnh 1925. Giữ billboard cho đoạn gọi lại ở S18. |
| 70,1–74,9 (S12) | Bưu thiếp News Tower + Alcazar | Đã hết lặp chủ thể với S02. Nhưng vẫn là hình minh họa chung cho "needs everything else to keep moving" (từ v1). | P2 | Ảnh ga, toa hàng hoặc cầu cảng 1925 để nối sang S13. |
| 11,8–13,1 (S02) · 33,6–38,8 (S07) | Nhãn "Sales office" · nhãn nguồn "Flagler Street, Miami" | Bưu thiếp nội thất (`coral_gables_office_1925.jpg`) được ghi "Sales office" trên hình. Mục này chưa có trong `fact-check.md`. Bưu thiếp S07 in "FLAGLER AVE., MIAMI, FLA.", còn nhãn nguồn ghi "Flagler Street". | P2 | Đưa fact-checker xác nhận tiêu đề gốc của hai bưu thiếp. Ghi nhãn theo chữ in trên bưu thiếp, hoặc bỏ "Sales office". |
| 75–96 (S13–S14) | Thẻ dòng thời gian | Chữ "Sept. 18, 1926" ở mép phải kết thúc tại x ≈ 1885 px, nằm ngoài vùng an toàn chữ (≥96 px tính từ mép) do Push 1.05 với tâm 15 %. Không bị cắt. Ảnh: `timeline-right-edge-86-96s.jpg` | P2 | Dời mốc thứ ba vào x ≤ 1650, hoặc giảm `x1` của `Timeline` xuống 1640. |
| 125,6–130,9 | Thẻ nguồn | Đứng 5,3 s, không nhạc nền suốt tập (từ v1). Chấp nhận cho bản thử. | P2 | Khi đăng: nhạc hoặc ambient nhỏ (−28 đến −30 LUFS dưới giọng). |

## Đối chiếu từng lỗi của review v3
| Lỗi v3 | Mức v3 | Tình trạng v4 |
|---|---|---|
| S13–S14 đồ họa nói trước lời | P1 | **Hết.** Cả 6 mốc lệch ≤0,1 s. Thứ tự Refused → Except → Including đúng thứ tự lời. Tàu lật, thuyền dồn, PORT BLOCKED và thud đúng chữ. |
| Khung đứng ≥4 s: thẻ tựa · bản đồ · biểu đồ | P1 | **Hết** cả ba (không còn đoạn ≥4 s). Thẻ tựa có Push 1.1. Biểu đồ có thanh mọc lúc 64,06, zoom 1.1 lúc 66,91, chú thích lúc 68,08. Bản đồ hết đoạn ≥4 s nhờ hộp đúng lời, nhưng **sinh lỗi mới** (P1-2: nhảy cóc 48,33, đứng khung 10 s). Có thêm một đoạn ≥4 s mới ở S13 (P2). |
| Chữ S13 cắt mép trái | P1 | **Hết.** Cột chữ dời vào x ≈ 140, Push 1.05 với tâm 15 % 45 %. Ở frame cuối S13 (85,6) và S14 (95,6) chữ còn nguyên. Ảnh: `check-A.jpg` (ô 85,6), `check-B.jpg` (ô 95,6) |
| Dip cắt cứng sang đen | P1 | **Hết** ở S17 (111,57–112,1) và thẻ nguồn (125,4–125,9): mờ xuống đen rồi lên, hình chữ V, đáy 1 frame. Dip thẻ câu hỏi đã đổi thành cắt thẳng. **Sinh lỗi mới** ở dip S13 (P1-1). |
| Biểu đồ: số chạy trước lời 4 s | P2 | **Đỡ**, còn sớm 2,6–2,9 s (P2). Chú thích đã đúng chỗ. |
| S05 gạch đầu dòng cách đều, hộp 225,000 sớm 2,1 s | P2 | **Hết.** Theo "small / month / payment" và "two". |
| Whip giữa câu S16, whoosh to hơn giọng | P2 | **Hết.** Cắt thẳng lúc 109,69, trong khoảng lặng trước "The storm finished it". |
| Thud và bút ngang giọng | P2 | **Hết.** Cùng phép đo: thud −16,5 → **−25,3 dB** đỉnh 50 ms, bút −18,3/−18,8 → **−22,5**. Mọi hiệu ứng thấp hơn đỉnh giọng quanh đó **10–17 dB**. Riêng tiếng bút S01 rơi sai chữ (P2 mới). |
| Tiếng bút trễ hình 0,4 s | P2 | **Hết.** Hình và tiếng cùng đồng hồ. |
| Pop to | P2 | **Hết.** Pop −13,1/−14,2 → **−20,2 dB**. Chỉ còn một flash ở cơn bão (S03 đã đổi sang cắt thẳng). |
| Mật độ chuyển cảnh kiểu "template" | P2 | **Hết.** 7/18 (39 %), 20 tiếng thay vì 25, mỗi loại mang một ý: slide cho tài liệu mới, dip nhảy thời gian, flash cho bão. |
| S07 Burdines + "binder boys"/năm vênh | P2 | **Hết.** Bưu thiếp đường Flagler có xe và người. Lower third không ghi năm. Còn vênh tên "Ave./Street" (P2 mới, nhỏ). |
| Lặp tháp News Tower S02/S12 | P2 | **Hết lặp.** S12 vẫn là hình minh họa chung (P2 còn). |
| S15 booklet + nền pull quote sọc, không nguồn, trùng phụ đề | P2 | Nền pull quote: **hết** (đổi sang desk, ẩn phụ đề). Booklet: **còn** (không liên quan, moiré). |
| S01 billboard 1922 cho "1925" | P2 | **Còn.** |
| "oDay" cắt mép, hộp 1935 chạm mép | P2 | **Hết.** Ảnh: `map-55.8s.jpg`, `map-61.5s.jpg` |
| Dòng nguồn biểu đồ bị phụ đề che | P2 | **Hết.** Dòng nguồn nằm trên vùng phụ đề (`check-A.jpg`, ô 66,0). |
| Phụ đề / `.srt` | P2 | **Còn.** Chưa có `.srt`, số viết bằng chữ. Thêm lỗi cue trễ tới 0,9 s (P2). |
| Thẻ nguồn đứng, không nhạc | P2 | **Còn**, chấp nhận cho bản thử. |
| CC BY thiếu link ảnh gốc; "perishables" | P2 | **Hết.** Thẻ nguồn có `flickr.com/photos/rich701/10280380246`, "perishables" đã bỏ khỏi hình. |

## Chuyển cảnh dip và mức hiệu ứng (mục 3)
- **Dip:** độ sáng trung bình quanh từng dip:
  - S13: 175 → 2 (74,70) → **89 → 28 cắt cứng (74,97)**, lỗi P1-1.
  - S17: 155 → 1 (111,83) → 145, mượt.
  - Thẻ nguồn: 20 → 0 (125,60) → 22, mượt.
  - Hết kiểu "1 frame cắt cứng sang đen" của v3.
- **Hiệu ứng:** 20 tiếng đo được đều ở đúng mốc trong mã. Đỉnh 50 ms từ −20,2 dB (pop) đến −27,8 dB (paper), giọng đỉnh khoảng −10 đến −14 dB. Không tiếng nào chồng lên lời to hơn giọng. Không còn tiếng trong dip hay ở cắt thẳng.

## Lỗi mới khác (mục 4)
- **Chữ cắt mép:** không có. Chỉ có "Sept. 18, 1926" sát mép phải (P2).
- **Lặp tư liệu:** không có. Billboard dùng hai lần (S01 toàn cảnh, S18 chi tiết xám) là gọi lại có chủ ý. Ảnh `coral_gables_office` chỉ còn ở S02.
- **Phụ đề che chữ:** không thấy ở các khung đã xem: lower third S07, dòng nguồn S11, gạch đầu dòng S05, S13, S14, bản đồ. Phụ đề trùng chữ ở S19 (P2).
- **Ghi nguồn:** mọi ảnh có nhãn nguồn trên hình (billboard, bưu thiếp S02, Flagler, Venetian, bản đồ, tháp, booklet, bản đồ thời tiết, ụ tàu, homesite CC BY, billboard chi tiết). Thẻ nguồn cuối đủ nhóm, có link ảnh Flickr và link giấy phép, có dòng "AI voice (Kokoro)… Test cut — not for publication". Hai nhãn chờ fact-checker (P2).
- **Dữ kiện trên hình:** 29,571 / 225,000 / 1,000,000 (1935) / 110,637 (1930) / Fall 1925 / Jan. 1926 / Sept. 18, 1926 / "almost everything but food and fuel" / "including building materials" khớp `fact-check.md`.

## Ảnh minh họa
`/Users/anhtuan/Documents/Build Youtube Chanel/handoff/reviews/img/EN02-kokoro-v4/`
- `contact-000-064s.jpg`, `contact-066-130s.jpg`: contact sheet 2 s/khung
- `dips.jpg`: 11 frame cách 2 frame quanh 3 dip (hàng 1: S13 lỗi; hàng 2: S17; hàng 3: thẻ nguồn)
- `S13-dip-74.85s.jpg`: khung hỏng giữa dip S13 (thẻ thu 2/3, tháp lộ ra)
- `transitions.jpg`: slide S02, whip S07, slide S09, flash S16; nhảy cóc bản đồ 48,20–48,47; cắt 116,45; cắt 122,4
- `sync-strip.jpg`: gạch chân S01 (4,2–5,2), hộp 1935 (59,7–61), khoanh bão (106,1–107,2), khoanh $745 (118–119)
- `map-55.8s.jpg`, `map-61.5s.jpg`: bảng bản đồ (hết "oDay", hộp 1935 nằm trọn)
- `check-A.jpg`: 1,0 · 12,3 · 16,5 · 37,6 · 66,0 · 85,6 s
- `check-B.jpg`: 95,6 · 98,5 · 102,3 · 108,5 · 114,0 · 128,0 s
- `timeline-right-edge-86-96s.jpg`: mép phải thẻ dòng thời gian
