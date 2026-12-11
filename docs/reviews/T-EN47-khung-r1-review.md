**Không đạt (chưa render).** P0: 1 · P1: 26 · P2: 12. Chưa có bản trước của cảnh 14–62 để so.

- **Đã xem:** 7 tờ khung (171 khung), 18 khung phóng to, 8 ảnh gốc đo tọa độ, toàn bộ code cảnh 14–62, `timing.json`.
- **Chưa kiểm (để B7):** chuyển động, tiếng, nhịp thật. Quyền ảnh: Antigravity. Mốc phim đề xuất lấy mẫu 5–10 s một khung, phải xem lại khung thật.
- Đạt: số 1.081/12.000/219/503/$29M/$41M/"liquidated"/"our calculation" đúng; FORM không tô "earn"; không lộ `raw/reports/`; màu rút dần và trở lại đúng.
- File sửa: `src/episodes/EnEp04Sears.tsx` trừ khi ghi khác. Hộp `[x, y, rộng, cao]` là pixel ảnh gốc, đã đo.

## P0
| Giây | Cảnh | Lỗi | Sửa |
|---|---|---|---|
| 269.8–281 | 36 / S40 | Lời đọc "The customer's name was left off" nhưng ảnh **in chữ ký đọc được** ("… Linham/Lenham", x 640–1000, y 1795–1890), hiện rõ ở 280 s. Sai dữ kiện; shotlist ghi "bị che" là nhầm | **Claude quyết:** cắt câu đó khỏi `narration.wav` + `timing.json` (0đ, −1,9 s; dời giờ các dòng sau, phụ đề). Không cắt khung để giấu chữ ký |

## P1: tô/bật sai chữ (sửa số là xong)
| Giây | Cảnh | Lỗi | Sửa |
|---|---|---|---|
| 82.7 | 15 | "SAVED" mất đầu ngoài khung, tô lệch; gạch Cheyenne lệch trái | Highlight `[488,710,272,25]`; Underline `[746,742,112,20]`; máy cả hai đoạn CARLOAD `focus(680,830,640)` → `focus(670,820,600)` |
| 118.1 | 20 | Tô dính dòng "satisfied in dealing…" | `[902,1912,354,27]` |
| 122.8 | 20 | Tô lẹm "in building th" | `[545,1791,276,26]` |
| 160.3 / 167.6 | 25 | Thiếu "clothing,"; tô "er of ours… We" | `[1342,2473,700,25]` ; `[1450,2424,234,24]` |
| 187.7 | 28 | Popout cắt nửa hai dòng, chữ li ti, không đọc được. **Nặng nhất** | `box={[768,2199,990,27]} pad={4} viewRect={[700,1950,1150,647]}` |
| 192–203 | 29 | Gạch **xuyên qua chữ** 4 câu (như xóa bỏ); bút chì "___" vô hình, nằm lệch dòng trả lời | Underline Q1 `[180,868,605,26]`, Q4 `[180,988,310,24]`, Q5 `[180,1028,560,24]`, Q7 `[178,1380,375,24]`. `PencilFill`: left 590, top 1352, fontSize 44, chữ "?" hiện ở `cue("S31","fill")` |
| 209.1 | 30 | Tô dính tít phía trên | `[518,421,92,25]` |
| 212.9 | 30 | Tô lệch hai dòng | `[418,831,150,25]` |
| 216.1 | 30 | Lời "about equal to your rent" mà tô "$1,500 in cash… $4,500" | `[626,668,238,25]`; máy `focus(700,690,760)` → `focus(710,695,700)` |
| 263.4 | 35 | Tô dòng "Roebuck and Co., backed by…" | `[734,1308,304,32]`, máy `focus(960,1300,820)` |
| 272.5 / 278.2 | 36 | Tô "to know that…", tô nhầm "that if we were…"; mở đầu 266–269 chỉ thấy giấy trống | `[750,1661,244,22]`; ở `cue("S40","all")` hai hộp `[842,1724,162,21]` + `[380,1741,162,20]`. Máy: đầu `focus(720,1380,1300)`, cuối `focus(680,1740,720)` |
| 485.3 | 61 | Tô hai nửa dòng | `[1300,2199,456,27]`; máy cuối `focus(1400,2212,1000)` giữ |

