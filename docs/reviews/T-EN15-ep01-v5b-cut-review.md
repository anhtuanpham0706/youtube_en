# T-EN15 ep01 v5b: soát bản dựng vòng 2 (cut-reviewer, 03/12/2026)

**Kết luận: Không đạt.** Tổng **0 P0, 7 P1, 10 P2** (v5: 1/5/10). P0 và cả 5 P1 của vòng 1 đã sửa. Tuy vậy, các đồ họa mới chèn để hạ tỷ lệ trang chữ lại sinh ra 5 chỗ trống hoặc đứng 4,5–8 s. Thêm một lỗi cũ trong `Circle`, vòng 1 bỏ sót. Mọi chỗ sửa đều chỉ là code và mốc thời gian, không cần đọc lại giọng. Bản v5c chỉ cần soát lại những cảnh đã đổi.

File `en-ep01-v5b.mp4`: 1920×1080, 30 fps, 22.731 frame, 757,78 s. Bản điện thoại: 1280×720, 24,3 MB.

## Đã xem / đo bằng máy / chưa kiểm được
- **Đo bằng máy:**
  - ffprobe và loudnorm cho cả hai bản.
  - Quét toàn bản ở 64×36 xám, tìm đoạn tối, khung đứng và đoạn ít thay đổi.
  - So frame 64×36 với v5. `timing.json` không đổi nên hai bản so được từng frame: có 30 vùng đổi, các vùng còn lại kế thừa kết luận v5.
  - Tính lại tỷ lệ `doc()` từ code; đếm chuyển cảnh từ code; dựng lại mốc sự kiện của mọi card mới từ `cue()`.
  - `.srt`: so với lời theo từng từ và theo mốc thời gian.
- **Đã xem:** khung thu nhỏ (400 px) tại khoảng 90 mốc ở mọi cảnh đã đổi. Khung 800 px tại 13,0 · 111,8 · 177,0 · 216,5 · 282,0 · 324,6 · 686,5 · 718,0 · 724,6 · 728,7 · 731,6.
- **Chưa kiểm được:**
  - Chưa nghe S22, S30, S87; Anti báo "không xén".
  - Không mở `sheet-v5b-*`; tự lấy khung theo đúng chỗ cần xem.
  - Đoạn không đổi so với v5 (ví dụ 241–280, 590–610, 732–742) kế thừa kết luận v5, không xem lại.

## Số đo
| Mục | v5b | Kết quả |
|---|---|---|
| Âm lượng / true peak / LRA, bản chính | −14,5 LUFS / −1,4 dBTP / 2,6 LU | Đạt |
| Bản điện thoại | −14,8 LUFS / −1,7 dBTP / 24,3 MB | Đạt (đỉnh đã sửa) |
| Đoạn tối | Chỉ ở các dip, 0,1–0,2 s | Đạt |
| Trang chữ `doc()`, tính lại từ code | 353,3 / 757,7 s = **46,6 %** (khớp số 46,7 % của Anti). Đoạn trang chữ liền dài nhất là 270,2–300,2 (30 s) | Đạt |
| Hình không phải trang chữ, mỗi phần | TWO 2 · THREE 4 · FOUR 4 · các phần khác ≥ 3 | Đạt |
| Chuyển cảnh | 107 cảnh, 21/106 lần không phải `cut` (19,8 %). 2 flash, ở 1,98 và 712,16 | Đạt |
| Ảnh | Không còn Broad Street, kể cả trong code; `sources.md` ghi "không dùng". Không có ảnh mới, chỉ đồ họa có nhãn "Illustration" và các callback | Đạt |
| `.srt` | 203 cue, không chồng mốc, không cue nào > 84 ký tự, khác lời chỉ ở chỗ số viết bằng chữ số. 45 cue bắt đầu lệch > 0,25 s | P2 |

