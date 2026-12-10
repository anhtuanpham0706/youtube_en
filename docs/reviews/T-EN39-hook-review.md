# Soát hook tập 3 (B7a): **Đạt có điều kiện**

**0 P0 · 8 P1 · 11 P2** · `en-ep03-hook-v1.mp4` (71,4 s, S01–S12) · bản đầu, chưa có bản trước để so.
**Được dựng tiếp cả tập.** Sửa 8 P1 ngay khi dựng, không cần render lại hook riêng; soát lại chúng ở bản cả tập. Cần Claude/anh Tuấn chốt: nguồn phim `wheats-worth` (P1-8).

## Đã xem / đo / chưa kiểm được
- **Đo:** 1920×1080, 30 fps, −14,6 LUFS, đỉnh −1,4 dBTP; bản điện thoại 1280×720, 11,8 MB. Không đoạn đứng hình > 1 s. Chuyển cảnh không phải cut khoảng 6/21 (29 %). 11 lần đổi cảnh trước 0:30 (chuẩn ≥ 6).
- **Xem:** tờ khung 2 hình/giây cho toàn đoạn, 12 khung đơn, 6 khung bản điện thoại; đối chiếu code với `timing.json`.
- **Chưa kiểm:** không nghe được (chỉ đo âm lượng, không đánh giá SFX/giọng). Năm thật và giấy phép phim `wheats-worth`. Không có `.srt` để soát; phụ đề cháy trong hình có xem.

## P1: phải sửa

| # | Mốc | Cảnh | Lỗi | Sửa |
|---|---|---|---|---|
| 1 | 0:00.00–0:00.23 | 1 | **7 khung đầu là bảng chữ phim câm "And everybody to greet the President"** nền đen. Khung đầu tiên của tập sai nội dung. Soát máy không bắt được | `FilmClip from={72.2}` → `72.6` trở lên; render thử khung 0 |
| 2 | 0:15.2–0:17.5 | 6a | Tít **"BLACK KLAN SOCIETY ALLEGED IN INDIANA"** rõ to giữa hình ~1,3 s; thẻ bung cũng dính mép cột bên ("B…IETY") | Ở cảnh này chỉ hiện cột 2: cắt thành `Clipping` trên `Desk`, hoặc khung nhìn hẹp + tối cột bên từ khung đầu. Thẻ bung: thu `box` ngang, bỏ ~30 px ảnh gốc mỗi bên, `pad` 16 → 0–4 |
| 3 | 0:14.1–0:14.8 | 5 | Mộc "DOESN'T COUNT" **đè lên chữ "Brinkly"**, cả hai khó đọc; chỉ rõ ~0,7 s trước khi slide. Đây là trò chính của câu | Mộc xuống vùng trống dưới dòng viết, hoặc lệch phải và nền kem đặc; bỏ `slide` sang cảnh 6 (dùng cut ở 15,18) |
| 4 | 0:57.8–1:02.3 | 12 | `KeywordStack` + máy lia **che mặt Minnie** ~4,5 s, đúng câu về bà | Đưa chữ sang phải (x ≈ 1240) hoặc xuống y ≈ 700; khung cuối giữ đủ hai mặt |
| 5 | 0:30.6; 0:59.5 | 10b, 12 | **Chữ trước lời:** phụ "came to Milford, Kansas" hiện 30,6 (lời 34,09, sớm 3,5 s); "STILL MARRIED" hiện 59,45 (lời "wasn't final" 60,8–61,2, sớm 1,4 s) | LowerThird `sub` → "Physician"-kiểu trung tính hoặc bỏ; "STILL MARRIED" mốc `cue("S11","wasn't")` |
| 6 | 0:17.5 → 0:47.9 | 6b, 8, 10d, 11 | **Cùng một ảnh chân dung 4 lần trong 30 s.** Bưu thiếp và Bain là một tấm (Pennell 1920), không phải "chân dung khác" như báo cáo | Cảnh 8: dùng ảnh 1921 đội mũ (cắt riêng Brinkley từ `brinkley-and-wife`) hoặc cận mắt thật sát từ `brinkley-portrait-1922` đặt dạng Print. Cảnh 10d: bỏ chân dung, dùng `brinkley-hospital-milford` khung rộng hoặc ảnh Milford. Giữ Bain ở 6b và 11 |
| 7 | 1:02.6–1:06.9 | 13a | **4,3 s không sự kiện hình** (chỉ đẩy máy), vượt 4 s | Thêm nhịp ở "patient" (65,80): cắt sang `brinkley-operating-room-1921` hoặc trang Flower sớm hơn |
| 8 | 0:27.8–0:29.0 | 9b | Nhãn **"1920s home film" sai**: đây là phim quảng bá hãng bột Wheatsworth, không phải phim gia đình; năm chưa có bằng chứng (mã archive.org có "19_36_01_01", có thể là mã giờ băng, có thể là 1936). Kênh hứa tư liệu trước 1931 | Đổi nhãn "Wheatsworth promotional film · Prelinger Archives (illustrative)"; kiểm năm/giấy phép trước khi dùng thêm ở cảnh 23, 34. Sửa cả mô tả trong `sources.md` dòng 96 |

