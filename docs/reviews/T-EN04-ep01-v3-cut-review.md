# T-EN04 ep01 v3: soát lại bản dựng "The Ponzi Scheme Before Ponzi" (cut-reviewer, 01/12/2026)

**Kết luận: Không đạt, còn 1 P1.** Tổng: **0 P0, 1 P1, 10 P2** (v2: 0 P0, 2 P1, 18 P2).

- **P1 S13 của v2:** đã hết.
- **P1 màn kết của v2:** đã hết phần gần đen 4,6 s và phần đứng yên.
- **P1 còn lại phát sinh từ chính lần sửa này:** tiêu đề màn kết được dời lên chữ "man" (846,65), nên từ đó tới "Charles" (852,49) có **5,84 s không có sự kiện hình**.

Sửa một dòng là hết P1.

File: `video-studio/out/en-ep01/en-ep01-v3.mp4`. 1920×1080, 30 fps, 863,7 s. Bản điện thoại `en-ep01-v3-phone.mp4`: 1280×720, 27,95 MB, 863,71 s.

## Đã xem / chưa xem
- **Đã xem:**
  - Contact sheet toàn tập (2 s/khung).
  - So từng frame v3 với v2 (ảnh 64×30) để khoanh vùng thay đổi. Hình chỉ khác ở 6 vùng: 73,0–82,8 · 230,2–236,3 · 560,2–563,0 · 596,4–597,7 · 607,1–612,5 · 846,7–863,5. Thay đổi nhỏ hơn ngưỡng (sub lower third S07, dòng chữ S13, gạch S100, thẻ tựa) đã xem riêng bằng khung lớn. Phần còn lại giống v2 từng frame, nên kết luận review v2 cho các đoạn đó vẫn đúng.
  - Khung lớn ở 50,3 · 72,0 · 74,0 · 107,0 · 233,0 · 333,0 · 337,0 · 560,6 · 597,8 · 607,6 · 773,5 · 843,8 s.
  - Dãy 1,5 s qua màn kết 845,3–863,6.
  - Cắt full-res 853 và 856 s để kiểm Drift.
- **Đo bằng máy:**
  - Đo lại toàn bộ: blackdetect, khung đứng (chênh lệch frame), mép tối, âm lượng.
  - Danh sách sự kiện hình dựng lại từ mã nguồn hiện tại (sửa lúc 18:53, render lúc 19:41).
- **Chưa kiểm được:** chưa nghe được nên chưa kiểm phát âm. Không có `.srt`.

## Số đo
| Mục | v3 | v2 | Mục tiêu |
|---|---|---|---|
| Âm lượng / true peak / LRA | **−14,1 LUFS / −1,4 dBTP / 3,5 LU** | như nhau | Đạt |
| Cắt thẳng, flash | 59/77 = 77 %. Flash 45,12 và 812,77 | như nhau | Đạt |
| Sự kiện hình (tính cả key tự chèn) | 642 sự kiện, trung bình 1,35 s. Khoảng > 5 s: **chỉ còn 846,65–852,49 (5,84 s)**. Các khoảng 5,2–7,0 s trong MoneyMachine/CrowdProof là báo động giả (trong thẻ có hình người lần lượt hiện ra). S08 52,36–57,82: dòng đỏ vẽ tới 53,33, nên thực tế 4,5 s | S13 5,38 · Jail 5,03 | **Còn 1** |
| Sự kiện hình (không tính push-in tự chèn) | 471 sự kiện, trung bình 1,84 s, 27 khoảng > 5 s | 28 | Xem P2 |
| Khung đứng > 1 s | Không còn đoạn nào đứng hẳn (ngưỡng 0,1: v2 có 3 đoạn ở màn kết, v3 không còn). Thẻ tựa và màn kết có Drift 1,10. Cắt full-res 853 → 856 s: chữ trôi khoảng 8 px và to dần, mắt thấy được. Ở ngưỡng thô (0,2) vẫn còn các đoạn 1,0–1,9 s, nhưng đó là chuyển động chậm, không phải khung đứng | 4 đoạn 1,2–1,9 s | **Đạt** |
| Khung đen | Đáy dip như v2. Màn kết: 845,23–846,70 (1,47 s) là dip vào thẻ tối, có dòng "NEXT WEEK" từ 845,6, tiêu đề từ 846,65 | 4,6 s | Đạt |
| Máy lộ mép ảnh | Chỉ còn 30,8–30,9 (đang whip). Viền scan The Star và Sing Sing đã hết | 2 chỗ | Đạt |
| Giật hình | Không có vùng mới so với v2 | — | Đạt |