## Bảng lỗi
| Mốc giờ | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 112,61–115,82 | S19 QuestionCard | Màn đen trống 3,2 s, phụ đề cũng bị ẩn (`p1-s19-blank`) | **P1** | `hideCaptions` S19 bắt đầu từ `cue("S19","how")`. Icon bong bóng hiện ở cue "question" 113,19. Thêm pre-line "a friend" ở cue "friend" 114,99 |
| 331,6–339,74 | S50 NYBostonMap | Sau chữ "satchel", 8,1 s không có sự kiện | **P1** | Chấm và nhãn "THE POST" ở cue "newspaper's" 335,54. "POLICE" ở cue "police" 337,89. Nhãn satchel nháy đỏ ở cue "bag" 339,02 |
| 395,0–401,72 | S58 BigNumber $175,000 | Đếm xong rồi đứng 6,7 s (`p1-s58-hold`) | **P1** | Chia nhãn làm 3 lần hiện: "→ Europe" ở cue "Europe" 395,58; "racetracks · gambling tables" ở cue "racetracks" 397,65; "never traced" màu đỏ ở cue "never" 400,74 |
| 430,70–436,11 | S64 BigNumber $250,000 | Màn hình ghi **"$0"** suốt 5,4 s, đúng lúc lời đọc "Cash, bank certificates…" (`p1-s64-zero`) | **P1** | Trong `BigNumber`: con số có opacity 0 trước `at` (sửa luôn S95 "$0" 1,9 s và S36 2,4 s). Bốn dòng hiện theo lời: "cash" 430,70 · "bank certificates" 431,61 · "government bonds" 432,47 · "railroad bonds" 433,52 |
| 350,53–355,06 | S52 RunCostCard | Trang giấy trống 4,5 s (`p1-s52-blank`) | **P1** | "some took it out" ở cue "took" 351,08, "some put it back" ở cue "back" 352,96, sau đó mới tới "$28,000" |
| 536,0–549,24 | S79–S80 WifePayments | Hai khoảng không có sự kiện: 5,8 s (536,0→541,9) và 7,4 s (541,9→549,2) | **P1** | Mũi tên nháy ở cue "own" 537,40 kèm nhãn "from his own money". Nhãn "Sing Sing · last visit" ở cue "Sing" 544,55. Câu trích hiện từ cue "Now" 547,92 thay vì "shooting" |
| 8,99–14,66 · 315,5–325,2 · 716,78–723,43 | S02, S48–S49, S105: `Circle` | Nét đỏ lạc hiện trước khi khoanh, nằm dưới chữ không được nhắc tới. Ví dụ S105: nét dưới "so inquisitive" trong 6,6 s (`p1-circle-stray`). Nguyên nhân: polyline dài hơn `len` nên phần đuôi lọt qua `strokeDasharray={len}`. Lỗi đã có từ v5 | **P1** | `marks.tsx`, `Circle`: đổi thành `strokeDasharray={`${len * 1.2} ${len * 3}`}` và `strokeDashoffset={len * 1.2 * (1 - p)}` (hoặc dùng `pathLength`). S105 khoanh rect `[238,1209,643,61]` (dòng "a miserable swindle."), không khoanh cả `b_post.box` |
| 213,11–222,07 | S33 floor plan | Chữ "FRIDAY · DEPOSIT DAY" bị băng phụ đề che gần hết (`p2-s33-friday-hidden`) | P2 | Đưa chữ lên `top: 150` hoặc `bottom: 210` |
| 93,0–112,6 | MoneyMachine | Sau khi phóng ×1,5, ô MILLER bị cắt ở mép trái và người thứ 5 bị cắt ở mép phải (`p2-moneymachine-clip`) | P2 | Phóng ×1,3 hoặc dồn các phần tử vào giữa trong vùng 160–1760 px |
| 728,2–729,8 | S106 | Gạch dưới "PONZIED" hiện đúng lúc nhưng máy cắt mất nửa trên dòng "DON'T BE" (`p2-s106-titlecrop`) | P2 | Key thứ hai đặt `focus(433, 330, 866)` để cả tít nằm trong khung |
| 716,8–726,8 | S105 | Vòng khoanh ôm 4 dòng, tràn ra mép trái và phải; khung chưa crop chặt | P2 | Như P1 `Circle` ở trên; đặt `zoom: 1.8` |
| 467,87–476,65 | S69 bản đồ (lần 2) | 4,9 s chỉ có chấm Brooklyn và ngày | P2 | Nhãn "hats swapped" ở cue "swapped" 471,21; nhãn "escorted" ở cue "escorted" 474,24 |
| 369,3–373,53 | S55 điện tín | Thẻ trống 4,2 s | P2 | Dòng "TO: DEPOSITORS · COLLECT" ở cue "collect" 371,60 |
| 611,86–613,23 | S91 CourtQuote | Câu trích hiện sớm hơn lời 1,4 s, do `Math.min(l.at, 0.3)` trong `CourtQuote` | P2 | Dùng `l.at` (S91 "I" 613,23). Áp dụng luôn cho S29 và S37 |
| 663,49 | S97 dip | Chuyển cảnh nằm giữa cụm "I'm asking │ you" | P2 | Dip ở 664,2, sau chữ "you", trước "The" (664,75) |
| 559 · 637–642 | S82, S94 Sing Sing | Hai callback dùng crop gần giống nhau | P2 | Ở S94, crop chặt vào bờ sông (`focus(900, 2300, 1400)`) |
| `.srt` | Cue tách đôi | Cue tách được chia mốc theo tỷ lệ, nên 45 cue bắt đầu lệch > 0,25 s, lệch nhiều nhất 1,64 s (469,26 "Miller swapped hats…", chữ đọc ở 470,90). Có 2 cue một chữ: "Miller." 488,5 và "swindler," 565,96, cue này hiện trễ 0,8 s | P2 | Mỗi cue bắt đầu ở `t0` của chữ đầu tiên. Gộp cue một chữ vào cue liền trước |

