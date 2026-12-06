# Soát T-EN29: FX-Lab v3 (chỉ đóng 7 P2 của T-EN28)

**Đạt.** P0: 0 · P1: 0 · P2 mới: 0. Cả 7 P2 của bản v2 đã sửa xong.

**Đo bằng máy:** 1280×720, 30 fps, video 60,00 s, audio 60,05 s, 18,1 MB. So frame 64×36 giữa v2 và v3 trên đủ 1800 frame: hình chỉ đổi rõ ở 14–17 s (DualQuote khung rộng hơn) và 24–29 s (PaperLineChart). Các đoạn khác chỉ lệch nhỏ do đổi crf. Âm thanh v3 chỉ khác v2 ở bốn cửa sổ của tiếng paper. Không có frame đen. Đứng yên lâu nhất 1,2 s ở 55,6–56,8 s, gần bằng v2 (1,13 s).
**Đã xem:** still 1080 PaperLineChart v3, sheet-v3-1, khung 720p ở 12,0 · 12,9 · 46,5 s. Đọc mã `wave1.tsx` và `type.tsx`.
**Chưa kiểm được:** sheet-v3-2 (chỉ dựa vào số đo diff, không thấy đổi hình ngoài 46–50 s, mà đoạn này đã xem bằng khung 46,5 s); zero-diff tập 1–2 (chỉ có lời khai của Anti); nghe thật bằng tai.

| # | P2 (T-EN28) | Kết quả | Bằng chứng |
|---|---|---|---|
| 1 | Cỡ chữ trục PaperLineChart | **Đã sửa** | Mã: số vạch và nhãn ngày 30 px, `yUnit` 28 px. Trên still (29,2 s) đọc rõ |
| 2 | "Collapse" đè đường | **Đã sửa** | 29,2–29,5 s: nhãn nằm bên phải chấm Sep 15, không chạm đoạn đường đi xuống và không chạm trục X |
| 3 | Peak lặp ngày | **Đã sửa** | Từ 26,8 s nhãn ghi "Peak: 100" |
| 4 | Nền ChapterCard đọc được chữ | **Đã sửa** | 46,5 s: `blur(18px)`. Chữ nền chỉ còn là mảng mờ, không đọc được dòng "CLARK STANLEY'S / Snake Oil Liniment" |
| 5 | Tiếng paper quá nhỏ | **Đã sửa (đã đo)** | Ở 1,1 · 30,1 · 56,8 · 57,8 s: đỉnh −13,3/−13,4 dBFS. Mức RMS dải 300 Hz–6 kHz là −24,3 dB, ngang tick ở DossierCard (−25,1) và DualQuote (−25,8), nhỏ hơn pop 26,8 s (−18,5). Năng lượng dải 0,5–4 kHz tăng khoảng 14 dB so với v2. Đỉnh v2 cũng khoảng −12 dBFS nhưng nằm ở dải trên 8 kHz, nên khó nghe |
| 6 | Mã hex trong `wave1.tsx` | **Đã sửa** | grep `#[0-9a-f]{6}` không ra dòng nào. Chỉ còn `"#fff"` (3 ký tự, ngoài tiêu chí) |
| 7 | DualQuote in đậm trước mốc | **Đã sửa** | Mã: `fw = cp > 0.01 ? 700 : 400`. Ở 12,0 s chưa có từ nào đậm. Ở 12,9 s "proof" mới đậm và đỏ cùng lúc. Khung 1620 px, không có dòng nào nhảy (sheet 14,5–17,5 s) |

## Lỗi mới
Không có P0/P1. Hai ghi chú nhỏ, chưa tính là lỗi: nhãn "Jul 26" và "Aug 16" trên trục X vẫn sát nhau, chỉ cách khoảng 10 px@1080. Tập 3 nên tránh hai mốc cách nhau dưới khoảng 25 ngày, hoặc bỏ bớt một nhãn. Mức −27 LUFS hợp lý cho bản demo chỉ có SFX.
