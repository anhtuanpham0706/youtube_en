**Không đạt.** P0: 1 · P1: 4 · P2: 11. Bản đầu của tập 2, chưa có bản trước để so.

# T-EN18: soát bản dựng tập 2 v1 (Snake oil)

- Người soát: cut-reviewer (Claude Code), 03/12/2026
- Bản soát: `out/en-ep02/en-ep02-v1.mp4` (+ phone, `.srt`), so với `shotlist.md`, `timing.json`

## Đã xem / đo bằng máy / chưa kiểm được

- **Đo bằng máy:**
  - Kỹ thuật: 1920×1080, 30 fps, 639,57 s. −14,5 LUFS, −1,4 dBTP, LRA 2,4: **đạt**.
  - Bản phone: 1280×720, 20,8 MB, −14,8 LUFS, −1,8 dBTP: **đạt**, nhưng âm thanh 32 kHz (P2).
  - Khung tối: 12 đoạn, mỗi đoạn ≤ 0,3 s, đều là `dip`/chuyển cảnh. Không có đoạn đen ngoài ý muốn.
  - Khung đứng yên > 1 s: 7 chỗ. Chỉ S83 vượt 2 s (2,4 s).
  - Chênh lệch frame 64×36 ở 10 fps: lọc ra 12 chỗ nghi trống hình; cả 12 đã xem bằng mắt.
  - Chuyển cảnh: 1 `flash` (S03); khoảng 20/75 lần đổi cảnh không phải `cut` (khoảng 27 %): **đạt**.
  - `.srt`: 203 cue, không chồng mốc, dài nhất 84 ký tự. Chữ khớp lời (chỉ khác "1920" so với "nineteen twenty", cố ý): **đạt**.
  - Thời điểm số hiện so với chữ mốc: 1881, ≈27, 10¢, $75,000,000, 1911, 1912, 7 drugs, water 3 : alcohol 1, $20, 50¢, NO NEWSPAPER, REAL FAT. Tất cả **đạt** (hiện đúng hoặc sau chữ mốc ≤ 0,3 s).
- **Đã xem bằng mắt:**
  - 6 tờ sheet 3 s, sheet 1 s số 1 (0–36 s);
  - khoảng 100 khung đơn ở mọi chỗ nghi ngờ;
  - 30 s đầu, 60 s cuối, 3 thẻ câu hỏi, mọi đồ họa tự dựng (xem ở mức sheet).
- **Chưa kiểm được:**
  - Từng dấu highlight ở phần 3–4 khớp đúng chữ hay không. Mới xem ở mức sheet 3 s; các chỗ thấy đều khớp, nhưng chưa xem từng dấu.
  - Âm thanh có bị cắt cụt ở chỗ cắt cảnh không (chưa nghe).
  - Giấy phép từng ảnh trong `sources.md` (mới soi phim).
  - Đúng/sai dữ kiện của các chữ trên màn hình: việc của fact-checker.

## Lỗi

