**Không đạt.** P0: 0 · **P1: 5** · P2: 6. Các lỗi của T-EN32a đều đã đóng (1 P1 + 5 P2). Có một lỗi thụt lùi do chạy lại `ocr_rects.py`: mark `nj_title` bị dời sang dòng khác, sai ở 3 cảnh. Bản v4 có thêm 3 khoảng không có sự kiện hình > 5 s, nằm ở các cảnh nhóm 1 mới dựng. So với v3 (T-EN23: 0 P1, 2 P2): kém hơn ở 5 điểm này. Phần còn lại tốt hơn v3: hết khung đen, mở đầu đạt luật 2c. Tất cả đều sửa được bằng code, không phải đọc lại lời.

# T-EN32b: soát cả tập 2 v4 (cut-reviewer, 06/12/2026)

## Đã xem / đo bằng máy / chưa kiểm được
- **Lấy từ `soat.md` và báo cáo, không đo lại:**
  - Bản chính: 1920×1080, 30 fps, 623,74 s, −14,6 LUFS, đỉnh −1,4. Máy báo 0 khung đen, 0 đứng hình ≥ 6 s, 0 đoạn tắt tiếng ≥ 4 s.
  - Bản điện thoại: 24,3 MB (< 30 MB), −14,8 LUFS, −1,7 dBTP.
- **Tự đo thêm:**
  - So frame 64×36 ở 10 fps giữa v3 và v4, canh theo mốc từng câu trong `timing.json` (v3 lấy từ `timing-v3-backup.json`).
  - So frame 64×36 giữa bản `first60` và 60 s đầu của v4.
  - Đứng hình: dài nhất 1,4 s ở ngưỡng 0,15 (408,9 s). Không chỗ nào > 2 s.
  - Khoảng không có sự kiện trong từng cảnh dài.
  - Chỗ nối lời: đo năng lượng âm từ `narration.wav` và từ bản trộn.
  - `.srt`: 197 mốc, không mốc nào chồng nhau, cả 83 câu khớp đầu câu trong vòng ≤ 0,3 s. Có S81, không có S77.
  - Đối chiếu `cue()` trong mã với mốc chữ của S61, S71–S72 và S84.
  - Đối chiếu OCR NJ 4944 với câu trích ở S71b.
- **Đã xem bằng mắt:**
  - `sheet-v4-1/2/3`, `sheet-v4-fix`.
  - 8 tờ khung tự cắt 60–624 s, mỗi khung cách 1,5 s, rộng 195 px.
  - Tờ khung dày 0,5 s ở 556–568, 580–594 và 606–624 s.
  - Khung đơn rộng 480–640 px ở các giây: 24,5 · 120,5 · 262,5 · 288 · 300,5 · 360 · 372 · 485,5 · 527 · 531 · 615.
- **Chưa kiểm được:**
  - Chưa nghe bằng tai.
  - Chưa xem khung full-res của mọi cảnh: phần lớn chỉ xem ở 195 px.
  - Dữ kiện trên các thẻ chữ mới thuộc phần `fact-checker`. Ở đây chỉ kiểm câu trích S61 và S71 với nguồn.

## Theo tiêu chí
1. **Lỗi của T-EN32a: đóng đủ.**
   - S61 (7:38): dòng nguồn đã thành "FDA Milestones, on the 1906 Act / on U.S. v. Johnson (1911)".
   - S04 (0:18–0:20): highlight đúng câu "made my Snake Oil Liniment in full view of the audience".
   - S08 (0:35): dòng đỏ chỉ còn một hàng.
   - S10 (0:44,8–0:46,4): phụ đề đã ẩn.
   - S11 (0:53,4): góc 2 cận vào cao bồi, phóng 1,93×.
   - S84 (10:14): chú thích "Miller's 520%, 1899" đọc được ở 640 px, nền sáng hơn.
2. **Sau 60 s:**
   - Hình khớp lời ở S13–S18b, S38–S42, S48, S62–S63a, S72–S76.
   - Lỗi nằm ở `nj_title`, S49, S61 và S71b (xem bảng).
   - Chữ đọc được trên điện thoại. Dòng nguồn của `DualQuote` nhỏ nhưng vẫn đọc được ở 640 px.
3. **Đoạn kết: đạt.**
   - S76→S78: nghỉ 0,45 s, im lặng số. Hình cắt từ chai có "NO FIGURES FOUND" sang tấm in "What he left behind".
   - S80→S81→S82: mỗi chỗ nghỉ 0,45 s, không hụt và không đè lời. Chỗ S80→S81 có SFX chuyển cảnh ở −34 dB.
   - Hình S81 (phim Pan-Am) xuất hiện lúc 583,3 s, keyword hiện đúng chữ "mineral" và "feeling".
   - S84: thẻ Miller lúc 612,0 s, đúng chữ "Miller's". Ảnh Ponzi lúc 614,3 s, đúng chữ "Ponzi".
4. **Nhịp 2c:**
   - 5/6 cảnh `GIỮ`, có lý do. Không cảnh nào > 20 s.
   - Còn 3 khoảng không có sự kiện > 5 s, đều chưa ghi `GIỮ`: S49, S61, S71b.
   - Chuyển cảnh không phải `cut`: 15/141. Có 1 `flash`.
5. **Mốc chương:** 0:38, 1:52, 3:19, 5:30, 7:25, 8:06 và 9:18 khớp `t()` của S09, S18, S29, S46, S59, S64 và S76. `.srt` khớp (xem trên).
6. **So với v3:** phần không sửa thì đạt, gồm S12, S22, S26–27, S43–44, S53–54, S59–60, S65, S67–70, S79, S81 và S83. Ở những câu này frame chênh trung bình chỉ ≤ 6/255. Riêng `nj_title` bị thụt lùi.

