# Soát B7a T-EN32a: tập 2 v4, 60 s đầu (cut-reviewer, 06/12/2026)

**Đạt có điều kiện.** 60 s đầu: **0 P0, 0 P1, 4 P2**, đủ điều kiện dựng tiếp. Tờ khung điểm: **1 P1 + 1 P2**, sửa trong T-EN32b trước khi render cả tập. So với v3 (T-EN31): hết khung đen ở 5 khung điểm, mở đầu đạt luật 2c (v3 chưa đạt).

## Đã xem / đo bằng máy / chưa kiểm được

- **Lấy số từ `soat.md`, không đo lại:** 1920×1080, 30 fps, 1:00, −14,8 LUFS, đỉnh −1,4, 0 đứng hình ≥ 6 s, 0 khung đen, 0 đoạn tắt tiếng ≥ 4 s.
- **Tự đo thêm** (ngoài phạm vi `soat.md`):
  - Chênh lệch frame 64×36 ở 10 fps.
  - Năng lượng âm thanh ở từng chỗ nối câu.
  - Đối chiếu mốc từng chữ trong `timing.json` với `cue()` trong `EnEp02SnakeOil.tsx` (dòng 266–395).
- **Đã xem bằng mắt:**
  - Tờ khung `sheet-v4-first60.jpg`.
  - 8 khung đơn ở 640–800 px: 1,0, 3,2, 3,7, 4,6, 16,6, 23,2, 29,2/29,7, 46,0 và 59,5 s.
  - Tờ `spot-v4/sheet-spot.jpg`.
- **Chưa kiểm được:**
  - Chưa nghe bằng tai chất giọng ở chỗ nối lời mới với lời cũ. Chỉ có số đo, xem mục 2.
  - Bản điện thoại < 30 MB: chưa có file. Bản 60 s gốc nặng 118 MB.
  - File `.srt` của v4: chưa có.

## 1. Hình khớp lời (mốc chữ từ timing.json)

| Lời | Mốc chữ | Hình | Kết luận |
|---|---|---|---|
| Câu hỏi mở "What was inside…" | 0,66 | Nhãn chai Stanley c.1905 (có nhãn CC0), kéo lên mặt | Khớp |
| "One day, federal chemists…" | 3,48 / 3,95 | Mẩu NJ 4944 đặt trên bàn + thẻ `FEDERAL LAB TEST` | Khớp |
| "Clark Stanley… Rattlesnake King" | 6,37 / 7,93 | Chân dung + lower third, rồi cắt sang trang bìa gạch "RATTLE-SNAKE KING" đúng chữ "Rattlesnake" | Khớp |
| "Fifty cents a bottle" | 9,34 | Ô "50 CENTS PER BOTTLE" (ad63) | Khớp |
| "Chicago, eighteen ninety-three" | 11,14 | Cảnh Midway 1893 (whip) + `CHICAGO · 1893` cỡ lớn | Khớp |
| "killed hundreds of rattlesnakes" | 14,32 / 14,64 | Trang p26, highlight "killing hundreds of snakes" + chữ "HUNDREDS" | Khớp |
| "World's Fair crowd" | 16,22 | Phim Edison, có nhãn "Buffalo, 1901 (illustrative)" | Khớp, nhãn đúng |
| "turned them into medicine" | 19,93 | Hình khắc chai ad70 | Khớp. Câu S04 đầu: xem P2-1 |
| "government ran a lab test" | 22,21 / 23,61 | Thẻ `1915–1916` + popout tít NJ "Misbranding…" | Khớp với NJ (gửi hàng 09/01/1915, khởi tố 20/05/1916) |
| "They found all sorts…" | 25,68 / 26,64 | Highlight "light mineral oil", rồi "capsicum" | Khớp |
| "Everything except snake." | 29,44 | Dấu `NO SNAKE` + tiếng thud (khung 29,2 chưa có dấu, 29,7 đã có) | Khớp đúng chữ |
| S08, hai câu hỏi | 31,24 / 32,75 / 35,41 | `ThesisCard`, 3 dòng hiện theo lời, phụ đề ẩn | Khớp |
| S09–S10 | 41,11 / 42,31 / 44,79 | `DossierCard`: SOURCE / ALIAS / NOTE hiện theo lời | Khớp |
| S11 "Abilene" → lùa bò | 48,20 / 50,07 | Highlight "Abilene, Taylor County, Texas", rồi ảnh Round-up | Khớp |
| S12 | 56,79 | Timeline "Born in Abilene (by his account)", có nhãn "Illustration" | Khớp |

## 2. Nối lời đọc mới (S01–S06, S08) với lời cũ (S07, S09+)

- **Không hụt, không đè.** Giữa mọi câu là im lặng số (−180 dB). Lời không chồng nhau, đầu và cuối câu không bị cụt:
  - S06→S07: nghỉ 0,80 s.
  - S07→S08: nghỉ 1,00 s, đúng ý shotlist.
  - S08→S09: nghỉ 1,20 s, có thẻ chương.
