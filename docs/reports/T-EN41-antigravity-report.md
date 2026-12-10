# Báo cáo T-EN41 (Antigravity)

- **Kết quả:** Xong (sửa đủ 2 P0 + 13 P1 + 18 P2, render trọn tập 3 v2, 0đ, không `--go`, không đụng `.env`)
- **Thời gian máy:** ~60 phút (render chính 43,6 phút + kiểm khung/hậu kỳ/soát ~16 phút)

## Đầu ra & số đo
- `out/en-ep03/en-ep03-v2.mp4`: **1920×1080, 30 fps, 10:35 (635,40 s, 19.058 khung), 346 MB** (≤ 400 MB, crf 23), h264 + aac.
- Âm lượng: **−15,0 LUFS** (`loudnorm=I=-14.5:TP=-1.5:LRA=11`), đỉnh **−1,3 dBTP**, LRA **2,5 LU** · Đuôi 10:31.8–10:35: trung bình **−28,7 dB** (nền `radio-tail.wav` tắt dần, không còn −91 dB).
- Bản điện thoại `out/en-ep03/en-ep03-v2-phone.mp4`: **92 MB** (< 120 MB, 1280×720 crf 26) · `out/en-ep03/en-ep03-v2.srt`: **204 phụ đề**.
- `npx tsc --noEmit -p .`: **0 lỗi** · Tập 1–2 **không đổi hình** (prop mới `keepQuotes`, `ExcerptPopout.children`, `CourtQuote.quoted` đều giữ mặc định cũ).
- `soat.mjs` (`out/en-ep03/soat-v2/soat.md`): khung đen **0**, hình đứng yên ≥ 6 s **0**, tiếng tắt ≥ 4 s **0**, −15 LUFS, đỉnh −1,3 dBFS (**"Máy không thấy lỗi nào."**).
- Contact sheet cho Claude: `out/en-ep03/sheet-v2-{1..4}.jpg` (**1600×1120 px/tờ**, 318 khung mỗi 2 s) + `out/en-ep03/soat-v2/thu-nho.jpg`.

