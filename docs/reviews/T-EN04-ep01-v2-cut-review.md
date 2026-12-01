# T-EN04 ep01 v2: soát lại bản dựng "The Ponzi Scheme Before Ponzi" (cut-reviewer, 01/12/2026)

**Kết luận: Không đạt.** Tổng: **0 P0, 2 P1, 18 P2** (v1: 0 P0, 5 P1, 16 P2).
- **Ba P1 cũ đã hết:** con dấu CONVICTED, dấu khoanh S36, lower third.
- **Hai P1 cũ còn một phần:**
  - Khoảng trống > 5 s: còn 1 khoảng 5,4 s.
  - Màn kết: hết đứng yên 20 s, nhưng phát sinh **4,6 s màn hình gần đen**, và còn những đoạn đứng 1,2–1,9 s.

Cả hai sửa được trong vài dòng.

File: `video-studio/out/en-ep01/en-ep01-v2.mp4`. 1920×1080, 30 fps, **863,7 s** (14:23,7; v1 865,7 s: `END` 4,5 → 2,5 s). Bản điện thoại `en-ep01-v2-phone.mp4`: 1280×720, 27,9 MB, 863,71 s.

## Đã xem / chưa xem
- **Đã xem:**
  - Contact sheet toàn tập (2 s/khung, 5 tờ).
  - Khung lớn ở mọi chỗ sửa: 14,1 · 50,3 · 53,2 · 60,0 · 71,0 · 73,5 · 76,5 · 81,0 · 82,5 · 109,6 · 127,0 · 129,5 · 130,4 · 233,0 · 290,5 · 332,5–332,8 · 443,2 · 583,0 · 585,3 · 597,5 · 600,5 · 613,5 · 721,0 · 774,5–775,0 · 780,5 · 841,2 · 843,8 s.
  - Dãy 0,2 s qua S36 (272,4–275,6).
  - Dãy 1,5 s qua màn kết (845,3–863,6).
  - Dãy frame liên tiếp ở 4 chỗ máy đi nhanh (12,7 · 198,0 · 489,7 · 798,55).
  - Cắt mép trái ở 560,6 và 607,6, so v1 với v2.
- **Đo bằng máy:**
  - Đo lại toàn bộ: blackdetect, chênh lệch từng frame trên ảnh 64×30 (bỏ dải phụ đề), cú nhảy ngoài điểm cắt, mép tối.
  - Danh sách sự kiện hình dựng lại từ scene list của mã nguồn hiện tại (render lúc 18:43, mã sửa lúc 17:55). Có tách riêng các key do code tự chèn (push-in lấp khoảng trống và key giữ khung).
- **Chưa kiểm được:**
  - Không nghe được, nên chưa kiểm phát âm.
  - Không có `.srt`.
  - Các dấu không đổi so với v1 thì giữ kết luận v1 (thời điểm theo scene list không đổi).

## Số đo
| Mục | v2 | v1 | Mục tiêu |
|---|---|---|---|
| Âm lượng / true peak / LRA | **−14,1 LUFS / −1,4 dBTP / 3,5 LU** | như nhau | Đạt |
| Cắt thẳng | 59/77 = 77 % (12 dip, 2 whip, 2 slide, 2 flash ở 45,12 và 812,77) | như nhau | Đạt |
| Sự kiện hình, tính cả key tự chèn | 641 sự kiện, **trung bình 1,35 s**. Các khoảng > 5 s: S13 103,51–108,89 (**5,38 s**), Raymond Street Jail 596,3–601,33 (5,03 s). 4 khoảng khác trong MoneyMachine/CrowdProof là báo động giả: trong thẻ có hình người lần lượt hiện ra. | 23 khoảng | Không khoảng nào > 5 s: **còn 1 (+1 sát ngưỡng)** |
| Sự kiện hình, không tính key tự chèn | 470 sự kiện, trung bình 1,84 s, **28 khoảng > 5 s** (gần như trùng danh sách v1) | — | Xem P2 "push-in lấp chỗ" |
| Khung đứng > 1 s | Màn kết 846,43–847,60 · 850,37–851,93 · 852,90–854,40 · 858,63–860,53 (Drift 1,06 trên nền tối nên không thấy). Thẻ tựa S08 51,97–53,40 · 57,03–58,20 · 60,43–61,47 · 63,43–64,77. Cảnh ảnh và trang sách: không có | 20 s ở màn kết | **Không đạt** (màn kết) |
| Khung đen | Đáy dip như v1. **Mới:** 845,23–849,83 (**4,6 s**) gần đen: màn kết chỉ có dòng "NEXT WEEK" cỡ chữ nhỏ cho tới chữ "snake" (849,8) | 0,77 s | Xem P1 |
| Giật / nhảy hình | 38 cú chuyển động mạnh ngoài điểm cắt (v1: 9), vì máy giữ khung rồi mới đi nên quãng đi ngắn hơn. Xem frame liên tiếp ở 4 chỗ: chuyển động mượt, không nhảy cóc | — | Đạt |
| Máy lộ mép ảnh | Chỉ thấy viền đen sẵn có của bản scan ở 560,2–561,4 (The Star) và 607,1–608,3 (Sing Sing). v1 giống hệt. Push-in tự chèn đều là phóng vào nên không lộ mép | — | P2 (cũ, v1 bỏ sót) |