## P1: hình và đồ họa
| Giây | Cảnh | Lỗi / nguyên nhân | Sửa |
|---|---|---|---|
| 100.5–104.5 | 18 | "Then the train came": phim tối đen, cảnh phố, **không có tàu** (`TRAIN from={420}`) | `from={12}` (tàu vào ga, sáng; khác đoạn hook 7,3 s) hoặc 488; `filter="grayscale(1) contrast(1.05) brightness(1.5)"` |
| 126.6–132.7 | 21 | Thẻ "rugs" nằm trên **bếp**; 5 thẻ xếp hàng trên đầu, không chỉ vào món nào (`SearsChip` tọa độ màn hình) | Chỉ dùng FISCHER, thẻ đặt trong `ImageCamera` (pixel ảnh, cỡ ~45%): 124.6 vào thư, Highlight `[877,1852,416,24]`; rugs `focus(880,640,640)` thẻ (880,660); furniture `focus(760,540,600)` (750,545); curtains `focus(300,900,600)` (160,850); wallpaper `focus(1080,330,600)` (1125,320); fixtures `focus(914,330,480)` (914,340). Mỗi lúc một thẻ. Nhãn: "1925 · The Puritan interiors" |
| 217.2–232 | 31 | `LoanClock`: thanh rỗng 2,5 s; trục "month 1 → 60 months" nhưng thanh là **dư nợ**, nên "5 years" rơi ở 65 %, trái với "60 months" ở 100 % | Trục ghi "$0" ↔ "$3,000"; bỏ nhãn chạy "5 years", thay bằng "after 5 years" dưới thanh ở `yearsAt`; thanh vẽ đầy từ giây 0 (số vẫn chờ `loanAt`) |
| 283.5–288 | 37 | **Hai phiếu đặt ngược:** SHIRT ORDER trên bìa nhà, HOUSE ORDER trên trang áo; đè chú thích; ảnh áo lệch trái do chú thích dài | "HOUSE ORDER" ở "mortgage", x=620 y=560; "SHIRT ORDER" ở "order", x=1280 y=560; caption "Sears catalog, shirts" |
| 290–297 | 38 | `ShirtHouse`: áo trượt 240 px để lộ dải giấy trắng như lỗi ghép; đứng hình 292,5–295,5 | Cho cắt một chiếc áo bay vào hộp thư, hoặc ảnh `scale(1.5)` rồi trượt 240 px không hở; bọc `Nudge at={cue("S42","loan")-s42}` |
| 304.4–309.2 | 40 | Nền đen gần trống 4,8 s, chỉ tít "Homes department" | Dựng sẵn 4 nhãn năm + rãnh ở 304,5 (chưa số), sáng hàng 1931 ở "thirty-one"; tít "Modern Homes sales" |
| 326–333 | 43 | `SpanBars`: thanh đen không nhãn, người xem không hiểu so với gì; đáy hai thanh lệch; đứng hình 3 s | Nhãn "THE 10 YEARS BEFORE" ở `moreAt` (lệnh cấm chỉ là **số nhà** của 10 năm, lời có "ten years"); nhãn đặt `absolute` dưới đáy chung; bọc `CardDrift` |
| 333.7–377 | 44–46, 49 | `HouseGrid`: cụm 1.081 **tràn trái 400 px và trên 166 px**, người xem thấy một phần; nhãn đè lên cụm; 12.000 ô "còn sáng" gần như giấy trắng nên mất ý công bằng; 219 và 503 **không thấy** (đỏ/nâu bị `Drain` 0,8 khử màu) | Thêm `translate` đưa tâm cụm về (960,480), hệ số `(zoom−1)/2.05` kẹp 0–1; nền `backgroundSize 11px`, ô vuông 9 px `#c9a25e` (1680×864/121 ≈ 12.000, đúng tỉ lệ). 219 → `#f4ead2` viền đậm; 503 → sọc trắng 4 px. `CountLabel` xuống y=820 khi zoom > 1,5 |
| 318–325 · 378–385 · 427–432 · 449–454 | 42, 50, 54, 56 | Đứng hình > 2 s: thẻ S46, `LandlordSplit`, `TypeCard`, `Estimate` không có chuyển động; thẻ S46 trống 1,8 s đầu | Bọc `CardDrift to={1.05}`; S46 hiện "to the stockholders" ở `cue("S46","watch")` |
| 391–412 | 51–52 | `PaperTrail`: "SEARS" và "Illustration" chạm/lọt mép trái (do `Nudge`); chữ 18–20 px không đọc được trên điện thoại, kể cả REPURCHASE CONTRACT | SEARS left 200 (dây x1 280), Illustration ra ngoài `Nudge`; tờ nợ rộng 620, chữ 30/44/32/34 px; dây `strokeWidth 8`, bỏ khỏi `Drain` để còn đỏ |
| 434–440 | 55 | "selling houses" trên **bãi bùn** (`BETTER from={110}`, `114`) | S61: `from={75}` (nhà đang dựng); `lendAt`: `from={246}` (nhà mẫu). Tránh 255–262 (biển giá vay) |
| 441.4–444.4 | 55 | `CoverShut` xoay 78° → **màn hình đen 3 s** | Bỏ xoay; thay bằng bìa `contain` thu nhỏ 1→0,8 và mờ còn 0,35; tag "c. 1940" |
| 461.5–468 | 58 | `Flashlight`: ảnh không phủ khung, lộ mép đen cứng trái/trên; gần đen 3 s | Kẹp `left=min(0,max(1920−w*show,left))`, `top` tương tự; nền `brightness(.32)`; quầng 380 px, bật ngay từ 0 rồi lia; `tx=700 ty=560` |
| 487–495 | 61 | `hideCaptions` S68–S70 xóa **9 s phụ đề** của lời không phải trích dẫn; trang còn 18 % gần đen 4 s | Đổi thành `[cue("S68","trust"), cue("S68","And")]`; `FadeAt` đích 0,4 |

