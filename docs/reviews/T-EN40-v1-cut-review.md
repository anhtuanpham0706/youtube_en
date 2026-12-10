# Soát cả tập 3 bản v1 (B7): **Không đạt, sửa nhỏ rồi soát lại vùng sửa**

**2 P0 · 13 P1 · 18 P2** · `en-ep03-v1.mp4` (10:35). So với hook T-EN39: **8/8 P1 cũ đã hết thật** (xem bằng mắt, không dựa báo cáo). Lỗi dưới đây đều ở phần mới; không cần dựng lại cấu trúc, không cần đọc lại giọng.

## Đã xem / đo / chưa kiểm được
- **Đo:** 1920×1080, 30 fps, 635,3 s; −15,0 LUFS, đỉnh −1,3 dBTP; bản điện thoại 97 MB. Không khung đen/đứng hình lỗi; không cảnh > 20 s; `.srt` 204 câu, không chồng mốc. Độ lệch khung 5 hình/giây, đối chiếu `cue()` với `timing.json`.
- **Xem:** 4 tờ khung 2 s/hình toàn tập + khoảng 75 khung đơn ở chỗ nghi; mã cảnh; đối chiếu `fact-check.md`, `sources.md`, 2 bản đồ gốc.
- **Chưa kiểm:** không nghe được (giọng, nhạc, SFX). Không mở lại từng trang báo gốc đã đạt ở fact-check. `soat.mjs` báo "không lỗi" không bắt được P0/P1 nào dưới đây.

## P0

| # | Mốc | Cảnh | Lỗi | Sửa |
|---|---|---|---|---|
| 1 | 7:54.6–7:57.4 | 61b | **Lịch tháng 11/1930 sai thứ:** ngày 1 nằm cột SUN, bầu cử 4/11 thành thứ Tư. Thật: 1/11 thứ Bảy, 4/11 **thứ Ba**, 17/11 thứ Hai | `ElectionCalendar`: thêm 6 ô trống đầu (4 hàng: –,–,–,–,–,–,1 / 2–8 / 9–15 / 16–22) |
| 2 | 9:28–9:38 | 72 | **Ghi sai nguồn:** "THE UNCOUNTED COST · **COURT RECORD**". `fact-check.md` S52: số vụ kiện chỉ từ nguồn thứ cấp, không có hồ sơ tòa; "wrongful death" cũng không có trong hồ sơ | Dòng đầu chỉ "THE COST"; hàng 1 "SUED, 1930–1941"; nhãn "per Encyclopedia of Arkansas and other biographies" (sửa cùng P1-9) |

## P1