| Mốc | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 2:49–2:56, 10:00–10:07 | S24 (c.25), S81 (c.72) | Phim Coney Island có **watermark "FRAMEPOOL"** rõ ở góc dưới phải (hãng bán phim stock). Bản archive.org `NewYorkCityConeyIslandAmusementPark1903` là bản chép từ Framepool, nên không rõ giấy phép và dễ bị Content ID quét. Ảnh: `img/T-EN18-ep02-v1/framepool-s24.jpg` | **P0** | Bỏ file này. Thay bằng bản Edison sạch từ LoC (loc.gov, phim Coney Island 1903–05, PD) hoặc một đoạn khác của `pan-american-expo-1901.mp4` có đám đông. Ghi lại dòng nguồn trong `sources.md`. Không che hay crop watermark. |
| 5:34–5:37 | S45 (c.44) | Hai mẩu báo **không phải quảng cáo Stanley**. Mẩu 1899 là bài báo về rắn, nửa trái là giấy trắng. Mẩu 1901 là quảng cáo "To PATENT Good Ideas" và tin về người Choctaw. Nguyên nhân: crop lấy tâm ở một chữ OCR "Stanley" (`pa99_stanley` box 75×25, score 0,8), chữ này trúng nhầm. Ảnh: `s45-clipping-1899.jpg`, `s45-clipping-1901.jpg` | P1 | Tìm trong ALTO khối `TextBlock` có "Snake Oil Liniment", crop cả khối quảng cáo (cách mép khối khoảng 20 px). Thêm `Highlight` "Snake Oil" ở "Newspaper". Nếu không tìm ra quảng cáo thì bỏ 2 tờ PA, thay bằng leaf 75 thu nhỏ trên `Desk`. |
| 5:11.0–5:15.2 | S43 (c.42) | 4,2 s màn desk tối trống: chỉ có phụ đề và nhãn nguồn. Thẻ đầu tiên đáp ở khoảng 5:16. Ảnh: `s43-empty-desk.jpg` | P1 | Thẻ Hood's đáp ở "alone" (S43, 312,14 s). `DateTag` hiện ở "eighteen" (313,86). Hai thẻ sau giữ mốc "bottles" và "formulas". |
| 1:35.1–1:38.9; 4:31.6–4:35.0; 3:15.9–3:19.3 | S15 (c.15), S39 (c.39), S28 (c.28) | Đầu thẻ trích dẫn/thẻ câu hỏi trống 3,4–3,8 s: nền gần đen, chỉ có dấu ngoặc đỏ nhỏ. Đây đúng là lỗi tập 1 mà T-EN17 phải sửa. Đã sửa ở S35/S51/S55, nhưng chưa sửa ở 3 thẻ này. Ảnh: `s15-empty-quote.jpg` | P1 | S15: giữ trang `p26` (highlight "Moki") tới chữ "The" (98,78), rồi mới cắt sang `PullQuote`. S39: giữ Adams tr. 4 (highlight "As to Testimonials") tới "doesn't". S28: dòng dẫn "a real snake" hiện ở "Standing" (197,14) thay vì ở "snake". |
| 10:20.5–10:22.9 | S83 (c.74) | `PullQuote` đứng yên 2,4 s (đo được: chênh lệch frame < 0,15) | P1 | Đẩy chậm cả thẻ, scale 1,00 lên 1,04 trong suốt cảnh. Áp chung cho `PullQuote` trong `src/en-fx`. |
| 0:16.3–0:18.4 | S03 (c.3) | Sau `flash` là 0,4 s đen rồi phim bị đốm. Khung phim là lan can và tượng mặt trăng, không có đám đông (shotlist ghi "phim đám đông") | P2 | Đổi điểm bắt đầu trong `pan-american-expo-1901.mp4` sang đoạn có đám đông. Bỏ các frame đen đầu đoạn. |
| 0:25–0:33 | S06 (c.6) | Highlight "trading as Clark Stanley Snake Oil Liniment Co.". Shotlist yêu cầu highlight tít "Misbranding of Clark Stanley's Snake Oil Liniment" | P2 | Đổi mark sang dòng tít 4944, đặt ở "government" |
| 9:16–9:18.8 | S74 (c.66) | `$20` màu nâu sẫm trên nền nâu sẫm, tương phản thấp. Chỉ đọc rõ khoảng 1,5 s trước khi `dip` | P2 | Đổi màu số sang kem/đỏ. Tăng độ sáng nền NJ (độ tối 0,75 → 0,6) |
| 9:20.6–9:25.3 | S75 (c.67) | Thẻ câu hỏi gần như đứng yên 4,7 s | P2 | Đẩy chậm như S83. Có thể thêm "Tell me in the comments." sau "got" |
| 5:27–5:33 | S44 (c.43) | Bản đồ "Illustration": khối đa giác trống, không tên, không giống hình Rhode Island | P2 | Ghi chữ "RHODE ISLAND" trong khối. Dùng đường viền RI giản lược |
| 4:16–4:20, 5:16–5:25 | S37 (c.37), S43 (c.42) | 3 thẻ màu dùng lại sau 60 s, không phải callback (lỗi từ shotlist) | P2 | S37 dùng Adams tr. 4 (cột lời chứng) với chữ "TESTIMONIALS", giữ thẻ màu cho S43 |
| 8:28–8:34 | S66 (c.61) | Callback Poison Squad gần như cùng khung với S58. Shotlist yêu cầu khung khác | P2 | Crop chặt vào bàn ăn (nửa trái), xám hóa |
| 0:36–0:46; S15, S35, S39, S55, S83 | thẻ Thesis/PullQuote | Phụ đề cháy trùng chữ với thẻ trích dẫn (luật §7 bảo tránh ở bản mới) | P2 | Ẩn dải phụ đề trong `PullQuote`/`ThesisCard`, như đã làm với `QuestionCard` |
| 10:20–10:23 | S83 | Dòng "— The oldest formula in the business." trông như tên người được trích dẫn | P2 | Bỏ gạch đầu dòng, cho thành dòng 2 in nghiêng, hiện ở "oldest" (620,68) |
| 10:27.5 | S84 (c.75) | Ảnh Ponzi kèm chú thích tên hiện khoảng 2,5 s trước chữ "Ponzi" (630,07) | P2 | Cho ảnh đáp ở "Ponzi" |
| 5:43–5:47 | S46 (c.46) | `DateTag` "OCTOBER 1905" đặt trên quảng cáo Collier's tháng 12/1905 | P2 | Giữ tag (lời nói October), nhưng nhãn nguồn phải ghi rõ "Collier's ad, Dec. 1905" |
| (kỹ thuật) | bản phone | AAC 32 kHz | P2 | Đặt `-ar 48000` khi xuất bản phone |

## Đạt (đã kiểm)

- Không có ảnh hiện đại hay ảnh AI. Mọi đồ họa tự dựng đã xem đều có nhãn "Illustration"; phim minh họa đều có nhãn "(illustrative)".
- Không có tên kênh, không có "next week". Đủ 3 thẻ câu hỏi (S28, S75, S85).
- Ảnh lùa bò S11 xoay đúng chiều.
- `Circle` S36 khoanh đúng dòng "under proof".
- Box callback tập 1 S82 đặt đúng "520 per cent".
- Các mốc timeline (1906/1911/1912, Abilene) và thanh Peruna hiện đúng lời.

## Sửa xong thì

Render v2 rồi gọi lại cut-reviewer. Chỉ cần soi các cảnh S03, S06, S15, S24, S28, S39, S43, S44, S45, S74, S75, S81, S83, S84. Phần còn lại kế thừa kết luận bản này.