## 1. Năm P1 của v1
| P1 v1 | v2 | Bằng chứng |
|---|---|---|
| 23 khoảng > 5 s | **Còn một phần.** Hầu hết được lấp bằng push-in tự chèn giữa hai sự kiện (đổi khung 0,90/0,95), không phải bằng dấu mới. Dấu thật chỉ thêm ở S13 ("a large Brooklyn church"), S16 (dời "pedler" về "walked"), S75 ("tainted" ở chữ "stolen"), S100 (khoanh ở "faded"), S08 ("SOLD TO THE CROWD" ở chữ "first"). Còn S13 5,38 s (P1) và Jail 5,03 s (P2). Ảnh: `img/T-EN04-v2/p2-fixes-cards-marks-closing.jpg` | Danh sách sự kiện |
| Màn kết đứng 20 s, im 5,7 s | **Còn một phần.** Đã có Drift 1,06, thêm 5 sự kiện (snake 849,8 · Charles 852,5 · gạch đỏ "lesson" 854,45 · Sold 858,4 · nguồn 859,2) và mờ dần cuối. Tiếng im còn 3,7 s. Nhưng **845,2–849,8 gần như đen** (chỉ "NEXT WEEK" 34 px), và Drift trên nền tối không nhìn thấy, nên vẫn còn 4 đoạn đứng 1,2–1,9 s. Ảnh: `img/T-EN04-v2/endcard-845.3-863.6.jpg` | blackdetect, frame diff |
| Stamp CONVICTED trên p125 | **Hết.** S94 chỉ còn highlight "convicted … of receiving stolen goods", không còn che chữ. Ảnh: `img/T-EN04-v2/p1-fixes-stamp-lowerthirds-jail-singsing.jpg` (ô 1) | 721,0 |
| Dấu khoanh "stoop" S36 không thấy | **Hết.** Máy giữ khung 273,5–274,6. Vòng khoanh vẽ xong và đứng yên khoảng 1 s rồi máy mới đi. Vòng hơi to (bao cả "following week" và "Brooklyn!") nhưng tâm đúng dòng. Ảnh: `img/T-EN04-v2/S36-circle-hold-272.4-275.6.jpg` | Dãy 0,2 s |
| Lower third không đọc được | **Hết.** Nền ink 80 % + bóng chữ. Đọc rõ cả dòng phụ ("clerk, age 21", "lawyer, New York", "Brooklyn", "later aerial view") | Ô 2–6 của ảnh trên |

## 2. Các P2 của v1
| P2 v1 | v2 |
|---|---|
| Lower third Raymond Street Jail chỉ 0,7 s | **Hết** (hiện từ 596,3) |
| Ponzi dùng 2 lần | **Chấp nhận:** lần 2 cắt sát hơn, tương phản khác, bỏ date tag |
| Date tag "APRIL 1900" trên ảnh Sing Sing đời sau, "BOSTON · 1920" trên ảnh 1915 | **Hết** ở S79 và S101. Còn sub "Boston, 1920" ở lower third Ponzi S07 (xem bảng lỗi) |
| S02 highlight "steps" lệch lời | **Hết** (dời sang "steps" S03, 13,47) |
| Thiếu nhãn nguồn S38, S108 | **Hết** |
| Chữ trên thẻ trùng phụ đề | **Hết** (`hideCaptions` S13, S31, S108). Phát sinh P2 mới ở S31 (xem bảng lỗi) |
| Hộp telegram S57 bao chữ không đọc | **Đổi** sang highlight. Còn lỗi nhỏ, xem bảng lỗi |
| Đơn điệu, p131 ×3, callback S106, S28, S72, nét bút đỏ của scan, thẻ tựa gần đứng, `.srt`/số viết chữ, cold open | **Còn**, chưa sửa |