| # | Mốc | Cảnh | Lỗi | Sửa |
|---|---|---|---|---|
| 1 | 4:49; 6:16; 9:18 | 39c, 49, 71a | **Dấu đóng lên nhầm người:** "CHARLATAN", "FINISHED", "LIBEL SUIT LOST" đóng trên ảnh **Fishbein**. Người xem hiểu Fishbein là lang băm và thua kiện (ngược sự thật) | Ở "Brinkley was a"/"finished"/"lost" cắt sang Brinkley (P1922 hoặc WIFE cắt hẹp) rồi mới đóng dấu; Fishbein chỉ mang tên |
| 2 | 8:17–8:24 | 64 | **Phụ đề che gần hết câu NYT "35,000 and 50,000 ballots were spoiled"**, chữ đắt nhất tập; 6,5 s sau khi bung không có gì mới | Đổi `viewRect` để dòng bung ở giữa khung (tâm y ≈ 1705 → khung bắt đầu y ≈ 1615); Highlight "35,000 and 50,000" ở `thirty-five` (497,3), "spoiled" ở 499,7 |
| 3 | 8:36–8:37; 4:54; 7:41; 5:05–5:08 | 66, 40, 59c, 41b | **Gạch/tô sai chữ:** 8:36 tô "Many elements" (phải là "been elected", ngay dòng trên); 4:54 gạch ngang chữ, trúng dòng State Board (phải là "dissatisfied patients received wide publicity"); 7:41 gạch xuyên "6:45 in the morning"; 5:06 tô "The United States Daily also states as follows", không liên quan lời | 66: rect 3 y 1754 → ~1742. 40: đo lại theo dòng trên ~25 px. 59c: bỏ gạch (Highlight đã đủ) hoặc lên 1 dòng. 41b: bỏ tô này; tô "probationary license, on condition that Dr. Brinkley cease…" hoặc đổi sang ảnh phòng thu + chữ "KEEP THE LICENSE?" |
| 4 | 4:55.5–5:04 | 41a | Hai trang giấy **đứng ~8,6 s không sự kiện**, nhãn "MAY 1930…" nằm **dưới phụ đề, không đọc được**. Trang phải (tr. 3) kể biểu quyết tháng 6, không phải cảnh gọi lên Washington | Nhãn lên đỉnh khung; nửa trái vào ở `gold` (298,7), nửa phải ở `Washington` (302,7). Hoặc 41a chỉ quảng cáo cúp, cắt ở `KFKB` (301,2) |
| 5 | 2:38.7–2:43.0 | 26 | **Bàn trống 4,3 s** ("He never examined them. He never met them. He knew them…") | Ba phong bì úp vào lúc `examined` 159,2 · `met` 160,6 · `knew` 161,5; lật lộ tên ở 163,0/164,3/164,8 |
| 6 | 5:41–5:48 | 46 | **~7 s nền báo tối, không sự kiện**, phải khung đen trống | Sáng lên (.72 → ~.95, lớp tối phải chỉ từ 5:48); Highlight "half a dozen states" ở 344,5; chấm/ảnh bệnh nhân ở `happy` |
| 7 | 3:08.5–3:14 | 29 | Câu "My advice is No. 61… **10 years**" hiện trọn từ đầu cảnh; lời tới 3:10.8, "ten years" 3:14.1: **lộ trước 2,3–5,6 s**, mất cú chốt | Hiện ở `advice` (191,2), phần "for about 10 years" ở `ten` (194,1) |
| 8 | 9:05–9:08 | 69a | "REPORTEDLY HEARD IN CANADA" hiện 9:06.2, lời "Canada" 9:10.6: **sớm 4,4 s** và lặp ở 69b. Ghim "Villa Acuña, MX" bị phụ đề đè | Bỏ ở 69a, giữ ở 69b; khung cuối 69a `focus(1160, 1080, 2000)` để ghim ở y < 700 |
| 9 | 9:28.6–9:33 | 72 | "WRONGFUL DEATH LAWSUITS" hiện 9:28.6, lời "sued" 9:32.4: **sớm ~4 s**; chữ 22–28 px mảnh, xám trên đen, **không đọc được ở điện thoại** | Hàng 1 ở `sued` (572,4), hàng 2 ở `dozen`, hàng 3 ở `died`; chữ ≥ 44 px, sáng hơn |
| 10 | 0:00, 0:10, 5:38, 7:52, 10:04 | 1, 4, 45b, 61a, 75c | Đám đông là **trước Nhà Trắng** (khách "greet the President"), nhận ra ngay; dùng **5 lần** làm cử tri Kansas, kể cả "Kansas voted" và "stood there". Nhãn (illustrative) không cứu được ở khung mở đầu | Giữ tối đa 1–2 lần, cắt hẹp vào mũ/lưng người, bỏ mặt nhà. 1: ảnh `mrs-fresdahl`; 61a: thùng phiếu/`BALLOT`; 75c: ở lại **WriteIn** cho viết hết tên (hiện cắt ở "J. R. Br") |
| 11 | 5:52–6:04 | 47 | Ảnh 1921 + chữ "TWO OPERATIONS · **LIVE**" đọc như ảnh ca mổ 1930 trước Hội đồng; không có (illustrative) | Nhãn "Brinkley's operating room, 1921 (illustrative)"; chữ → "TWO OPERATIONS" |
| 12 | 8:00–8:30 | 62–65 | Biểu đồ ghi nguồn **Chicago Tribune 18/11** nhưng số 217,171/216,920 không phải của Tribune (trang ấy in 217.201/216.885). Dòng nguồn cũng bị phụ đề che | "Vote totals as later published; spoiled-ballot estimate: NYT, Nov. 16, 1930", đặt dưới tiêu đề. Hiện tên "J. R. Brinkley/WRITE-IN ONLY" chỉ từ 487,3 |
| 13 | 3:00–3:07; 7:42.6–7:47.9; 9:47–9:52 | 28, 60a, 74 | **Ba khoảng > 4 s khác:** 6,8 s thẻ "wormy" đứng; 5,3 s mẩu quảng cáo chờ "version"; ~5 s bản đồ biên giới chỉ có vòng sóng mờ | 28: tô "peanut butter" ở 183,5, "94" ở 187,0. 60a: gạch "to elect him Governor" ở `vote` 465,1 hoặc thẻ "DAYS BEFORE THE VOTE" ở 464,1. 74: chấm bật lần lượt từ `giant` 588,1 tới `pouring` 590,6 |

## P2

