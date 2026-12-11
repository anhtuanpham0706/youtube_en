**Đạt có điều kiện: 0 P0, 2 P1, 7 P2.** Sửa 2 P1 (một dòng code + lọc tiếng) rồi dựng tiếp, không cần soát lại cả hook.

# B7a soát hook tập 4 (`en-ep04-hook-v1.mp4`, 68,6 s), 11/12/2026

- **Đo bằng máy:** 1920×1080, 30 fps, 2.059 khung; chênh lệch từng khung; âm lượng; mốc chữ theo `timing.json`. Bản phone 12,9 MB.
- **Đã xem:** tờ 1 s/khung, dải khung ở 4,9–6,9 · 8,9–11,9 · 25,8–29,8 · 32,8–34,8, và 12 khung lẻ.
- **Chưa kiểm:** chưa nghe bằng tai (giọng, mức hiệu ứng); chưa mở bản phone; 8 ảnh "chưa kiểm" quyền (việc của Antigravity).

## Số chính
- Đổi cảnh trong 30 s đầu: 11 (cần ≥ 10). Chuyển cảnh khác `cut`: khoảng 30 %. Một `flash`.
- Không khoảng nào > 4 s thiếu sự kiện hình. Đứng yên dài nhất: 1,2 s (thẻ chương, 29,0–30,2).
- Tối: 5,1–6,3 s (phim tàu) và 28,0–30,2 s (thẻ chương, cố ý).
- Dấu và số lên đúng chữ: BY MAIL, FOR RENT, SOLD, TAKEN BACK, 1908, $543, $1,979, LAND, FOUNDATION, LABOR, YOU.

## Lỗi

| Mốc | Cảnh | Lỗi | Mức | Đề xuất |
|---|---|---|---|---|
| Cả đoạn | Tiếng | −23,2 LUFS, đỉnh −5,2 dB (chuẩn −14 / ≤ −1). Không tăng thẳng được: +9 dB sẽ vỡ đỉnh | **P1** | `loudnorm=I=-14:TP=-1.5` hai lượt cho cả hai bản; giữ nguyên hình (`-c:v copy`) |
| 5,1–6,4 | 2 | Phim tàu gần đen (sáng trung bình 30/255), tàu đứng yên đúng lúc "It came by train" | **P1** | Dùng giây 10 của phim DT&I: tàu đang vào ga, trời sáng. `FilmClip from={10}`, `filter="grayscale(1) contrast(1.1) brightness(1.15)"`. Chú thích "seconds × 2" có vẻ sai (`from={90}` ra đúng cảnh giây 90); xuất 1 khung kiểm |
| 26,3–26,6; 33,2–33,6 | 7, 8c | Bàn trống khoảng 0,4 s trước khi bìa vào; vòng 1 là > 1 s | P2 | `at={-0.25}` cho `Print`, hoặc bỏ `slide` ở 8c |
| 9,7–10,6 | 3 | Vòng tròn rộng hơn khung hình, chỉ thấy hai vệt đỏ ở mép | P2 | Thu còn quanh "15 YEARS TO PAY", hoặc lùi máy `focus(300,390,900)` |
| 10,6–10,9 | 3b | "Stop Paying Rent" hiện trước lời 0,35 s do `slide` | P2 | Đổi sang `cut` tại "Stop" |
| 15,7 | 4 | Nhà giật **nhỏ lại** đúng chữ "business" (hai cảnh cùng khởi đầu s = 1,22) | P2 | Gộp một cảnh, hoặc cảnh sau bắt đầu từ s = 1,30 |
| 23,4–26,2 | 6b | Bốn nhà dính thành hai cặp, hở giữa; 3 s chỉ đẩy nhẹ | P2 | Chia đều x = 270/730/1190/1650, s ≈ 0,5; cho nhà ngả xám lần lượt từ "homes" |
| 28,03 | 7→8a | Bắt đầu tối khi chữ "table" vừa dứt; phụ đề còn treo trên nền đen; tên chương đứng yên 1,2 s | P2 | Dời `chap` +0,2 s, đẩy nhẹ tên chương |
| 49–52,6 | 11 | Một ảnh nhà, không điểm nhấn ở "boots" và "eighteen" | P2 | `DateTag` "1918" ở "eighteen" |

## Kết quả v2 (Claude)

Sửa cả 2 P1 (tiếng −14,1 LUFS / −1,4 dB; phim tàu đang vào ga) và P2 cảnh 3, 3b, 4, 6b, 7, 8c. `soat.mjs` v2: 0 lỗi. **Hook đạt, B7a xong.** Còn P2: thẻ chương, "1918" ở cảnh 11; làm ở B6b.
