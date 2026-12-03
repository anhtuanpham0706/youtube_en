# T-EN16 ep01 v5c: soát bản dựng vòng 3 (cut-reviewer, 03/12/2026)

**Kết luận: Đạt có điều kiện.** Tổng **0 P0, 1 P1, 5 P2** (v5b: 0/7/10). Phần video đạt: cả 7 P1 của vòng 2 đã sửa, không có chỗ trống > 4 s, không đứng hình > 2 s, các số trên màn hình khớp lời. Lỗi P1 duy nhất nằm trong file `.srt`: 149/189 cue mất dấu câu và các câu dính liền nhau. Sửa bằng script, **không cần render lại video**. Sửa xong `.srt` thì bàn giao anh Tuấn được; không cần reviewer soát vòng 4.

File `en-ep01-v5c.mp4`: 1920×1080, 30 fps, 22.731 frame, 757,78 s. Bản điện thoại: 1280×720, 24,4 MB (23,2 MiB).

## Đã xem / đo bằng máy / chưa kiểm được
- **Đo bằng máy:**
  - ffprobe và loudnorm cho cả hai bản.
  - Quét toàn bản ở 64×36 xám, tìm đoạn tối, khung đứng, đoạn ít thay đổi và khoảng không có sự kiện.
  - So từng frame với v5b (timing không đổi). Vùng đổi: 8,8–16,5 · 93–123 · 184–187 · 207–225 · 234–246 · 315–329 · 331–340 · 351–360 · 369–379 · 393–402 · 431–440 · 471–477 · 532–551 · 612–618 · 635–651 · 659–670 · 717–729 · 742–748.
  - `.srt`: so với `words` theo chữ và theo mốc.
- **Đã xem:** `sheet-v5c-1s-1..5` (157 khung, 1 s/khung) và `sheet-v5c-7`. Thêm 24 khung 400 px tại S07, S29, S36–S37, S95–S97, S105–S106, S108. Khung 800 px tại 15,5 · 723,6 · 725,0.
- **Chưa kiểm được:**
  - Không tính lại tỷ lệ `doc()`, lấy số 46,7 % của Anti. Số này hợp lý vì v5b là 46,6 % và lần này không thêm trang chữ.
  - Chưa nghe âm thanh.
  - Đoạn không đổi so với v5b kế thừa kết luận vòng 2, gồm cả 704,5–711,6 (đẩy máy chậm trên trang S103, đã qua hai vòng).

## Số đo
| Mục | v5c | Kết quả |
|---|---|---|
| Âm lượng / true peak / LRA, bản chính | −14,5 LUFS / −1,4 dBTP / 2,6 LU | Đạt |
| Bản điện thoại | −14,8 LUFS / −1,7 dBTP / 24,4 MB | Đạt |
| Đoạn tối | Chỉ ở các dip, 0,1–0,2 s | Đạt |
| Khoảng không có sự kiện | Dài nhất 4,2 s ở 624,9–629,1, đoạn không đổi so với v5b. Trong các cảnh đã sửa, chỗ trống dài nhất là thẻ S37 (3,5 s) | Đạt |
| Khung đứng | Lâu nhất 2,17 s (S19, 114,7: màn đen, icon và phụ đề vẫn hiện), các chỗ khác ≤ 1,43 s | Đạt |
| Trang chữ | 46,7 % (số của Anti) | Đạt |
| Số trên màn hình | $430,000 · $175,000 · $250,000 · $28,000 / $5,000 · $50,000 · $5/week → $40/month · $60,000 / $1,000,000 · NOV. 24, 1899: đều khớp lời | Đạt |
| `.srt` | 189 cue, không chồng mốc, không cue nào > 84 ký tự, không cue 1 chữ, độ lệch đầu cue so với `t0` đều ≤ 0,25 s. **Nhưng mất dấu câu** (xem P1) | Không đạt |