| Mốc | Lỗi | Sửa |
|---|---|---|
| Cả tập | **Phụ đề cháy rơi/lệch dấu ngoặc kép:** `" His answer?`, `" The subject?`, `"an unsound … procedure.` (mất ngoặc đóng). Làm đầu tiên vì lặp | Sửa bộ tách câu: ngoặc đóng đi với câu trước |
| 4:41.5–4:45 | Fishbein 1929 là dải báo bé trên nền xanh, không đọc được, không thấy mặt, chân bị phụ đề đè | Vào thẳng ảnh LoC, LowerThird ở đó |
| 10:31.8–10:35 | 3,5 s cuối **im tuyệt đối** (−91 dB); chữ giữ đủ, hình không cụt nhưng tiếng cụt | Tiếng nền/nhiễu radio nhỏ tắt dần 3 s |
| 8:50–8:52 | Câu luận điểm vỡ dòng, chữ "on." một mình | Cỡ 88 → 76 hoặc ngắt "They were voting / to keep the voice on." |
| 1:40.0–1:41.3 | Bàn trống 1,3 s | Ảnh 1 vào ở 0,1 s |
| 2:30–2:38 | MailStorm nhỏ, nhiều khoảng trống; đơn số chỉ ló ở "take" | Phóng đồ họa ~1,5 lần |
| 9:53–9:55 | Trạm tắt cuối nằm ở Reynosa; trạm cuối thật là XERF (Ciudad Acuña). Chấm El Paso lệch ~85 px | Cho chấm (1090,1412) tắt cuối; chấm 1 → (825,1235) |
| 9:20–9:27 | Thẻ tòa: "charlatan and a quack" trong ngoặc kép khác bản ghi trong fact-check ("charlatan and quack"); nhãn "transcribed" nhưng chỉ có trích đoạn | Đối chiếu nguyên văn, nếu chưa thì bỏ ngoặc dòng 1 |
| 0:10.6–0:11.6 | Số chạy "155,410+", "179,820+" trước khi tới 180,000+ (đích đúng, nhưng dấu + trên số lẻ là sai) | Hiện thẳng 180,000+ hoặc chỉ thêm "+" khi dừng |
| 6:40–6:47 | Tô lan sang "His simple advice for the" | Thu rect cuối, dừng ở "1930." |
| 7:24–7:27 | Tô lan sang "mass meetings" và "more than 20 per cent" | Thu rect |
| 4:14–4:24 | "256,827" lộ sẵn trên hai trang tạp chí, lời tới 4:27 | Khung 37b vào phần phiếu cắt/tiêu đề |
| 5:08–5:12 | Ba trang chữ liền nhau 4:50–5:15 (NYT, tr. 3, tr. 165), đoạn dày giấy nhất tập | Thay 41b bằng ảnh (xem P1-3) |
| 0:29, 4:00, 6:18, 8:44 | "Kitchen" nhưng hình là phòng khách sang, ghế bành; dùng 4 lần | Giữ 2 lần; chỗ khác dùng FARMER |
| 0:19, 1:11, 1:30, 8:38, 10:18; phòng mổ 5 lần; bệnh viện 4 lần (3 lần ở 0:38–2:09) | Lặp ảnh gần cùng khung | Bỏ dê ở 1:11 hoặc 10:18; bỏ phòng mổ 1:05 |
| 7:05–7:08 | Nhãn "c. 1930" trong khi `sources.md` ghi ~1932 | "c. 1932" |
| 7:48–7:52 | "ATTORNEY GENERAL'S RULING" viết như văn bản, 4 cách viết sai là tự đặt | "As historians tell it"; giữ Illustration |
| 0:14.4–0:15.2; 8:57 | Mộc "DOESN'T COUNT" chỉ rõ ~0,7 s; thẻ KFKB 1926 gần như trắng | Thêm 0,3 s; thẻ 1926 thu nhỏ/cắt vào dòng chữ |

## Đạt
- **8 P1 hook:** khung đầu sạch; tít KLAN đã cắt; mộc không đè tên; mặt Minnie trống; chữ 10b/12 đúng lời; chân dung không còn lặp 4 lần; 13a có nhịp; `wheats-worth` đã bỏ.
- **Số phiếu Brinkley** chỉ "180,000+", "under 34,000", "35,000–50,000 (estimate)". Câu kết luận chỉ hiện ở "turn".
- **Bản đồ** đúng vùng, ghim Milford đúng chỗ trên bản GLO 1925. Nhãn Illustration/(illustrative) có ở mọi đồ họa và phim (trừ P1-11).
- Không giả trang tài liệu; không tên kênh; không nhắc tập sau. Ảnh nhỏ đặt Print, không phóng mờ. Trích dẫn Flower, tr. 12, 13, 165, quảng cáo "prophet" khớp.
- S81–S82 giọng hình nghiêm, không dấu/hiệu ứng vui.

Ảnh lỗi: `docs/reviews/img/T-EN40-v1/p0-p1.jpg` (7:56 lịch · 9:33 sổ kiện · 8:20 phụ đề che · 8:37 tô sai · 4:49, 9:19 dấu trên Fishbein).
