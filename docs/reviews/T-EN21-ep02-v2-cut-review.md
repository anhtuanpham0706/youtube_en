**Đạt có điều kiện.** P0: 0 · P1: 2 · P2: 4. So với v1 (P0 1 · P1 4 · P2 11): hết P0. Đã kiểm 17 dòng lỗi T-EN18: 15 dòng hết hẳn, 1 dòng sửa chưa đúng (S15), 1 dòng sinh lỗi mới (S84).

# T-EN21: soát bản dựng tập 2 v2 (Snake oil), vòng 2

- Người soát: cut-reviewer (Claude Code), 04/12/2026. Bản soát: `out/en-ep02/en-ep02-v2.mp4` (+ phone, `.srt`)

## Đã xem / đo bằng máy / chưa kiểm được

- **Đo bằng máy:**
  - Bản chính: 1920×1080, 30 fps, 639,57 s, −14,5 LUFS, −1,4 dBTP, LRA 2,4: **đạt**.
  - Bản phone: 1280×720, 22,2 MB, AAC 48 kHz, −14,5 LUFS, −1,0 dBTP: **đạt**, nhưng đỉnh nằm sát ngưỡng.
  - `.srt`: 203 cue, không chồng mốc, dài nhất 84 ký tự.
  - So frame 64×36 (10 fps) giữa v1 và v2: thay đổi chỉ nằm ở các cảnh đã sửa. Không có thay đổi lạ ngoài phạm vi; các chỗ chênh nhỏ ở 2:29, 2:37, 7:13 là do mã hóa lại.
  - Khung tối: 10 đoạn, mỗi đoạn ≤ 0,3 s, đều là `dip`.
  - Khung đứng yên > 1 s: 8 chỗ. Một chỗ > 2 s: S84 (xem bảng). S83 không còn bị đánh dấu đứng yên ở ngưỡng 2 s; trên sheet thấy cỡ chữ tăng khoảng 2 %, tức đẩy chậm có chạy.
  - Đối chiếu mã: `cue()` lấy chữ khớp **đầu tiên**. `cue("S15","The")` vì vậy rơi vào chữ "the" trong "the Hopi" (96,55 s), không phải "The only" (98,78 s). Đã quét các `cue()` dùng chữ phổ biến: chỉ S15 bị.
  - Không còn file hay dòng nguồn Coney/Framepool trong `src`, `sources.md`, `public/en-ep02`.
- **Đã xem bằng mắt:**
  - 5 tờ `sheet-v2-fix` (1 s/khung, đủ 18 cảnh) và 6 tờ `sheet-v2` (3 s/khung, cả tập).
  - 9 khung đơn: S03, S15 ×3, S24, S43, S45, S81, S84.
  - Góc khung của S03/S24/S81: không thấy watermark.
- **Chưa kiểm được:** chưa nghe âm thanh ở chỗ cắt. Giấy phép và dữ kiện thuộc phần của fact-checker. Phần không sửa kế thừa kết luận T-EN18.

## Lỗi

