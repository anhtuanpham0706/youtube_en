# T-EN08 ep01 v5: soát bản dựng (cut-reviewer, 02/12/2026)

**Kết luận: Không đạt.** Tổng **1 P0, 5 P1, 10 P2** (v4: 0/0/11). P0 là ảnh hiện đại gắn nhãn "c. 1900". Sửa P0 và P1 xong thì bàn giao được, không cần đọc lại giọng.

File `out/en-ep01/en-ep01-v5.mp4`: 1920×1080, 30 fps, 22.731 frame, 757,78 s. Bản điện thoại: 1280×720, 24,4 MB, 757,79 s.

## Đã xem / đo bằng máy / chưa kiểm được
- **Đo bằng máy:**
  - ffprobe cả hai bản; loudnorm cả hai bản.
  - Quét toàn bản v5 ở 64×36 xám: đoạn tối, khung đứng, khoảng ít thay đổi.
  - Dựng lại mốc sự kiện của mọi cảnh thẻ (card) từ `cue()` + `timing.json`.
  - Tự tính lại tỷ lệ trang chữ từ mã: 504,7 s = 66,6 %, khớp số của Anti.
  - Đếm chuyển cảnh từ mã: 94 lần đổi cảnh, 21 lần không phải `cut` (22 %): 14 dip, 2 flash (1,98 và 712,16), 3 slide, 2 whip.
  - `.srt` so với `timing.json`; đầu/cuối 109 file wav theo từng câu.
- **Đã xem:**
  - Cả 7 contact sheet `sheet-v5-*`.
  - Khung đơn tại 0,3 · 17,5 · 113,5 · 119,5 · 282,0 · 295,5 · 300,9 · 596,5 · 662 · 686,9 · 728 · 731,5 s.
- **Không so frame với v4:** giọng mới làm mọi mốc thời gian lệch. Không kế thừa kết luận cũ về nhịp và khớp lời; các mục đó đã soát lại từ đầu.
- **Chưa kiểm được:** chưa nghe nên chưa kiểm được phát âm tên riêng (Ammon, Schlessinger, Ponzi, Manitoba) và chỗ vấp. Chỉ kiểm được bằng số: không câu nào bị cắt cuối (đuôi wav −84 dB), không có khoảng lặng lạ trong câu, độ dài các tên bình thường (Manitoba 1,0 s; Schlessinger 0,5–0,7 s). Anh Tuấn cần nghe 4 chỗ: 158 · 176–184 · 385–412 · 1:58.

## Số đo
| Mục | v5 | Kết quả |
|---|---|---|
| Âm lượng / true peak / LRA, bản chính | −14,5 LUFS / −1,4 dBTP / 2,6 LU | Đạt |
| Bản điện thoại | −14,6 LUFS / −1,1 dBTP / 24,4 MB | Đạt (đỉnh sát −1) |
| Đoạn tối | Chỉ ở các dip (0,1–0,2 s) | Đạt |
| Khung đứng > 1 s | 114,6–116,9 (2,3 s) và 117,6–119,3 (1,7 s), đều ở thẻ Q1 | **P1** |
| Chuyển cảnh không phải `cut` | 22 %, hai flash cách nhau 710 s | Đạt |
| Stamp | 2 (SWINDLE 324,0; INDICTED 460,1) | Đạt |
| Tên kênh / "next week" | Không có. Màn kết là "NEXT TIME / The Real Snake Oil Salesman" | Đạt |
| Trang chữ `doc()` | 504,7 / 757,7 s = **66,6 %**. Cần bớt khoảng 126 s | **P1** |
| `.srt` | 190 cue, không chồng mốc, khớp 2138/2138 từ, mốc vào lệch 0 s. 22 cue dài hơn 84 ký tự | P2 |