## Bảng lỗi
| Mốc giờ | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| Toàn bộ `.srt` | Mọi cue bị tách lại | Script tạo cue mới ghép từ `words` nên mất dấu câu. 149/189 cue không có dấu nào, khoảng 100 chỗ hai câu dính liền. Ví dụ 4,0 "promised 10% Not a year Every week"; 546,0 "…one instruction Now Billy you don't want…". Cue 550,17 "up here" chỉ dài 0,73 s. Lỗi mới, v5b không có | **P1** (chỉ sửa file) | Lấy chữ hiển thị từ `line.text` (có dấu câu), chỉ dùng `words` để lấy mốc: ánh xạ token thứ i của `text` sang `words[i]`. Cắt cue ưu tiên ở dấu `.?!`, sau đó tới `,`. Không để cue ≤ 2 chữ: gộp "up here" vào cue 546,0, cue này dài 77 ký tự, vẫn ≤ 84. Ở cue 491,3 "and pay", gộp vào cue liền trước. Số viết thống nhất: 331,9 "fifty thousand" → "$50,000", 354,5 "five thousand" → "$5,000" |
| 9,0–16,5 | S02 `o_stoop` circle | Vòng khoanh cao khoảng 6 dòng và tràn ra cả hai mép khung (`p2-s02-circle-oversize`). Nguyên nhân: trong `Circle`, `pad = max(w,h)*0.12`, nên với box rộng 1358 px thì `ry` thành 76+163 px. Vẫn khoanh đúng chữ, chỉ trông rối | P2 | `marks.tsx`: `const padX = w * 0.06 + 12, padY = h * 0.35; rx = w/2 + padX; ry = h/2 + padY`. S02: khoanh `rect: [93, 1277, 736, 75]` (dòng "the stoop broke down"), không khoanh cả box 2 dòng |
| 723,4–726,8 | S105 circle | Không còn nét lạc. Vòng đã quanh "a miserable swindle." nhưng cao quá nên cắt qua "(of Boston)", "Ammon," và "Miller, carrying" (`p2-s105-circle-tall`) | P2 | Cùng chỗ sửa `padY` ở trên. Sau khi sửa, `ry` ≈ 52 px thay vì 107 px |
| 240,85–244,4 · 184,2–186,8 | S37, S29 CourtQuote | Do bỏ `Math.min(l.at, 0.3)`, thẻ chỉ có dòng nguồn nhỏ trong 3,5 s (S37) và 2,6 s (S29) rồi mới hiện câu trích | P2 | S37: dòng đầu ở cue "court" 241,9. S29: ở cue "court" 184,8. Hoặc để thẻ trượt vào lúc `cue("S37","When")` |
| 642,7–644,6 | S95 BigNumber | Kicker "STOLEN MONEY TRACED" đứng một mình 1,9 s rồi số mới hiện | P2 | Để nguyên được. Nếu muốn có thêm một nhịp, hiện "Miller's testimony" nhỏ ở cue "testimony" 643,15 |
| 663,9–664,1 | S97 dip | Dip nằm trên chữ "you" (663,9) chứ không sau chữ đó. Không còn chẻ "asking │ you" | P2 | Để nguyên, hoặc dời tâm dip tới 664,35 |

## Đối chiếu lỗi vòng 2 (v5b)
| Lỗi v5b | Mức | v5c |
|---|---|---|
| S19 màn đen trống 3,2 s | P1 | **Đã sửa.** Phụ đề hiện tới "how". Icon ở 113,2, các pre-line từ 115,0, câu hỏi ở 118,9, gạch đỏ ở "ten" 121,5 |
| S50 trống 8,1 s | P1 | **Đã sửa.** THE POST 335,5 · POLICE 337,9 · satchel đỏ 339,0 |
| S58 đứng 6,7 s | P1 | **Đã sửa.** → Europe 395,6 · racetracks 397,7 · "never traced" đỏ 400,7 |
| S64 "$0" | P1 | **Đã sửa.** 4 dòng hiện theo lời từ 430,7–433,5, rồi tới $250,000. S36 và S95 không còn "$0" |
| S52 trống 4,5 s | P1 | **Đã sửa.** "Some took it out." 351,1 · "Some put it back." 353,0 · $28,000 · $5,000 fee |
| S79–S80 trống 5,8 s và 7,4 s | P1 | **Đã sửa.** MRS. MILLER 535,6 · $5/week + 2 câu trích · $40/month 541,9 · SING SING 544,6 · câu trích đỏ ở "Now" 547,9 |
| `Circle` nét lạc (S02, S48–49, S105) | P1 | **Đã sửa.** Không còn nét lạc trước khi khoanh. Còn lỗi vòng quá cao (P2 mới) |
| S33 chữ FRIDAY bị che | P2 | **Đã sửa**, chữ nằm trên băng phụ đề |
| MoneyMachine bị cắt mép | P2 | **Đã sửa**, không còn bị cắt |
| S106 cắt mất tít | P2 | **Đã sửa**, "DON'T BE PONZIED" đủ, gạch dưới ở 728,2 |
| S105 khoanh to | P2 | **Một phần**: đúng chữ nhưng vòng còn cao (P2 ở trên) |
| S69 trống 4,9 s | P2 | **Đã sửa**: "hats swapped" 471,2 · Montreal · "escorted" 474,2 |
| S55 thẻ trống | P2 | **Đã sửa**: "TO: DEPOSITORS · COLLECT" ở 371,6 |
| S91 câu trích hiện sớm | P2 | **Đã sửa**: hiện ở 613,2 và 615,0. Hệ quả: S29 và S37 trống lâu hơn (P2 ở trên) |
| S97 dip giữa "asking │ you" | P2 | **Đã sửa** (xem P2 nhỏ ở trên) |
| S94 crop Sing Sing giống S82 | P2 | **Đã sửa**, giờ crop bờ sông |
| `.srt` lệch mốc, cue 1 chữ | P2 | **Đã sửa mốc** (0 cue lệch > 0,25 s, 0 cue 1 chữ), **nhưng mất dấu câu** (P1 mới) |

## Bàn giao anh Tuấn
Video `en-ep01-v5c.mp4` và bản điện thoại bàn giao được ngay. Trước khi upload, cần sinh lại `en-ep01.srt` có dấu câu, theo P1 ở trên: chỉ chạy script, không render. Các P2 về `Circle` (`padY`) và CourtQuote S29/S37 có thể sửa sau, hoặc để dành cho tập 2, vì cùng một code `marks.tsx`.

Ảnh minh họa: `docs/reviews/img/T-EN16-v5c/` (480 px).
