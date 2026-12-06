# T-EN28 — Soát FX-Lab v2 (commit 8a6bac6)

**Đạt.** P0: 0 · P1: 0 · P2: 7. So với v1 (T-EN27: 3 P1 + 11 P2): hết cả 3 P1; 10 P2 đã sửa xong, 1 P2 mới sửa được một phần (nền ChapterCard). 7 P2 dưới đây gồm cái còn sót đó và các lỗi nhỏ mới phát sinh. Cả 11 component dùng được ngay cho shotlist tập 3.

## Đã xem / đo bằng máy / chưa kiểm được

- **Đo bằng máy:** 1280×720, 30 fps, video 60,00 s, audio AAC 60,05 s, 28,3 MB (< 30 MB). Âm thanh −26,4 LUFS, đỉnh −11,6 dBTP. Đây là bản demo chỉ có SFX, không có thoại, nên không áp mức −14. Đã đo chênh lệch frame 64×36 trên đủ 1800 frame. Đã đo độ sáng frame đầu mỗi cảnh. Đã tìm điểm bắt đầu tiếng (onset) của SFX theo từng cửa sổ 0,1 s.
- **So v1↔v2 (64×36, mỗi giây một frame):** có đổi ở 1–5 s, 12–17 s, 19–29 s, 46–49 s, 55–59 s. Không đổi hình ở 6–11 s (DossierCard chỉ thêm tiếng), 30–45 s, 50–54 s, nên giữ kết luận của T-EN27 cho các đoạn này.
- **Đã xem:** sheet-v2-1, sheet-v2-2; 3 still 1080p; khung 720p ở 3,0 · 12,0 · 18,9 · 21,33 · 46,5 · 55,0 s.
- **Đối chiếu nguồn:** câu trên khớp `stanley-1897.txt` dòng 2305–2307. Câu dưới khớp `fda-nj-1917.txt` dòng 2225–2226, khớp từng chữ kể cả "1 per cent" và dấu ngoặc. N.J. 4944 nằm trong phần "Issued October 17, 1917" (dòng 10), nên ghi (1917) là đúng. Ngày "June 15, 1916" và "$20" ở BigNumber khớp dòng 2242–2243.
- **Chưa kiểm được:** zero-diff tập 1–2 (chỉ có lời khai của Anti, tôi chưa chạy lại); xem thật trên điện thoại (chỉ ước theo cỡ px); dữ kiện Peruna 75/25/0,5 % (việc của `fact-checker`).

## Đứng yên và mở cảnh (ngưỡng diff < 0,15/255)

Lâu nhất là 1,13 s ở 55,63–56,77 s (EpEndCard, trước khi ảnh nhỏ hiện). DualQuote chỉ còn 0,67 s ở 13,47–14,13 s, v1 là 3,3 s. Không cảnh nào mở bằng khung đen. Ở 12,0 s câu trên hiện ngay frame đầu. Ở 55,0 s chữ "NEXT TIME" hiện ngay frame đầu, dù nền chỉ sáng khoảng 15/255.

## Đối chiếu T-EN27

| Lỗi T-EN27 | Kết quả | Bằng chứng |
|---|---|---|
| P1 BarCompare thang % | **Đạt** | Thanh 75 % lấp 0,75 khung, 25 % lấp 0,25, 0,5 % chỉ là vạch đỏ mảnh (still 1080; sheet 19,5–23,5 s) |
| P1 DualQuote đứng yên 3,3 s | **Đạt** | Từ đỏ đổi màu ở 12,8 · 13,5 · 14,2 (câu dưới hiện) · 15,0 · 15,8 · 16,7 s, mỗi lần có SFX đúng mốc. Sau sự kiện cuối chỉ còn 1,3 s tới hết cảnh |
| P1 DualQuote không nguyên văn | **Đạt** | Cả hai câu đúng nguyên văn OCR; nguồn ghi 1897 và 1917 |
| P2 đếm "1%" rồi đổi "< 0.5%" | **Đạt** | Ở 21,33 s thanh đang chạy và chưa có số; "< 0.5%" hiện dần sau khi thanh chạy xong |
| P2 nguồn hiện 2 lần | **Đạt** | Góc trên chỉ ghi "Illustration", dòng "Source:" ghi một lần |
| P2 màu đỏ viết thẳng trong code | **Đạt** cho DualQuote | Đã dùng `C.redOnDark`. Màu nền vẫn viết thẳng trong code, xem P2 số 6 |
| P2 mở cảnh tối (DualQuote, EpEndCard) | **Đạt** | 12,0 s và 55,0 s đều có chữ ngay frame đầu |
| P2 ExcerptPopout lẹm mép | **Đạt** | Đã có lề trong khối; "(petroleum" và "capsicum," không chạm mép (3,0 s). Chưa đo chính xác tỉ lệ nổi 1,15× |
| P2 PaperLineChart không có trục | **Đạt** | Xem tiêu chí 4 dưới đây |
| P2 DossierCard không có tiếng gõ | **Đạt** | Có tiếng ở 6,6 · 8,0 · 9,4 s, đúng ba dòng |
| P2 nền ChapterCard rõ chữ | **Một phần** | Đã tối và mờ hơn, có `bgTag`. Dòng "CLARK STANLEY'S / Snake Oil Liniment" vẫn đọc mờ được ngay dưới tiêu đề (46,5 s) |
| P2 BigNumber (CPI, ngày) | **Đạt (demo)** | Ghi "≈ $X today", "issued 1917"; ngày June 15, 1916 đúng nguồn |
| P2 SKILL thiếu prop | **Đạt** | SKILL dòng 164–170 có đủ prop |

