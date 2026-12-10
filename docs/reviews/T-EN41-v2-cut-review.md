# Soát hẹp tập 3 bản v2 (B8): **Không đạt: còn 1 P0 + 2 P1, sửa nhỏ**

**1 P0 · 2 P1 · 12 P2** (v1: 2 P0 · 13 P1 · 18 P2). **2/2 P0 và 13/13 P1 cũ đã hết trên hình**, trừ nhãn nguồn P0-2 còn sai tên nguồn (P1-2 dưới). Ba lỗi còn lại đều là ảnh/nhãn, sửa 3 cảnh, không đụng giọng.

## Đã xem / đo / chưa kiểm
- **Đo:** 1920×1080, 30 fps, 635,3 s, 19.058 khung như v1; −15,0 LUFS, đỉnh −1,3 dBTP; tiếng v2 so v1 lệch **0 ms** ở 11 điểm; hình lệch chỉ ở vùng đã sửa; không đoạn đứng ≥ 1,5 s. Đuôi tắt dần −25 → −63 dB. `.srt` giống hệt v1.
- **Xem:** 4 tờ khung + 60 khung đơn tại mọi P0/P1 cũ và vùng thay đổi; đối chiếu `timing.json`. Mở trang gốc Encyclopedia of Arkansas, Commons, archive.org.
- **Chưa kiểm:** không nghe được. Trang Commons của ảnh không đụng ở v2 chỉ mở được một phần.

## P0

| Mốc | Cảnh | Lỗi | Sửa |
|---|---|---|---|
| 0:00–0:02.7; 7:33–7:36 | 1a, S66 | **Ảnh "c. 1920s" thật ra chụp năm 1948** (Mrs. T. H. Fresdahl, 82 tuổi, Baltic, South Dakota; NARA 7583488). Nhãn sai sự thật, trái luật tư liệu trước 1931, và nay là **khung mở đầu tập**. Lỗi có từ v1, soát v1 không thấy và còn gợi ý dùng | Bỏ khỏi cả hai cảnh. 1a: bản đồ Kansas (cảnh 1b) chạy từ 0:00, giữ DateTag "NOVEMBER 1930". 7:33: giữ tờ tập viết tới 456,0. Sửa dòng 80 `sources.md` |

## P1

| # | Mốc | Cảnh | Lỗi | Sửa |
|---|---|---|---|---|
| 1 | 4:19.6–4:23.4 | 37b | **Phiếu mua báo dùng làm phiếu bầu.** Lời "Readers voted with coupons clipped from its pages", hình tô "Clip the coupon below" của phiếu **đặt mua dài hạn 4 đô**, chữ "Subscription" đọc rõ. Lỗi mới do v2 | Cùng trang, cột phải: `focus(2180, 1510, 1200)` (không lộ 256.827), tô "heavy ballot-" dòng y ≈ 1223 ở `coupons`; hoặc ở lại 37a. Ở 37a bỏ gạch "Belongs in Every Radio Home!" ở `favorite-station` |
| 2 | 9:28–9:38 | 72 | **Nhãn "per Encyclopedia of Arkansas" sai nguồn:** trang này chỉ viết "a number of civil suits", không có "more than a dozen" hay 1930–1941 (hai chi tiết đến từ Wikipedia). Nhãn do review v1 gợi ý, lỗi của người soát | Nhãn "Illustration · per later biographies". Chữ "SUED, 1930–1941" giữ được (đúng `fact-check.md` S52) |

## P2

| Mốc | Lỗi | Sửa |
|---|---|---|
| 10:02.3–10:05 | Lời "an **empty** line" thì bút đã viết tên; viết xong trước "wrote down" 1,3 s | `startAt` ở `wrote` (606,4), `writeDur` 1.6 (trước đó bút chờ trên dòng trống) |
| 10:03.8 | "NEARLY 200,000 VOTERS" đè mép tờ phiếu | Dời lên y 20 hoặc thẻ phiếu xuống |
| 8:00–8:07 | Dòng phụ biểu đồ "Brinkley… above 180,000" lộ 7 s trước lời 487,3 | Chỉ "Official count, 1930" cho tới 487,3 |
| 5:45–5:50 | Tô dư "that they had" và "no more satisfied patients" hiện trước "refused" | Bỏ rect thứ ba của `happy` |
| 6:16 | "BRINKLEY: FINISHED" chạm cằm Brinkley; Minnie chiếm nửa trái khi lời nói "the man" | y 590 → 800; crop hẹp sang phải |
| 2:39–2:43 | Chữ tự đặt "UNEXAMINED LISTENER" trên phong bì | Bỏ, để mặt sau phong bì trống |
| 3:07 | Tô lệch trái: "r Prescription 9", thiếu "4"; mép dưới popout cắt nửa dòng chữ | x +14; chiều cao box 178 → 160 |
| 5:01.2 | "CALLED TO WASHINGTON" sớm 1,5 s | Hiện ở `Washington` 302,7 |
| 0:10 | Phim Nhà Trắng vẫn thấy tường trắng và hàng cửa sổ | Crop xuống ~15 % |
| 5:38 | Biển chữ "L HIGHWAY" giữa khung (lễ ở San Francisco); nhãn đúng, nguồn PD đúng | Crop dưới biển; thêm "San Francisco" vào nhãn |
| 8:51 | Chấm Milford lọt giữa chữ "the voice" | Ẩn chấm khi chữ hiện |
| 9:20–9:27 | Dòng diễn giải và câu trích cùng kiểu chữ máy, nhãn "excerpt" | Dòng 1 đổi sang chữ serif; nhãn "Paraphrase and excerpt" |

Ghi thêm: FARMER nay dùng 5 cảnh (đổi lặp này lấy lặp khác), chấp nhận được.

## P0/P1 cũ, kiểm lại
- **Đạt:** lịch tháng 11 đúng thứ; bỏ COURT RECORD; không còn dấu trên Fishbein; NYT "35,000 and 50,000 / spoiled" đọc rõ trên phụ đề; tô đúng chữ ở 4:54, 7:41, 8:36; 4:55–5:04 có nhịp; phong bì theo lời; "10 years" không lộ trước; Canada không sớm; sổ kiện theo lời, đọc được; mổ 1921 có (illustrative); biểu đồ bỏ Tribune; ba khoảng trống đã lấp (5 trạm biên giới bật/tắt đúng lời).
- **Villa Acuña** (tên thời đó) đúng vị trí, không bị phụ đề đè. **LincolnH1915**: 1915, Prelinger, PD, khớp archive.org.
- Ngoặc kép phụ đề cháy đã đúng cặp. Không giật hay lệch ở chỗ ghép.

Ảnh lỗi: `docs/reviews/img/T-EN41-v2/0422-coupon.jpg`.