## Bảng lỗi
| Mốc giờ | Shot | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 845,2–849,8 · 846,4–860,5 | Màn kết S109–S111 | **Mới:** 4,6 s đầu màn kết gần đen. Chữ "The Real Snake Oil Salesman" chờ tới chữ "snake" (849,8), trong khi lời đã đọc "Next week, the man who gave English another word for a fake…" từ 845,5. Drift 1,06 có trong mã nhưng trên nền tối thì mắt không thấy: còn 4 đoạn đứng 1,2–1,9 s. Ảnh: `img/T-EN04-v2/endcard-845.3-863.6.jpg` | **P1** | Hiện tiêu đề ở chữ "man" hoặc "fake" (≈846–847), để "snake" làm sự kiện riêng (gạch đỏ dưới "Snake Oil"). Tăng Drift lên 1,10 và đặt `origin` ngay khối chữ, hoặc thêm nền giấy hay ảnh mờ để thấy chuyển động |
| 103,51–108,89 | S13, TextCard | Còn 5,38 s không sự kiện ("President, Christian Endeavor Society" → "a large Brooklyn church") | **P1** | Dời dòng "a large Brooklyn church" sang chữ "young" (S13) hoặc thêm một sự kiện ở "young people's group" |
| 596,3–601,33 | S77, ảnh Raymond Street Jail | 5,03 s chỉ có Ken Burns hai điểm, sát ngưỡng | P2 | Thêm key máy tới cổng nhà tù ở chữ "weeks" |
| Toàn tập (122,6 · 383,3 · 488,6 · 547,9 · 577,7 · 745,7 · …) | Trang sách | Hầu hết khoảng > 5 s của v1 được lấp bằng **push-in tự chèn** (key đổi khung 0,90/0,95 tại điểm giữa khoảng), không gắn với chữ nào. Skill §1: "Every camera move must go TO something the narration names". Nếu không tính các key này thì vẫn còn 28 khoảng > 5 s | P2 | Ít nhất ở các khoảng ≥ 6 s của v1 (122,6 · 383,3 · 488,6 · 547,9 · 577,7 · 745,7), thay push-in bằng dấu hoặc đích máy gắn với chữ đang đọc |
| 68,6–82,9 · 329,7–333,0 | Lower third Miller, Ammon | **Mới:** nền lower third đứng suốt cảnh (Miller 14 s), che 2–3 dòng chữ trang sách ở góc trái dưới. Không che dấu nào, nhưng che chữ lâu. Ảnh: `img/T-EN04-v2/lowerthird-persistent-S09-S10.jpg` | P2 | Cho `LowerThird` tắt sau khoảng 4 s (prop `dur`) |
| 230,2–236,4 | S31, CourtQuote | **Mới:** phụ đề tắt nhưng thẻ chỉ có đoạn trích "…six or seven hundred papers…". Người xem không bật tiếng mất câu "Later, a court found his advertisements had run in…" | P2 | Chỉ ẩn phụ đề từ chữ "six", hoặc giữ phụ đề và dời thẻ lên trên |
| 774,5–776,2 | S100, The Columbian | **Mới:** vòng khoanh "520 per cent" quá to: bao 4 dòng và lấn sang cột bên ("MORE"). Ảnh: `img/T-EN04-v2/S100-circle-775.0.png` | P2 | Khoanh theo `rects` dòng "or 520 per cent per annum", hoặc dùng `Box` |
| 442,5–444,2 | S57, p136 | Highlight "Remit" bỏ sót "mit" ở đầu dòng 2 (chữ ngắt "Re-/mit"). Hộp `r_tel1` cắt ngang chữ "to" ở cuối dòng | P2 | Nối rect dòng 2 từ mép trái cột. Nới hộp `r_tel1` thêm 1 từ |
| 840,3–845,5 | S108, ClosingWords | Dòng đỏ "Someone holding the bag." trên nền biên lai xám tối khó đọc | P2 | Đổi sang trắng có gạch đỏ, hoặc làm tối nền thêm (brightness .35) |
| 560,2–561,4 · 607,1–608,3 | The Star, Sing Sing | Mở cảnh thấy viền đen của bản scan ở mép trái (v1 cũng có, lần trước bỏ sót). Ảnh: `img/T-EN04-v2/scan-borders-560.6-607.6-v2-vs-v1.jpg` | P2 | Dời `start` sang phải khoảng 120 px (ảnh gốc) |
| 49,6–51,2 | S07, lower third Ponzi | Sub "Boston, 1920" đặt trên ảnh chụp 1915 | P2 | Đổi thành "photographed 1915" hoặc bỏ sub |
| Toàn tập | — | Đơn điệu: 67 % là trang sách Train, ảnh thật 28 s. Cold open 0–28,9 s chỉ là trang chữ | P2 | Như review v1: tìm tư liệu ở `sources.md` §3 |
| 248,5–285,4 | p131 lần 2 | S33–S37 cùng trang, cùng xử lý với cold open (dùng lại dấu `o_fridays`) | P2 | Như v1 |
| 817,9–828,6 | S106, callback p134 | Cùng xử lý S50–S51 | P2 | SplitCompare với tít Ponzi 1920 |
| 211,6–215,0 | S28, p148 | Highlight dừng ở "whose only receipt". Chưa hiện "frugality and industry" (p149) | P2 | Như v1 |
| 558,7–560,1 | S72, Scranton | Lời "doors … shut" ≠ highlight "receiver of the defunct … syndicate" | P2 | Như v1 |
| 376–390 · 828–834 | p134, p131 | Nét bút đỏ sẵn có trong scan, dễ lẫn với dấu của mình | P2 | Như v1 |
| 51,2–66,3 | Thẻ tựa S08 | Đã thêm sự kiện ở "first", nhưng Drift 1,05 trên nền tối vẫn không thấy. Còn 4 đoạn đứng 1,0–1,4 s | P2 | Drift 1,08, `origin` vào khối chữ |
| Toàn tập | Phụ đề | Chưa có `.srt`. Số trong phụ đề in sẵn viết bằng chữ | P2 | Như v1 |