## Bảng lỗi

| Mốc | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 0:21,9–0:25,4 · 8:03–8:06 · 8:45,8–8:47,7 | S06a popout, S63b gạch dưới, S71a khung | **Thụt lùi.** Chạy lại `ocr_rects.py` đã dời mark `nj_title` từ dòng "Misbranding of 'Clark Stanley's Snake Oil Liniment.'" sang dòng "trading as Clark Stanley Snake Oil Liniment Co." (score 0,86). Hậu quả: popout bị cụt chữ "…Liniment C", còn khung ở S71a cắt mất "Co.". Ảnh: `img/T-EN32b-ep02-v4/nj_title-*.jpg` | **P1** | Trả `nj_title` trong `public/en-ep02/marks.json` về `rects/box [350, 326, 1635, 56]`, score 1.0 (bản f1726a3). Khóa id này lại để lần chạy `ocr_rects.py` sau chỉ thêm id mới, không ghi đè id cũ |
| 8:47,7–8:58 | S71b `DualQuote`, nguồn câu trên | "…a remedy for all pain and lameness… cure for partial paralysis…" là lời của bản cáo trạng ("statements… falsely and fraudulently represented it as…", NJ 4944), không phải nguyên văn nhãn hay sách. Ghi nguồn là "label & booklet" là sai, cùng loại lỗi với S61 ở T-EN32a | **P1** | Đổi `source` thành `"Federal charge, as summarized in N.J. 4944 (1917)"` |
| 5:56,5–6:04,5 | S49 popout `gaf6_void` | Trong 7,8 s chỉ có một sự kiện (popout hiện lúc 356,7 s), lời vẫn đọc tiếp "restricting… proprietary medicines". Khung cắt mất chữ "Contract is" và "by". Ảnh: `s49-popout-360s.jpg` | **P1** | (a) Nới `gaf6_void` để lấy trọn "this Contract is void, if any law is enacted by your State". (b) Tách popout tại `cue("S49","restricting") - 0.12` (359,4 s). Thêm id mới `gaf6_restrict` = "restricting or prohibiting the manufacture or sale of proprietary medicines", cho dấu hiện lúc `cue("S49","manufacture")` |
| 8:47,7–8:53,6 | S71b | Cả câu trích hiện cùng lúc ở 527,7 s, sự kiện kế tiếp là chữ "all" ở 533,6 s: khoảng trống 5,9 s | **P1** | Đặt `S71B_Q = cue("S71","said") - 0.15` (≈529,7 s; S71a thành ≈8,1 s, cập nhật dòng `GIỮ` #5). Thêm clash `{w: "remedy", at: cue("S71","remedy") - S71B_Q}` |
| 7:38,0–7:43,5 | S61 `DualQuote` | Câu trên hiện ngay lúc 458,0 s, sự kiện kế tiếp là chữ "contents" chuyển đỏ ở 463,5 s: khoảng trống 5,4 s | **P1** | Đổi `top.at` thành `cue("S61","Supreme") - t("S61")` (≈2,7 s). Khoảng trống dài nhất khi đó còn ≈2,7 s |
| 1:58–2:03 | S18b `FramedFilm` | Thẻ `CHICAGO · 1893` nằm trên phim có chú thích "Buffalo, 1901 (illustrative)": một khung mà hai nơi, hai năm. Ảnh: `s18b-chicago-tag-120.5s.jpg` | P2 | Bỏ `DateTag` ở dòng 473, hoặc đổi thành `"WORLD'S FAIR CROWD"` |
| 4:43–4:51 | S41 `Print` pa99 | Chú thích "Full-page newspaper ad (illustrative)" bị phụ đề che. Nửa phải của khung là giấy trắng | P2 | `y={480}` và `h={680}`, hoặc ẩn phụ đề trong cảnh này. Cắt sát trang |
| 4:22–4:24 | S38 tấm in "Credits the bottle" | Tấm in nhãn chai không có `SourceTag` riêng, chỉ có "Adams p. 4" | P2 | Thêm `BOTTLE.tag` vào dòng nguồn: `` `${ADAMS}, p. 4 · ${BOTTLE.tag}` `` |
| 6:09–6:14 | S51 mẩu báo | Mẩu báo cho thấy đoạn "Gullible America…" (đã đọc ở S47), không phải câu "South Sea Bubble". Đã có từ v3 | P2 | Dời `crop` xuống đoạn có "scandalously historic" trên trang 3 |
| 2:22 · 5:20 · 9:41 | S21, S43, S80 | Tranh Puck "Indian Medicine Show" dùng 3 lần, khung cắt gần giống nhau. S80 là callback, chấp nhận được | P2 | Cho S43 khung cắt khác hẳn (ví dụ đám đông bên phải), hoặc dùng ảnh khác |
| 5:30 | Chương 5 | `publish.md` ghi "The Great American Fraud", còn thẻ chương trên hình ghi "The Man Who Opened the Bottle" | P2 | Thống nhất một tên. Sửa `publish.md` là đủ |

## Kết luận
Cần sửa 5 P1, tất cả đều là đổi code hoặc mark, không đổi lời. Sau đó render lại cả tập và vòng lại B7, kiểm hẹp ở các mốc 0:21–0:26, 5:55–6:05, 7:38–7:47, 8:03–8:06 và 8:41–8:59. Nên gộp P2 vào cùng lượt.