## Bảng lỗi
| Mốc giờ | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 280,13–283,73 | S43 F1 | `p4-broad-street-manhattan.jpg` là **ảnh màu hiện đại**: cờ "25 Broad", số điện thoại 212, biển "Perimeter". Màn hình lại ghi "c. 1900", `sources.md` ghi "Public domain". Vừa sai dữ kiện vừa không rõ giấy phép (`img/T-EN08-v5/p0-broadstreet-282.0.png`) | **P0** | Bỏ ảnh này, thay bằng `extra/p2-ny-herald-crowd-1890.jpg` ở khung khác (crop phần mặt tiền, `grayscale`) hoặc giữ `p126` từ đầu S43. Lower third đổi thành "Wall Street" / "lawyer's office district". Sửa dòng trong `sources.md` thành "ảnh hiện đại, không dùng" |
| 112,61–123,43 · 660,73–669,57 · 742,13–748,56 | S19, S97, S108 (QuestionCard) | Câu hỏi hiện ở 0,35 s vì code dùng `Math.min(at,0.35)`, sớm hơn lời: S19 sớm 5,9 s (chữ "how" ở 118,88), S97 sớm 3,8 s ("clerk" 664,92), S108 sớm 2,5 s ("Where" 744,99). Thẻ Q1 đứng gần yên 10,8 s, khoảng trống 112,96→119,03 = 6,1 s | **P1** | Trong `QuestionCard`, cho câu hỏi hiện ở `at`. Trước mốc đó: **S19** hiện 3 dòng nhỏ "a receipt" · "a real dollar" · "every Monday" ở cue S19 "receipt" 115,82 · "dollar" 116,98 · "Monday" 117,75. **S97** giữ trang `p151` (gạch `v_greater`) tới cue S97 "asking" 663,49 rồi mới dip sang thẻ. **S108** hiện "The names change." ở 742,36 và "The script doesn't." ở cue "script" 743,59 |
| 294,78–300,48 | S45 PullQuote | 5,7 s chỉ có trang mờ và một dấu ngoặc đỏ. Câu trích bắt đầu ở 300,48 (`img/.../p1-s45-empty-295.5.png`) | **P1** | Giữ `p126` (doc) từ 294,78 tới cue S45 "into" − 0,3, highlight `l_send` hoặc dòng "police inspector" ở cue "Ammon" 297,17. Từ 300,2 mới cắt sang PullQuote. Hoặc cho PullQuote chạy cả câu "Ammon could talk a police inspector or a city magistrate into a state of vacuous credulity." từ cue "Ammon" |
| 726,77–732,57 | S106 Don't Be Ponzied | 5,8 s chỉ có một lần lia máy, không có dấu nào | **P1** | `Underline` dưới "DON'T BE PONZIED" ở cue "Ponzi's" 728,2. Máy dừng ở thân bài ở cue "script" 729,83. `DateTag` "1920" ở cue "Brooklyn" 731,2 |
| Toàn tập | Luật trang chữ | 66,6 % là trang chữ. Các phần TWO, THREE, FOUR có dưới 2 hình không phải trang chữ (FOUR còn 0 khi bỏ ảnh Broad St) | **P1** | Xem mục "Chèn hình" bên dưới |
| 35,68–42,22 | S07 Thesis | Gạch đỏ hiện ở chữ "who" đầu tiên (37,62), đáng ra ở "So who was it?" (40,14). Câu hỏi hiện ở 35,93, trước lời 1,7 s | P2 | `tWho = cue("S07","who",1)`; câu hiện ở `cue("S07","ended")` |
| 686,57–687,60 | S100 SplitCompare | Chỉ hiện 1,0 s, không kịp đọc. Ảnh Ponzi 600 px bị phóng lên nửa màn hình nên mờ | P2 | Kéo split sang S101, hoặc bỏ split và giữ KeywordStack |
| 716,78–726,77 | S105 callback p134 | Cùng mark, cùng cách xử lý (circle `b_postname`, highlight `b_post`) như S48–S50 | P2 | Grayscale + crop chặt dòng "miserable swindle", chỉ một `Circle` |
| 78,6 · 189,4 · 732,6 · 686,6 | p130 biên lai | Biên lai hiện 4 lần. S13 và S30 cùng zoom `RECEIPT` | P2 | Ở S30 chỉ gạch `m_stamp`, không zoom lại cả biên lai |
| 324–340 | S48–S50 | Stamp SWINDLE đứng cố định 16 s, che chữ khi máy lia | P2 | Mờ dần stamp sau 3 s |
| 93,0–112,6 | MoneyMachine | Hơn 2/3 khung là giấy trống, biểu tượng nhỏ. Khoảng trống 4,3–4,4 s | P2 | Tăng cỡ phần tử ×1,5, đặt giữa khung |
| Màn kết | Ghi công | Ghi "All images public domain or CC0" nhưng không nhắc Wikimedia Commons (Herald, Ponzi 1920, quảng cáo, Courts) | P2 | Thêm "Wikimedia Commons" vào dòng nguồn |
| Phụ đề | `.srt` | 22 cue dài hơn 84 ký tự (ví dụ 66,2: 102 ký tự; 624,2: 103 ký tự). Số vẫn viết bằng chữ | P2 | Tách cue dài ở dấu phẩy. Viết số bằng chữ số |
| 137,2 · 189,4 · 590,5 | S22, S30, S87 | Wav bắt đầu ngay trong âm "Th" (−30 dB ở mẫu đầu tiên), có thể bị xén đầu | P2 | Nghe thử; nếu xén thì thêm 30 ms đệm đầu câu |
| Bản điện thoại | Âm thanh | Đỉnh −1,1 dBTP | P2 | Đặt đích −1,5 dBTP trước khi mã hóa AAC |