- **Tiếng trong khoảng nghỉ S02→S03 (−34 dB) và S04→S06 (−32 dB):** là SFX whip/paper của lần cắt. Không phải lời bị tràn.
- **Độ to và độ sáng tiếng (centroid):**
  - Câu mới S01–S08: RMS −16,5 đến −18,4 dB, centroid 1538–2015 Hz.
  - Câu cũ S09–S12: RMS −17,4 đến −18,6 dB, centroid 1519–1890 Hz.
  - Hai nhóm nằm cùng dải, lệch ≤ 2 dB. Không thấy bước nhảy ở chỗ nối.
- **Chưa nghe bằng tai:** anh Tuấn nghe lại một lần đoạn 0:27–0:40.

## 3. Nhịp (WORKFLOW 2c)

- **30 s đầu:** 12 lần cắt rõ (3,6 · 6,5 · 8,1 · 9,4 · 11,0 · 13,9 · 16,2 · 18,1 · 20,0 · 21,8 · 25,6 · 28,7), cần ≥ 6 → **đạt**. Cảnh dài nhất 3,52 s (S06a), có popout ở giây 23,9 nên không tĩnh.
- **30–60 s:** có 2 thẻ đồ họa dài hơn 3,5 s:
  - `ThesisCard` 7,06 s, có 4 sự kiện, cách nhau tối đa 2,7 s.
  - `DossierCard` 6,5 s, có 3 dòng hiện chữ.
  - Đây là thẻ có chữ chạy, không phải ảnh tĩnh, nên không cần ghi `GIỮ`.
  - Ảnh tĩnh dài nhất là S11 lùa bò: 3,45 s + 3,16 s. Không ảnh nào > 3,5 s → **đạt**.
- **Khung đứng yên:** dài nhất 0,9 s (39,0–39,9, thẻ chương).

## 4–5. Chữ trên màn hình và tờ khung điểm

- **60 s đầu:** chữ đọc được ở 640 px, không thấy lỗi chính tả. Nhãn nguồn có ở mọi ảnh tư liệu. Năm 1893, 1915–1916, 50 cents đều khớp kịch bản.
- **Khung điểm:** S28, S61, S62, S71b, S84 đều đã có nền, **không còn khung đen**. Bố cục ổn, chỉ có lỗi ở bảng dưới.

## Bảng lỗi

| Mốc | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| ~8:00 (khung điểm) | S61 `DualQuote` | Hai câu trong ngoặc kép là lời tóm tắt của trang FDA Milestones (fact-check.md dòng 34), không phải nguyên văn Luật 1906 hay bản án Johnson. Ghi nguồn "Pure Food and Drug Act (1906) · FDA Milestones" khiến người xem hiểu đó là lời của Luật/Tòa: chú thích sai | **P1** | Đổi dòng nguồn thành `— FDA, "Milestones in U.S. Food and Drug Law" (on the 1906 Act)` và `— FDA Milestones, on U.S. v. Johnson (1911)`. Hoặc bỏ ngoặc kép và in nghiêng (diễn giải) |
| 18,0–19,9 | S04a `p26` | Highlight "as an advertisement" không khớp lời đang đọc ("By his own account, he turned them into medicine"), lại lộ trước câu chốt của S18 ("as an advertisement. His word.") | P2 | Đổi dấu sang "made my Snake Oil Liniment in full view of the audience" (id mới, `at: cue("S04","turned")`) |
| 35,4–38,2 | S08 `ThesisCard` | Dòng đỏ xuống hàng, chữ "up?" đứng một mình | P2 | Ngắt thủ công thành "What happened when" / "the law caught up?", hoặc nới rộng dòng chữ thêm khoảng 8 % |
| 44,8–46,4 | S10 `DossierCard` | NOTE "A problem right at the start" trùng nguyên văn phụ đề 1,6 s, trái luật tránh trùng chữ ở SKILL | P2 | Thêm `hideCaptions` [cue("S10","problem"), t("S11")] |
| 53,4–56,5 | S11 lùa bò, góc 2 | Góc 2 gần giống góc 1 (chênh lệch frame chỉ 14,9), nhìn như không cắt | P2 | Siết góc 2: zoom ≥ 1,6, đặt focus vào nhóm người cưỡi ngựa (ví dụ `focus(3400, 1400, 1700)`) |
| ~9:5x (khung điểm) | S84 `EpEndCard` | Chú thích "Miller's 520%, 1899" nhỏ, khó đọc trên điện thoại. Nền gần đen | P2 | Tăng cỡ chú thích lên ≥ 30 px ở 1080p. Tăng độ sáng nền (`bgSrc` opacity) khoảng +15 % |

## Kế thừa từ T-EN31

Toàn bộ phần mở đầu (S01–S08), S09b–S10 và S11 đã dựng lại, nên được soát mới hết. Không kế thừa kết luận nào của v3 cho 60 s đầu.