## Đối chiếu lỗi vòng 1 (v5)
| Lỗi v5 | Mức | v5b |
|---|---|---|
| S43 ảnh Broad Street hiện đại | P0 | **Đã sửa**: dùng `p126` từ đầu S43, bỏ lower third "c. 1900", `sources.md` ghi "không dùng" |
| Thẻ câu hỏi S19, S97, S108 hiện sớm | P1 | S97, S108: **đã sửa**, chữ hiện đúng "clerk" 664,92 và "Where" 744,99. S19: câu hỏi hiện đúng "how" 118,88, nhưng còn màn đen 3,2 s ở đầu (P1 mới ở trên) |
| S45 trống 5,7 s | P1 | **Đã sửa**: highlight ở "Ammon" 297,17, cắt sang PullQuote ở 300,2 |
| S106 không có dấu | P1 | **Đã sửa**: gạch dưới ở 728,2, máy dừng ở thân bài 729,83, "1920" ở 731,2. Còn lỗi cắt tít (P2) |
| Trang chữ 66,6 %, phần thiếu hình | P1 | **Đã sửa**: 46,6 %, mọi phần ≥ 2 hình không phải trang chữ |
| S07 gạch đỏ sớm | P2 | **Đã sửa**: câu hỏi hiện ở 37,80, gạch đỏ ở 40,14 |
| S100 SplitCompare 1 s | P2 | **Đã sửa**: bỏ SplitCompare, ảnh Ponzi h=460 |
| S105 callback p134 | P2 | **Một phần**: đã grayscale, còn một Circle; vòng khoanh quá to |
| Biên lai lặp, S30 zoom lại | P2 | **Đã sửa**: S30 chỉ gạch `m_stamp` |
| Stamp SWINDLE đứng 16 s | P2 | **Đã sửa**: mờ dần sau 3 s |
| MoneyMachine nhỏ | P2 | **Đã sửa**, nhưng giờ bị cắt ở hai mép (P2 mới) |
| Màn kết thiếu Wikimedia Commons | P2 | **Đã sửa** |
| `.srt` cue dài, số viết bằng chữ | P2 | **Đã sửa**, nhưng cue tách bị lệch mốc (P2 mới) |
| Âm "Th" đầu S22, S30, S87 | P2 | Anti nghe và báo không xén; reviewer chưa nghe |
| Đỉnh bản điện thoại −1,1 dBTP | P2 | **Đã sửa**: −1,7 dBTP |
| Herald tối | P2 | Đã tăng sáng; đám đông vẫn chỉ là một mảng tối, để nguyên được |

## Bàn giao anh Tuấn
Chưa bàn giao. Cần một vòng v5c: sửa 7 P1, chủ yếu trong `EnEp01Parts.tsx`, `type.tsx` (`BigNumber`) và `marks.tsx` (`Circle`), cùng các P2 nhanh (S33, MoneyMachine, S106, `.srt`). Khi soát v5c chỉ cần xem lại các cảnh S02, S19, S33, S48–S52, S58, S64, S79–S80, S105–S106.

Ảnh minh họa: `docs/reviews/img/T-EN15-v5b/` (480 px).