## Chèn hình (để trang chữ ≤ 50 %, cần thay khoảng 126 s)
| # | Đoạn trang chữ liền | Dài | Chèn gì (đã có sẵn hoặc tự dựng, không dùng AI) |
|---|---|---|---|
| 1 | 365,3–452,9 · S54–S66 (p135→p139) | 87,5 s | **S55** (369,3, ~10 s): thẻ điện tín "Illustration" (TextCard kiểu telegram), chữ "INSIDE INFORMATION · BIG PROFITS · REMIT AT ONCE" hiện theo lời. **S58** (392,9, 9 s): `BigNumber` "$175,000" + "→ Europe · never traced". **S61** (412,3) và **S69**: bản đồ tự dựng "Illustration", `Route` Brooklyn → Montreal, `Pin` ở "Canada" 418,4. **S64** (430,7): `BigNumber` "$250,000" "into the lawyer's name". **S65** "crowd" 444,32: `FilmClip` 1901, đoạn đám đông chưa dùng (ví dụ from=45), nhãn "(illustrative)" |
| 2 | 528,7–594,1 · S78–S87 | 65,4 s | **S79–S80**: `MoneyFlow` thu nhỏ "Ammon → Mrs. Miller: $5/week → $40/month". **S81**: sơ đồ "Illustration" Miller —✕— tài khoản Ammon ("missing link"). **S82**: callback `SING`, crop khác, grayscale. **S84** "I am a thief…": `PullQuote` nền p146 mờ, thay cảnh p146 thứ hai |
| 3 | 303,2–363,3 · S46–S53 | 60,2 s | **S50** (329,2): bản đồ tự dựng NY → Boston kèm chữ "satchel · $50,000". **S51** "crowd" (340,2): `p0-bank-run-poster.jpg`, crop vùng đám đông trên bậc thềm (khác khung S06), grayscale, là callback có chủ ý. **S52** (350,5): `BigNumber` "$28,000", rồi "$5,000 fee" màu đỏ |
| 4 | 461,4–493,4 · S68–S71 | 32,0 s | **S69** (467,9, 9 s): dùng lại bản đồ Brooklyn → Montreal của S61, thêm `DateTag` "NOV. 24, 1899" |
| 5 | 202,6–234,3 · S31–S35 (p131) | 31,6 s | **S32** (207,5): sơ đồ "Illustration" mặt bằng nhà, chữ "parlor / pantry / bathroom" hiện theo lời. **S33–S34**: callback `HERALD` (crop phần đám đông, khác khung C5). Bỏ highlight `o_fridays` lặp lại |
| 6 | 635,0–660,7 · S94–S96 | 25,8 s | **S94**: callback `SING`, crop khác. **S95**: `BigNumber` "$60,000" "of more than $1,000,000" |
| 7 | 599,2–624,2 · S89–S92 | 25,0 s | **S90–S91**: `p7-ny-court-of-appeals-room.jpg` với nhãn "(illustrative)" và `CourtQuote` "I know of no rule of law…" |
| 8 | 162,1–184,2 · S26–S28 | 22,0 s | **S28** (176,2, 8 s): bản đồ Bắc Mỹ tự dựng "Illustration", `Pin` ở "Louisiana" và "Manitoba" |

Cộng lại khoảng 135 s, đưa tỷ lệ về khoảng 48 %. Phần TWO thêm bản đồ ở S28, THREE thêm S32 và S33, FOUR thêm S50, S51, S52: mỗi phần đủ 2 hình không phải trang chữ.

## 90 giây đầu
- Mở đầu tốt: phim 1901 → mặt Ponzi (flash) → "10% EVERY WEEK" → trang sách khoanh "stoop" → đám đông → 520 % → poster đám đông → thẻ câu hỏi. Đổi cảnh trung bình khoảng 3 s, khoảng trống dài nhất 4,6 s (35,9→40,1).
- Điểm yếu:
  - S04 "cash up to their knees" chỉ có highlight trên trang chữ.
  - Ảnh Herald 16,55–18,79 tối, đám đông chỉ là những vệt.
  - Ngay sau 90 s là thẻ Q1 đứng gần yên 10,8 s (P1 ở trên), đúng đoạn người xem dễ bỏ đi.

## Ảnh minh họa
`docs/reviews/img/T-EN08-v5/`: `p0-broadstreet-282.0.png` · `p1-s19-early-113.5.png` · `p1-s45-empty-295.5.png` (480 px)
