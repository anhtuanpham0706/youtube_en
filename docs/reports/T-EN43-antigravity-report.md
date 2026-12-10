# Báo cáo T-EN43 (Antigravity)

- **Kết quả:** Xong · **Chi phí:** 0đ (không ảnh AI, cắt nền cục bộ bằng Apple Vision + Pillow)
- **Đầu ra:** `out/brand/Thumb-EP03-B1.png` (1011 KB), `Thumb-EP03-B2.png` (1210 KB), `Thumb-EP03-B3.png` (1345 KB), `out/brand/Thumb-EP03-B-compare.jpg` (1380×700 px, 320 KB); 3 ảnh cắt nền `public/brand/cutouts/{brinkley-loc-bain,goat-1922,radio-mic-1925}-cutout.png`. Không sửa bản cũ.

## Nguồn ảnh (100% Public Domain trước 1931)
- **Brinkley:** `brinkley/brinkley-portrait-loc-bain.jpg` (Bain News Service ~1920s, `LCCN2014711648`, PD).
- **Dê thật (B2, tải mới & đã ghi `sources.md`):** `context/goat-1922-loc-harris-ewing.jpg` — Harris & Ewing **1922**, LoC `LCCN2016891714` / `hec.42468`, Commons `File:Goat_LCCN2016891714.jpg` (`PD-Harris-Ewing`, `PD-old-70-1923`, No known restrictions; 3840×2974 px, tách sạch riêng con dê không dính người phía sau).
- **Micro (B3):** `radio/radio-microphone-1925-bain.jpg` (Bain 1925, `LCCN2014691626`, PD).
- **Nền tối nhiều lớp:** `ballot-1920-dpla.jpg` (B1, 1920), `kansas-state-glo-1925-nara.jpg` (B2, 1925), `us-map-eb1911.jpg` (B3, 1911). Nét viết tay `J. R. Brinkley` (B1) theo bộ nét `WriteIn.tsx`.

## Tự soát & đọc ở cỡ 120 px
- **`npx tsc --noEmit -p .`:** 0 lỗi. **Mỗi PNG < 2 MB** (1,0–1,3 MB). **Mép cắt nền:** sạch, không răng cưa/halo, giữ đủ tóc, kính tròn, sừng dê và lưới micro. **Góc phải dưới:** chừa trống sạch cho đồng hồ `10:35`.
- **Đọc ở 120×68 px (`Thumb-EP03-B-compare.jpg`):** Cả 3 bản đọc rõ chữ chính và nhận ra ngay mặt Brinkley đeo kính, nổi ngang và gọn chữ hơn 4 đối thủ (Oksenas, Markets of the Past). Riêng dòng viết tay `J. R. Brinkley` ở B1 và đầu micro ở B3 đọc rõ ở 320×180, còn ở 120 px nhận diện qua hình khối (thẻ phiếu có dấu X đỏ / vòng sóng đỏ).

## Bản mạnh nhất & lý do
- **Đề xuất mạnh nhất: `Thumb-EP03-B2` (`WHY HIM?` + con dê thật 1922).** Ở cả 320×180 lẫn 120×68 px, B2 tạo cú sốc thị giác tức thì trong 0,2 giây: con dê trắng có sừng bật hẳn trên nền bản đồ Kansas tối + mũi tên đỏ chỉ thẳng sang gương mặt bác sĩ nghiêm nghị + câu hỏi ngắn 2 chữ `WHY HIM?` (`HIM?` vàng). Không có chi tiết chữ nhỏ bị vỡ ở cỡ điện thoại, bổ sung hoàn hảo cho tiêu đề *"Why Kansas Almost Elected a Goat Gland Doctor"* mà không lặp chữ.
- **B1** đứng thứ nhì (đồng bộ khuôn với `EP02-W1`, mạnh góc "suýt đắc cử dù không có tên trên phiếu"); **B3** giàu khí chất radio nhưng góc nhìn rộng hơn tiêu đề.

## Cần Claude quyết & lệch task
- Chờ Claude soát tờ so `out/brand/Thumb-EP03-B-compare.jpg`, chọn bản chính gửi anh Tuấn và điền `publish.md` tập 3.
- Lệch so với task: không có.