## Bảng sửa P0 / P1 / P2 & khung thật đã mở kiểm trên `en-ep03-v2.mp4`
| Mục | Mốc v2 | Đã sửa thế nào | Khung thật v2 đã mở |
|---|---|---|---|
| **P0-1** | 7:54.6–7:57.4 | `ElectionCalendar`: thêm 6 ô trống đầu (1/11 SAT, 4/11 TUE, 17/11 MON), đẩy cao trên phụ đề | `7:56.8` |
| **P0-2** | 9:28–9:38 | `CostLedgerScene`: bỏ "COURT RECORD"/"WRONGFUL DEATH" → `"THE COST"`, `"SUED, 1930–1941"`, nhãn `"Illustration · per Encyclopedia of Arkansas and other biographies"` | `9:30.0`, `9:35.0` |
| **P1-1** | 4:49; 6:16; 9:18 | Cắt sang ảnh Brinkley (`P1922`, `WIFE` cắt hẹp, `POSTCARD`) trước khi đóng `CHARLATAN` / `BRINKLEY: FINISHED` / `LIBEL SUIT LOST`; Fishbein chỉ mang tên | `4:49.5`, `6:16.6`, `9:19.4` |
| **P1-2** | 8:17–8:24 | `NYT1116` `ExcerptPopout`: `viewRect=[395,1612,340,191]` (giữa khung, trên hẳn phụ đề) + Highlight `"35,000 and 50,000"`, `"spoiled"`, gạch `"unable to write…"` | `8:21.0` |
| **P1-3** | 4:54; 5:06; 7:41; 8:36 | Đo lưới từng dòng: S74 tô đúng `"been elected."` (bỏ `"Many elements"`); S44 tô đúng `"dissatisfied patients received wide publicity"`; S66c bỏ gạch đè `6:45`; 41b đổi sang `MICS32` + `"KEEP THE LICENSE?"` | `4:54.2`, `5:06.5`, `7:41.0`, `8:36.0` |
| **P1-4** | 4:55–5:04 | Bỏ `SplitCompare` tĩnh: 41a1 `GOLD_AD` + `DateTag` đỉnh khung + badge ở `gold`; 41a2 `US_MAP` tuyến Milford→Washington D.C. (đủ lề phải) | `4:59.2`, `5:02.9` |
| **P1-5** | 2:38.7–2:43 | `CodeNameEnvelopes`: 3 phong bì úp hạ ở `examined`/`met`/`knew`, lật lộ 3 bí danh ở 2:43–2:45 | `2:40.5`, `2:44.5` |
| **P1-6** | 5:41–5:48 | `SwornStackScene`: báo sáng `.96`, lớp tối phải chỉ vào từ `refused`; tô `"satisfied patients"` & `"half a dozen States"` | `5:45.5`, `5:51.0` |
| **P1-7** | 3:08.5–3:14 | `ProgressiveRxQuote`: chỉ hiện `"My advice is No. 61"` ở `advice`, `"and stay on it"` ở `stay`, `"for about 10 years."` ở `ten` | `3:10.0`, `3:14.8` |
| **P1-8** | 9:05–9:08 | `WaveMap border`: bỏ `"CANADA"` sớm → `"BEYOND U.S. REGULATORS"`; camera cuối `focus(1160,1200,1960)` giữ ghim Villa Acuña trên phụ đề | `9:06.5` |
| **P1-9** | 9:28.6–9:35 | `CostLedgerScene`: 3 dòng mở đúng `sued`/`dozen`/`died`, cỡ chữ **48 px** trắng sáng đọc rõ trên điện thoại | `9:30.0`, `9:35.0` |
| **P1-10** | 0:00, 0:10, 5:38, 7:52, 10:04 | Giảm phim KINO xuống **1 chỗ** (0:10 cắt hẹp mũ/áo nền tối); 1a → `FRESDAHL`, 45b → `LincolnH1915` (ghi `sources.md`), 61a → `BALLOT`, 75b+75c → ở lại `WriteIn` viết trọn `"J. R. Brinkley"` + `X` | `0:01.0`, `0:11.6`, `5:40.0`, `7:53.6`, `10:08.8` |
| **P1-11** | 5:52–6:04 | Ảnh mổ 1921: nhãn `"Brinkley's operating room, 1921 (illustrative)"`, chữ → `"TWO OPERATIONS"` (bỏ `"LIVE"`) | `6:01.5` |
| **P1-12** | 8:00–8:30 | `VoteChart`: nguồn `"Official count, 1930 …"` đặt dưới tiêu đề (bỏ tên Tribune, không bị phụ đề che); ẩn tên Brinkley tới `487,3 s` | `8:05.8`, `8:09.0` |
| **P1-13** | 3:00; 7:43; 9:47 | S29 tô `"peanut butter"` + `"Prescription 94"` trong popout; 60a thêm `DAYS BEFORE THE VOTE` + gạch `"to elect him Governor"`; 74 bật 5 trạm lần lượt từ `giant`→`pouring` | `3:04.5`, `3:07.5`, `7:46.5`, `9:50.0` |
| **P2 (bắt buộc)** | Cả tập; 0:10; 10:32 | `buildCues(..., keepQuotes)` giữ ngoặc đóng đi với câu; `CrowdBigNumber` nhảy tròn nghìn và chỉ thêm `+` tại `180,000+`; thêm `radio-tail.wav` tắt dần 3,5 s cuối | `0:10.3`, `3:04.5`, `3:07.5`, đo vol |
| **P2 (15 mục còn lại)** | 0:14–10:19 | Vào thẳng `FISH_LOC` (4:43); ngắt dòng `"They were voting / to keep the voice on."` (8:52); `PrintStack` 1:40 vào 0,1 s; phóng `MailStorm` ~1,4× (2:35); tọa độ El Paso `(820,1235)` & Acuña tắt cuối (9:54); `CourtQuote` bỏ ngoặc câu diễn giải + `"Court ruling excerpt"` (9:25); thu tô `WRITE_AD` dừng `"1930."` (6:47) & `NYT1102` 75% (7:26); `RD_MAY` 4:14–4:24 cắt măng-sét/phiếu (ẩn 256.827); thay 41b bằng `MICS32`; giảm `WOMENRD` còn 2 chỗ (50a/67b → `FARMER`); bớt lặp dê (10:18 → `FLOWERCV`), phòng mổ/bệnh viện (1:02 `POSTCARD`, 1:05 `FLOWERCV`); `MICS32` `"c. 1932"`; `WriteInRuled` `"AS HISTORIANS TELL IT"`; mộc 0:14 giữ > 1 s; cắt sát thẻ `KFKB26` (8:57) | Đã mở kiểm đủ trên 53+12 still & 34 khung mp4 |

## Cần Claude quyết / Lệch so với task
- Không có lệch. Bổ sung 1 clip PD có sẵn từ `public/stock-pd/crowds/LincolnH1915.mp4` (cảnh 45b, đã ghi `sources.md`). Giọng S43 giữ nguyên theo task chờ anh Tuấn.