## 1. Hai P1 của v2
| P1 v2 | v3 | Bằng chứng |
|---|---|---|
| S13 TextCard 5,38 s không sự kiện | **Hết.** Dòng "a large Brooklyn church" hiện ở chữ "group" (107,24). Khoảng dài nhất trong thẻ còn 3,7 s | `img/T-EN04-v3/v3-fixes.jpg` (ô 4) |
| Màn kết: 4,6 s gần đen, đứng 1,2–1,9 s | **Hết phần này:** tiêu đề hiện ở "man" (846,65). Đoạn tối còn 1,47 s, nằm trong dip. Drift 1,10, origin 30 %/35 %, chuyển động thấy được. **Nhưng phát sinh khoảng 5,84 s**, xem bảng lỗi | `img/T-EN04-v3/endcard-845.3-863.6.jpg`, `endcard-drift-853-vs-856.jpg` |

## 2. P2 của v2 đã hết
- Lower third che chữ lâu: nay tắt sau 4 s (Miller tắt khoảng 72,9).
- S31: phụ đề đã hiện lại.
- S100: vòng khoanh quá to được thay bằng gạch dưới dòng "or 520 per cent per annum".
- S108: dòng cuối đổi sang màu san hô, in đậm, đọc rõ.
- Viền scan The Star và Sing Sing: không còn lộ.
- Sub lower third S07 nay là "photographed in 1915".
- Raymond Street Jail: lower third hiện ở chữ "border" (597,52). Không còn khoảng 5,03 s.
- Thẻ tựa S08: Drift 1,10.

## Bảng lỗi
| Mốc giờ | Shot | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 846,65–852,49 | Màn kết S109 | **Mới:** 5,84 s không có sự kiện hình. Lời "the man who gave English another word for a fake: the real snake oil salesman" chạy hết, chỉ có Drift. Lý do: sự kiện cũ ở "snake" (849,8) bị dời lên "man". Ảnh: `img/T-EN04-v3/endcard-845.3-863.6.jpg` | **P1** | Thêm lại một sự kiện ở "snake" (849,8), ví dụ gạch đỏ dưới "Snake Oil" hoặc làm sáng chữ. Khi đó hai khoảng còn 3,2 s và 2,7 s |
| Toàn tập (122,6 · 383,3 · 488,6 · 547,9 · 577,7 · 745,7 …) | Trang sách | Các khoảng > 5 s cũ vẫn lấp bằng push-in tự chèn không gắn với chữ nào. Không tính các push-in này thì còn 27 khoảng (skill §1) | P2 | Như v2: thay ít nhất 6 khoảng ≥ 6 s bằng dấu hoặc đích máy gắn với chữ |
| 442,5–444,2 | S57, p136 | "mit" (đầu dòng 2) chưa được highlight. Hộp `r_tel1` cắt ngang chữ "to" | P2 | Như v2 |
| Toàn tập | — | Đơn điệu: 67 % là trang sách. Cold open chỉ là trang chữ | P2 | Như v1/v2 |
| 0–28,9 | Cold open | Câu hook "stoop broke down" chỉ có highlight vàng | P2 | Như v1/v2 |
| 248,5–285,4 | p131 lần 2 | Cùng trang, cùng xử lý với cold open | P2 | Như v1/v2 |
| 817,9–828,6 | S106 callback p134 | Cùng xử lý S50–S51 | P2 | Như v1/v2 |
| 211,6–215,0 | S28 p148 | Chưa hiện "frugality and industry" | P2 | Như v1/v2 |
| 558,7–560,1 | S72 Scranton | Lời "doors … shut" ≠ chữ được highlight | P2 | Như v1/v2 |
| 376–390 · 828–834 | p134, p131 | Nét bút đỏ sẵn có trong scan | P2 | Như v1/v2 |
| Toàn tập | Phụ đề | Chưa có `.srt`. Số trong phụ đề viết bằng chữ | P2 | Như v1/v2 |

## 3. Quét lỗi mới
- **Dấu lệch chữ:** các thay đổi đều đúng chữ: "group" 107,24; "border" 597,52; "faded" 773,11; "man" 846,65.
- **Máy lộ mép:** không có (Sing Sing mở ở `focus(1950,1550,3000)`, The Star ở `focus(900,2080,1500)`, đều nằm trong ảnh).
- **Chữ chồng, nhãn che chữ:** không thấy. Lower third tắt sau 4 s.
- **Âm thanh:** không đổi. Tiếng im cuối 3,7 s, có mờ dần: chấp nhận.

## Ảnh minh họa
- Contact sheet: `handoff/reviews/contact-sheets/T-EN04-v3/sheet-01.jpg` … `sheet-05.jpg`
- `handoff/reviews/img/T-EN04-v3/endcard-845.3-863.6.jpg`
- `handoff/reviews/img/T-EN04-v3/endcard-drift-853-vs-856.jpg`
- `handoff/reviews/img/T-EN04-v3/v3-fixes.jpg`
