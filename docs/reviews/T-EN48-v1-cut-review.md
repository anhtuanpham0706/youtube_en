# T-EN48 — B7 soát mp4 tập 4 v1 (8:21)

**Đạt có điều kiện: 0 P0, 2 P1, 4 P2.** Khung đã đạt B6c (T-EN47); bản này chỉ soát chuyển động, nhịp thật, tiếng, chỗ ghép, phụ đề.

## Đã xem / đo bằng máy / chưa kiểm được

- **Đo bằng máy:** 1920x1080, 30 fps, 501,4 s; bản điện thoại 1280x720, 72 MB. Tiếng −14,2 LUFS, đỉnh −1,4 dBTP (đạt). Frame 64x36 ở 10 fps: không khung đen, không chớp 1 khung, không có chỗ giật ở chỗ ghép. Đứng yên (chênh < 0,3) ≥ 2 s: 2 chỗ (bảng dưới).
- **Hook 0–68,7 s:** so frame với `en-ep04-hook-v2` (đã đạt B7a): chênh tối đa 1,0/255, tức trùng nhau. Giữ kết luận B7a, kể cả P2 cũ là tối/đứng 1,2 s ở thẻ chương 28,4–30,4 s (chưa sửa).
- **Phim tàu:** cảnh 15 (79,7–82,0 s): thấy tàu, độ sáng trung bình 81/255, có chuyển động. Cảnh 18 (100,6–104,5 s): tàu ở mép phải, sân ga đông người, sáng 102–111/255. **Cả hai đều có tàu, không tối.**
- **Câu đã cắt "The customer's name was left off":** không còn trong `.srt` và phụ đề cháy. Chỗ nối âm thanh ở 269,4 s ("letter." → "Your plan") có 0,52 s lặng sạch, không nghe tiếng tách. Ảnh chữ ký không lộ thêm (khung r1 đã xử lý).
- **Phụ đề `.srt`:** 168 mốc, không chồng nhau, không mốc nào < 0,8 s hay > 7 s; chữ khớp lời (chỉ khác ở số viết bằng chữ số: 1908, 1920, 12000); 70/70 câu có mốc bắt đầu lệch ≤ 0,3 s so với `timing.json`.
- **Chuyển cảnh:** 4/93 không phải `cut` (một dip, một flash, một slide, một whip). Đạt.
- **60 s cuối:** đã xem các khung 484, 489, 494, 499, 501 s. Câu trích "we will trust you" có tô, phụ đề ẩn đúng; thẻ cuối có nhãn nguồn; 3 s lặng ở cuối là thẻ kết. Đạt.
- **Chưa kiểm được:** nghe bằng tai (chỉ đo RMS); chữ hiện trước lời chỉ dựa vào B6c, chưa soát lại từng khung ở 30 fps.

## Lỗi

| Mốc | Cảnh / câu | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 304,9–307,3 s (cả cảnh 302,3–312,2 có chênh trung vị 0,19) | S44 "In nineteen thirty-one…" `BarCompare` | Biểu đồ 4 thanh rỗng đứng im 2,4 s; trong 4,8 s đầu chỉ có viền đỏ 1931 hiện lên | P1 | Bọc `BarCompare` trong `<Nudge at={cue("S44","thirteen") - s44} dur={s45 - s44}>` (đẩy 1→1,04 suốt cảnh). Cho thanh 1930 chạy sớm: `at: cue("S44","tell") - s44` (≈ 303,3 s); giữ 1931 ở "thirteen" |
| 440,1–442,25 s | S62 "Around nineteen forty, it stopped for good." `CoverShut` | Sau khi bìa tối lại (439,3 s), khung đứng im 2,1 s, trùng 1,5 s lặng tiếng trước S63. Ở 438,6–439,2 s cũng đứng im 0,6 s | P1 | Bọc nội dung trong `<Nudge at={cue("S62","forty") - s62} dur={s63 - s62}>…</Nudge>` bên trong `<Drain k={0.85}>` (dòng ~1446) để máy đi suốt cảnh |
| 304,2–311,7 s | S44 | Phụ đề cháy 2 dòng che dòng "Source: Sears annual report" ở đáy biểu đồ | P2 | Nâng biểu đồ lên khoảng 60 px, hoặc dời `sourceTag` lên cạnh tiêu đề "Modern Homes sales". Không ẩn phụ đề |
| 28,4–30,4 s | thẻ chương 1 | P2 cũ của B7a (nền tối, đứng 1,2–1,8 s) | P2 | Như T-EN46: dời `chap` +0,2 s, đẩy nhẹ tên chương |
| 464,7–466,4 s | S65 xà gỗ in số | Gần đứng im 1,7 s | P2 | Giữ nguyên, hoặc cho đèn pin quét chậm hơn tới hết cảnh |
| — | bản điện thoại | 72 MB, quá trần 30 MB (tập 3 là 98 MB) | P2 | Xuất lại `-phone` với CRF 30 hoặc `-b:v 1M`, 720p |

## Kết luận

Tiếng, phụ đề, chỗ nối câu đã cắt và hai cảnh phim tàu đều đạt. Có 2 chỗ đứng hình hơn 2 s (S44, S62), đều sửa bằng `Nudge` hoặc cho thanh biểu đồ chạy sớm hơn. Sửa xong chỉ cần render hai đoạn 302–312 s và 438–442,3 s rồi ghép; không cần soát khung lại.