## Tiêu chí 2–4

- **DualQuote:** đúng nguyên văn; nguồn ghi 1917; từ đỏ đổi đúng mốc. Dấu ngoặc tách khỏi từ: "(" và ")" giữ màu trắng, chỉ "petroleum" và "fat" đỏ. Chữ chính khoảng 60 px@1080, đọc được trên điện thoại. Có `bgTag`.
- **BarCompare:** thang max = 100 đúng; không đếm vượt giá trị cuối; nguồn chỉ một lần.
- **PaperLineChart:** trục Y có 5 vạch (0–100) và nhãn đơn vị "Index (0–100)". Đo trên still, vị trí các mốc trên trục X khớp số ngày thật: Mar 1 ở 0,234 trục (đúng 60/258), May 1 ở 0,469 (121/258), Jul 26 ở 0,803 (207/258), Aug 16 ở 0,884 (228/258). Đường vẽ tới từng điểm đúng `at` của nó: 25,0 s tới Mar 1, đỉnh ở 26,8 s, sụp ở 28,5 s. Tiếng bút, pop, thud khớp các mốc này.

## Bảng lỗi (đều P2)

| mốc | cảnh | lỗi | mức | đề xuất sửa |
|---|---|---|---|---|
| 24–30 s | PaperLineChart | Số trên vạch trục và nhãn ngày chỉ khoảng 22–24 px@1080, nhãn đơn vị 23 px: nhỏ trên điện thoại, mà với tập 3 đây là dữ liệu chính | P2 | Số vạch và nhãn ngày 22→30 px, `yUnit` 23→28 px; nét trục 2→3 px |
| 28,5–30 s | PaperLineChart | Nhãn "Collapse" đè lên đoạn đường đi xuống Aug 16 → Sep 15 | P2 | Khi điểm được đánh dấu thấp hơn điểm trước nó, đặt nhãn **bên dưới** hoặc bên phải chấm (dy +40). Hoặc thêm `marks[].pos?: "above"\|"below"\|"right"` |
| 26,8 s | PaperLineChart | "Peak: Jul 26" lặp chữ "Jul 26" đã có trên trục X | P2 | Trong tập ghi số thay vì ngày, ví dụ "Peak: $X", để nhãn mang thông tin mới |
| 46–50 s | ChapterCard bgSrc | Chữ quảng cáo trên nền vẫn đọc mờ được dưới tiêu đề | P2 | blur 12→18 px, hoặc chọn vùng cắt nền không có chữ lớn |
| 1,1 · 30,1 · 56,8 · 57,8 s | SFX `paper` | Tiếng `paper` gần như không nghe thấy: đỉnh khoảng −30 dBFS, các SFX khác khoảng −14 dBFS | P2 | Chuẩn hóa mẫu `paper` lên khoảng −14 dBFS đỉnh, hoặc tăng `SFX_VOL.paper` 0,85→2,5 trong EpisodeTrack. Kiểm lại ở tập 1–2 nếu có dùng |
| — | `wave1.tsx` | Còn 7 mã màu viết thẳng: `#f3ead6`, `#17130e`, `#15120e`, `#8da3b0`, `#f5edda`, `#f4ecd9`, `#0e0b08` (luật mục 4) | P2 | Đưa vào `C`: `C.paperCard`, `C.inkDeep`, `C.barCool`… |
| 12,0 s | DualQuote | Từ đỏ đã in đậm trắng từ frame đầu, trước mốc đổi màu: báo trước chữ sắp nhấn | P2 | Để chữ thường cho tới mốc `at`, rồi đậm và đỏ cùng lúc. Có thể để nguyên nếu muốn giữ khối chữ không nhảy dòng |

Ghi chú khác: video v2 nặng 28,3 MB, gần gấp 3 bản v1 (9,9 MB). Bitrate hình khoảng 3,6 Mb/s cộng 317 kb/s âm thanh, vẫn dưới mức 30 MB. Nếu tập 3 render bản điện thoại theo cùng thiết lập thì cần kiểm lại dung lượng. SKILL dòng 168 ghi "3–4 ticks" nhưng demo dùng 5 vạch, nên sửa thành "3–5".

## Kết luận component cho shotlist tập 3

Dùng được ngay: **ExcerptPopout, DossierCard, DualQuote, BarCompare, FramedFilm, BigNumber equiv, DateTag lg, QuestionCard bgSrc, EpEndCard bgSrc, ChapterCard bgSrc** (chọn nền không có chữ lớn). **PaperLineChart** cũng dùng được cho đường tiền gửi Ponzi, nhưng nên tăng cỡ số trên trục và sửa chỗ nhãn "Collapse" đè đường trước khi render tập. Hai việc này nhỏ, không chặn việc viết shotlist. Nội dung demo không được chép vào tập. Trong DualQuote, ngoặc kép chỉ dùng cho câu nguyên văn của nguồn tập 3. Mọi số đưa lên BarCompare và PaperLineChart phải qua `fact-checker`.