| Mốc | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 1:36.4–1:40 | S15 | Lỗi v1 chưa sửa đúng. Cắt sang `PullQuote` ở chữ "the Hopi" (96,4 s), giữa câu, thay vì ở "The only". Do vậy (a) highlight "Moki" (đặt ở "Hopi", 96,69) không bao giờ hiện; (b) câu trích "The only source is his own sales booklet." gõ xong khoảng 98,2 s, tức trước lời đọc khoảng 2 s, trong lúc giọng còn đọc "…taught him anything" mà phụ đề đã bị ẩn. Ảnh: `img/T-EN21-ep02-v2/s15-quote-early-97.6s.jpg` | **P1** | `EnEp02SnakeOil.tsx:197`: `const S15_Q = cue("S15", "The", 1) - 0.15;` (= 98,63 s). Đổi highlight Moki sang `at: t("S15") + 0.3` để hiện trước khi cắt. |
| 10:24.6–10:30.2 | S84 | Lỗi mới do sửa P2 "Ponzi đáp ở Ponzi". Màn tối chỉ có "NEXT TIME / Boston, 1920" ở góc trái trên, không có sự kiện hình nào trong 5,6 s. Đứng yên hoàn toàn từ 627,0 đến 630,2 s (3,2 s). Ảnh: `s84-static-628.5s.jpg` | **P1** | Thêm một sự kiện ở "Miller's" (627,82): dòng phụ "the man behind Miller's trick", hoặc thumb mẩu Franklin Syndicate "520 per cent" (callback S82). Giữ ảnh Ponzi và chú thích tên ở "Ponzi" (630,07). Thêm đẩy chậm 1,00→1,03 cho cả `EpEndCard`. |
| 0:16–0:18 / 2:49–2:57 | S03 / S24 | Hai cảnh dùng đoạn gần liền nhau của cùng một phim (`from=28.5` và `from=32`): cùng mặt tiền, cùng đám ô. Cách nhau 2,5 phút nên nhìn ra là lặp. S24 nói "that crowd" nên tạm coi là callback. S81 (`from=89`, hàng cột khác) không lặp. Cả 3 đều có nhãn "Edison film, Buffalo, 1901 (illustrative)": **đủ**. | P2 | S03 chọn đoạn khác cách `from=32` ít nhất 20 s, khác mặt tiền (file dài 471 s), hoặc nói rõ đây là callback trong shotlist. |
| 1:38, 4:36 | S15, S39 `PullQuote` | Dấu ngoặc kép đóng ” rơi xuống dòng riêng (S15: "booklet." rồi ” đứng một mình) | P2 | Gói chữ cuối và dấu ” trong `<span style={{whiteSpace:"nowrap"}}>` ở `src/en-fx/type.tsx`. |
| 5:33–5:37 | S45 | Chữ "NEWSPAPER ADVERTISING" đặt cạnh trang quảng cáo trong **booklet** (leaf 75). Chú thích "Stanley's Snake Oil Liniment ad, 1897" dễ khiến người xem hiểu đây là mẩu báo | P2 | Đổi chú thích thành "Stanley's own ad page (booklet), 1897" |
| (kỹ thuật) | bản phone | Đỉnh −1,0 dBTP, đúng bằng ngưỡng | P2 | Đặt limiter phone ở −1,5 dBTP |

## Kiểm từng dòng T-EN18

| Lỗi v1 | Kết quả v2 |
|---|---|
| P0 watermark FRAMEPOOL S24/S81 | **Hết.** Đã thay bằng Pan-Am 1901, có nhãn illustrative, không có watermark |
| P1 S45 mẩu báo sai | **Hết.** Dùng leaf 75 trên `Desk` + nhãn ở "Newspaper". Còn P2 chú thích, xem bảng trên |
| P1 S43 desk trống | **Hết.** Hood's đáp ở 312,4 s ("alone" 312,14). "LATE 1800s" khoảng 313,9 s; thẻ 2 ở "bottles", thẻ 3 ở "formulas" |
| P1 S15/S39/S28 đầu thẻ trống | S39 **hết** (cắt 274,8 s, "doesn't" 274,93). S28 **hết** ("a real snake" 197,2 s; "Standing" 197,14). S15 **chưa đúng** (P1 ở trên) |
| P1 S83 đứng yên | **Hết.** Có đẩy chậm. Chữ cách mép xa, không tràn; đã xem ở S35, S39, S51, S55, S83 |
| P2 S03 | **Hết** (có đám đông, không còn frame đen) |
| P2 S06 | **Hết** (highlight tít 4944) |
| P2 S74 | **Hết** ($20 màu kem, đọc rõ) |
| P2 S75 | **Hết** ("Tell me in the comments." ở "got") |
| P2 S44 | **Hết** (có chữ "RHODE ISLAND"; viền vẫn giản lược, chấp nhận) |
| P2 S37/S43 thẻ lặp | **Hết.** Lưu ý mới: trang Adams tr. 4 nằm gần 30 s liền (4:12–4:47, S37–S40). Có dấu đổi liên tục nên chấp nhận |
| P2 S66 | **Hết** (crop bàn ăn, xám, khác S58) |
| P2 phụ đề trên Thesis/PullQuote | **Hết** (S08, S15, S39, S83 đều không có phụ đề) |
| P2 S83 dòng 2 | **Hết** (in nghiêng, không có "—", hiện ở "oldest" 620,7) |
| P2 S84 Ponzi sớm | Ảnh đã đáp đúng "Ponzi" (630,2), nhưng sinh lỗi P1 ở trên |
| P2 S46 nhãn | **Hết** (theo báo cáo; sheet che góc nhãn, chưa đọc tận mắt) |
| P2 phone 32 kHz | **Hết** (48 kHz) |

## Sửa xong thì

Chỉ cần sửa 2 dòng P1 (S15 một dòng mã; S84 thêm một sự kiện). Render v3 và soát nhanh hai đoạn 1:34–1:42 và 10:22–10:32. Không cần soát lại cả tập. Các P2 làm nếu tiện.