## 3. Quét lỗi mới
- **Dấu lệch chữ:** các dấu mới đều đúng chữ và đúng lúc: "steps" 13,47; "first" 52,36; "church" 108,89; "walked" 129,74; "stolen" 584,61; "faded"; "paid" 840,29. Lệch nhỏ ở S57 và S100 (P2).
- **Máy lộ mép ảnh:** không có chỗ mới. Có 2 chỗ cũ lộ viền scan (P2).
- **Chữ chồng:** không thấy. Phụ đề không đè lower third (lower third ở `bottom: 230`). "50% / in 45 days" S101 nằm bên phải mặt Ponzi, không chồng.
- **Nhãn che chữ:** nền lower third che chữ trang sách lâu (P2). Nhãn nguồn và date tag không che dấu.
- **Âm thanh:** mức không đổi. Đã bỏ tiếng thud của con dấu S94. Tiếng im cuối còn 3,7 s, có mờ dần: chấp nhận.

## Ảnh minh họa
- Contact sheet: `handoff/reviews/contact-sheets/T-EN04-v2/sheet-01.jpg` … `sheet-05.jpg`
- `handoff/reviews/img/T-EN04-v2/endcard-845.3-863.6.jpg`
- `handoff/reviews/img/T-EN04-v2/p1-fixes-stamp-lowerthirds-jail-singsing.jpg`
- `handoff/reviews/img/T-EN04-v2/S36-circle-hold-272.4-275.6.jpg`
- `handoff/reviews/img/T-EN04-v2/p2-fixes-cards-marks-closing.jpg`
- `handoff/reviews/img/T-EN04-v2/lowerthird-persistent-S09-S10.jpg`
- `handoff/reviews/img/T-EN04-v2/S100-circle-775.0.png`
- `handoff/reviews/img/T-EN04-v2/scan-borders-560.6-607.6-v2-vs-v1.jpg`
- `handoff/reviews/img/T-EN04-v2/fast-moves-sequences.jpg`