## P2
12 điểm: 72.1 s giữ máy `focus(400,230,820)` thêm 0,7 s, tô `[30,100,690,190]` · 92.9 s nền câu hỏi quá tối · 104.5 s "40 cars" trắng trên kem, thêm nền tối và lia vào nhà kho `focus(700,760,1000)` · 143 s `perWord` 0.13 → 0.22 (chữ chạy trước lời) · 150 s ba thanh kệ như vệt che nhà · 174–184 s thêm đích máy thứ 3 · 254.5 s nền trống 0,8 s: hiện biên lai 1 ở "renting" · 386.8 s nhãn "Metropolitan Life" lộ trước lời 399.6: nhãn "New York (illustrative)" tới đó · 403–407 s khoảng 4,3 s: giật dây ở "quite" · 444 s `CoverFlip` thiếu `SourceTag` · 468.5 s giữ nhãn thêm 0,8 s, tag thêm "Rosemary Thornton, CC BY-SA" nếu sổ nguồn xác nhận · 497 s chữ hỏi đè nhà: nhà thấp xuống, bỏ lớp tối.

## Trả lời "Cần Claude quyết"
1. Q1–Q5 crop / Q7: cỡ khung đọc được; chỉ sửa vị trí gạch (bảng trên). Không tô "earn": đúng.
2. Nội thất Puritan: đã đo, xem cảnh 21. Bỏ trang Vallonia ở đây.
3. Hộp clothing / "for ever afterward": sai, đã cho số. **"75 per cent": đạt**, giữ.
4. KitBuild vùng Vallonia: đạt. $1,953 ở "two", "our calculation": đạt.
5. Cảnh 35 tô 3 dòng Plan 2: đồng ý. Cảnh 42 tách áo–nhà: đồng ý ý tưởng, sửa dải hở.
6. Cột 1930/1932 lên cùng số gần nhất, lưới là họa tiết, bỏ HOLC: đồng ý, lưới sửa về 11 px.
7. NYSE, hàng người, MetLife, nhãn CC BY-SA, phim 1935: giữ "(illustrative)", chờ Antigravity kiểm quyền trước khi render. Ảnh đời sau không ghi năm: đúng.
8. Hộp 7883: khớp dòng số trên nhãn ở khung 468.9; chưa soi full-res.

## Claude quyết (11/12)
- **P0 xong:** đã soi ảnh, thư có chữ ký. Cắt câu khỏi giọng, `timing.json`, `script-en.md` (−2,10 s từ 269,6 s; bản gốc ở `vo/goc/`). **Mọi giây sau 270 trong bảng trên phải trừ 2,1**; code dùng `cue()` nên tự khớp. Trang thư: không tô và không che chữ ký.
- Grok sửa hết P1 và P2. Phim: mở khung thật bằng `ffmpeg` trước khi chọn `from`.

## Vòng 2–3: ĐẠT

Đã xem đủ 171 khung vòng 2: P0/P1 hết. Claude tự sửa nốt cảnh 14, 15, 34, 62 (`sheet-khung-b3`). Đoạn phim tàu ở cảnh 15 mới xem trên phim gốc, chưa xem trong khung dựng (đóng gói treo do ổ đĩa gần đầy): soát ở B7. Tập 1–3 không đổi. **Được render** bản nháp v1; bản đăng chờ kiểm quyền ảnh mới (T-EN45 Phần A).