## P2: nên sửa

| Mốc | Lỗi | Sửa |
|---|---|---|
| Mọi thẻ phiếu, bản đồ | Nhãn "Illustration" gần như không thấy, nhất là trên nền đen và cỡ điện thoại (có nhãn nhưng không đọc được) | Dùng kiểu `SourceTag` (nền đen, chữ kem) thay `CardLabel`. **Nên làm đầu tiên trong P2** vì lặp cả tập |
| 0:00–0:00.6, 0:30.6–0:32.5, 0:50.7–0:53.3 | `DateTag` hiện ô đỏ trống trước khi có chữ | Ẩn toàn bộ khi `f < at*FPS` |
| 1:09.3 | Highlight "ried" lệch xuống, trùm sang "years" dòng dưới | rect y 1158 → ~1135, soi lại bằng `en_grid.py` |
| 1:07–1:11 | Trang Flower lộ "father of a fine baby boy", "named Billy": lộ đoạn kết S14–S15 | Khung hẹp vào 3 dòng đầu hoặc làm mờ phần dưới |
| 0:42.8–0:47.8 | Phụ đề hiện sẵn "a hundred dollars" 5 s trước lời, thiếu dấu ngoặc đóng; `DossierCard` 7,3 s gần tĩnh, dòng "One writer put it plainly…" rỗng | Tách phụ đề ở "put it,"; bỏ dòng LATER ACCOUNT, vào `PullQuote` từ "writer" (45,9) |
| 0:35.7 | "POPULATION ~300" sớm 1,1 s | Mốc `about`/`three` |
| 0:34–0:38 | Bản đồ Kansas bè ngang ~25 % (tỉ lệ 2,45; thật ~1,95), Milford hơi lệch đông | Thay bằng bản đồ PD thật như T-EN39 đã đề nghị |
| 0:38–0:40.5 | "DOCTOR WANTED" đè mép ảnh, trông như lệnh truy nã; chú thích "Milford, Kansas" bị phụ đề che | Làm theo P1-6; nếu chữ là minh họa thì đặt riêng |
| 0:17.6 | "SEPT. 17, 1930" trên ảnh 1920: dễ hiểu là ngày chụp | "LICENSE REVOKED · SEPT. 17, 1930" |
| 0:24–0:25.6 | "Why?" chạm kính, gạch dưới ngắn hơn chữ | Chữ sang trái 40 px hoặc máy dừng ở 1640; gạch 400 px |
| 0:00.3–0:02.8 | Mở bằng khối người đen kịt sát máy; chưa hút mắt bằng tấm phiếu | Đoạn phim có mặt người; sáng hơn |

## Đạt
- Chữ viết tay lá phiếu: tự nhiên, nét và nhịp bút hợp lý, đọc tốt trên điện thoại; lá phiếu không giả làm phiếu thật.
- Mở đầu leo thang rõ, đủ giữ chân sau khi sửa P1-1, 2, 3. Số 180,000+, Highlight, mộc rơi đúng chữ. Không thấy sai số/ngày/tên so với `fact-check.md`.
