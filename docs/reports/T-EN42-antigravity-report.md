# Báo cáo T-EN42 (Antigravity)

- **Kết quả:** Xong (kiểm 100% ảnh/phim v2 trên trang gốc, sửa 1 P0 + 2 P1 + 12 P2 + thay 3 ảnh PD xác thực, render trọn v3, 0đ, không `--go`, không đụng `.env`)
- **Thời gian máy:** ~55 phút (render chính 46,3 phút + kiểm khung/hậu kỳ/soát ~9 phút)

## Đầu ra & số đo
- `out/en-ep03/en-ep03-v3.mp4`: **1920×1080, 30 fps, 10:35 (635,40 s, 19.058 khung), 352 MB** (h264 + aac). Âm lượng **−15,0 LUFS**, đỉnh **−1,3 dBTP**, LRA **2,5 LU**; đuôi 10:31.8–10:35: **−28,7 dB**; lệch tiếng v3 so v2: **0,0 ms** tại 11 mốc (5–600 s).
- `out/en-ep03/en-ep03-v3-phone.mp4`: **93 MB** (720p crf 26) · `out/en-ep03/en-ep03-v3.srt`: **204 phụ đề** · `npx tsc --noEmit -p .`: **0 lỗi** · Tập 1–2 **không đổi hình** (`CourtQuote.quoted=false` & `FilmClip.crop.origin` đều tùy chọn mặc định giữ cũ).
- `soat.mjs` (`out/en-ep03/soat-v3/soat.md`): khung đen **0**, hình đứng yên ≥ 6 s **0**, tiếng tắt ≥ 4 s **0**, −15 LUFS, đỉnh −1,3 dBFS (**"Máy không thấy lỗi nào."**).
- Contact sheet cho Claude: `out/en-ep03/sheet-v3-{1..4}.jpg` (**1600×1120 px/tờ**, 318 khung mỗi 2 s) + `out/en-ep03/soat-v3/thu-nho.jpg`.

## Bảng sửa P0 / P1 / P2 & khung thật đã mở trên `en-ep03-v3.mp4`
| Mục | Mốc v3 | Đã sửa thế nào | Khung thật v3 đã mở |
|---|---|---|---|
| **P0** | 0:00–0:05; 7:28–7:36 | Gỡ `mrs-fresdahl-ballot` (1948) khỏi 1a & 59b; 1a chạy bản đồ Kansas GLO 1925 zoom động từ khung 0 + `NOVEMBER 1930`; 7:28–7:36 giữ `WriteInPractice` 4 dòng viết theo lời tới `456,06 s` | `0:00.0`, `0:01.2`, `0:03.6`, `7:34.5` |
| **P1-1** | 4:14–4:23.4 | 37a bỏ gạch `"Belongs in Every Radio Home!"`; 37b cắt cột phải `RD_MAY` (`focus(2175,1530,1280)`, ẩn `256,827`), tô `"heavy ballot-"` ở `coupons` + `"ing"` ở `clipped` | `4:19.2`, `4:22.8` |
| **P1-2** | 9:28–9:38 | `CostLedgerScene`: nhãn → `"Illustration · per later biographies"` (giữ `"SUED, 1930–1941"`) | `9:35.5` |
| **P2 (1–2)** | 10:02–10:08 | `WriteIn`: `startAt` tại `wrote` (`606,45 s`), `writeDur=1.6`, `checkAt=+1.7` (bút chờ trên dòng trống suốt `"empty line"`); `"NEARLY 200,000 VOTERS"` dời lên `y=20` (size 42) | `10:02.6`, `10:05.0`, `10:07.6` |
| **P2 (3–4)** | 8:00–8:08; 5:45–5:48 | `VoteChart`: chỉ `"Official count, 1930"` tới `487,8 s` mới hiện phụ đề Brinkley; `SwornStackScene`: bỏ rect 3, thu chặt 2 Highlight (hết lem `"that they had"`) | `8:02.5`, `8:06.0`, `8:08.5`, `5:45.5`, `5:47.5` |
| **P2 (5–6)** | 6:16; 2:39–2:43 | S56b cắt hẹp sang phải (`focus(875,620,480)`, loại Minnie), dời `"BRINKLEY: FINISHED"` `y=590→800`; `CodeNameEnvelopes` bỏ `"UNEXAMINED LISTENER"` (mặt sau trống) | `6:16.4`, `2:40.8` |
| **P2 (7–8)** | 3:07; 5:01–5:04 | S29 `ExcerptPopout`: `box` cao `178→160`, tô `"Prescription 94"` dịch `x=574,w=398` (đủ `94`, hết `r`); S45a2 `"CALLED TO WASHINGTON"` hiện đúng `Washington` (`302,72 s`) | `3:07.4`, `5:01.8`, `5:03.6` |
| **P2 (9–10)** | 0:10; 5:38 | `CrowdBigNumber` (`FILM_KINO`) crop xuống đáy (`scale 2.1, origin 50% 100%`, hết tường/cửa sổ); S50b (`LincolnH1915`) crop dưới biển (`scale 1.25, origin 50% 100%`) + thêm `"San Francisco"` | `0:10.8`, `5:40.2` |
| **P2 (11–12)** | 8:51; 9:20–9:27 | `WaveMap keep-voice` ẩn chấm đỏ Milford (`1-thOp`) khi chữ hiện; `CourtQuote` dòng 1 đổi serif nghiêng (không tô vàng), nhãn → `"Paraphrase and excerpt"` | `8:51.9`, `9:25.8` |

## Bảng kiểm năm & quyền mọi ảnh/phim v2→v3 (mở trực tiếp Commons API & Archive.org API)
| Tệp | Năm thật | Quyền | Nhãn v2 → v3 | Đúng/Sai | Link đã mở |
|---|---|---|---|---|---|
| `context/mrs-fresdahl-ballot.jpg` | **1948** (SD) | PD-USGov (NARA 7583488) | `c. 1920s` → **Bỏ (P0)** | **Sai năm** | `commons:File:Mrs_Fresdahl_and_her_ballot_(54090865225).jpg` |
| `people/alf-landon-portrait.jpg` | Không rõ | `PD-USGov` trần, thiếu nguồn | `c. 1930s` → **Thay LoC** | **Không rõ PD** | `commons:File:Alf_Landon.jpg` |
| `radio/radio-announcing-studio-1927.jpg` | 1927–1934 (FI) | `PD-Finland50` (Yle Helsinki) | `c. 1927` → **Thay LoC** | **Sai/không rõ PD Mỹ** | `commons:File:Radio_announcing_studio_1927-1934_(29392931841).jpg` |
| `radio/radio-studio-microphones-1932.jpg` | **1932** (FI) | `PD-Finland50` (Yle Helsinki) | `c. 1932` → **Thay LoC** | **Sau 1930/non-US** | `commons:File:Radio_studio_microphones_(29392933201).jpg` |
| `people/alf-landon-1936-loc.jpg` *(mới)* | 1936 (Topeka) | `PD-Harris-Ewing` (LoC) | `Gov. Alf Landon, 1936 · Harris & Ewing / LoC` | **Đúng** | `commons:File:Gov._Al_Landon_at_State_Cap._Library_LCCN2016887788.jpg` |
| `radio/radio-broadcasters-1929-loc.jpg` *(mới)* | 27/02/1929 (US) | LoC No known restrictions | `AT&T radio broadcasters, Feb. 1929 · LoC (illustrative)` | **Đúng** | `commons:File:T.D._Dutton_and_J.J._Boone,..._LCCN94509110.jpg` |
| `radio/radio-microphone-1925-bain.jpg` *(mới)* | 1925 (US) | `PD-Bain` (LoC) | `Broadcast microphone, 1925 · Bain / LoC (illustrative)` | **Đúng** | `commons:File:Kerns_%3F_in_front_of_microphone_LCCN2014691626.jpg` |
| `radio/farmer-crystal-radio-1922.jpg` | 1922 (US) | `PD-US` (*Complete Radio Book*) | `USDA` → **`The Complete Radio Book`** | **Sai nguồn→sửa** | `commons:File:Farmer_listening_to_crystal_radio.jpg` |
| `brinkley/brinkley-{hospital,postcard}-milford.jpg` | ~1921 (US) | NLM Flickr No known restr. | `c. 1920s` → **`Flower (c. 1921) / NLM`** | **Sửa nhãn/năm** | `commons:File:Brinkley_Hospital,_Milford,...` & `J.R._Brinkley,_M.D.,...` |
| `people/morris-fishbein-loc-harris-ewing.jpg` | ~1938 (US) | `PD-Harris-Ewing` (LoC) | Thêm `c. 1938` vào nhãn | **Đúng** | `commons:File:Morris_Fishbein_LCCN2016873804.jpg` |
| `people/harry-woodring-loc-harris-ewing.jpg` | 1939 (US) | `PD-Harris-Ewing` (LoC) | Thêm `1939` vào nhãn | **Đúng** | `commons:File:Harry_Woodring_LCCN2016875055.jpg` |
| `radio/women-listening-radio-1928-loc.jpg` | 1928 (US) | `PD-Harris-Ewing` (LoC) | `1928 · LoC (illustrative)` (sửa `sources.md` → Harris & Ewing) | **Đúng** | `commons:File:Women_listening_to_radio%3F_LCCN2016889033.jpg` |
| `brinkley/{wife,operating-room,toggenburg-goats}-1921.jpg`, `portrait-1922.jpg` | 1921–1922 | `PD-1923` (sách Flower 1921/22) | Đúng năm & sách | **Đúng** | `commons:File:Dr._and_Mrs._John_R._Brinkley.jpg` (+3 tệp Flower) |
| `brinkley/brinkley-portrait-loc-bain.jpg` | ~1920s (LoC) | `PD-Bain` / `PD-old-70-1923` | `Bain News Service / LoC` (không ghi năm sai) | **Đúng** | `commons:File:Dr._J.R._Brinkley_LCCN2014711648.jpg` |
| `brinkley/first-goat-gland-baby-1920.png` | 20/02/1920 | `PD-1923` (*Arizona Republican*) | `Feb. 20, 1920 · Wikimedia Commons` | **Đúng** | `commons:File:First_Goat-Gland_Baby.png` |
| `docs/brinkley-1930-writein-instructions.jpg`, `kfkb-gold-cup-ad-1930.jpg` | 30/10 & 08/1930 | `PD-US-no notice ad` / `PD-US-expired` | `Oct. 30, 1930` / `Aug. 1930` | **Đúng** | `commons:File:Instructions_for_voting...` & `KFKB_Gold_Cup_ad...` |
| `docs/kfkb-commerce-card-{1923,1926}.gif` | 20/09/23, 23/10/26 | `PD-USGov` (Dept. Commerce) | Đúng ngày & cơ quan | **Đúng** | `commons:File:KFKB_Commerce_Department_Owner_card_number_{1,2}_(front).gif` |
| `docs/kfkb-v-frc-1930-{cover,p12,p13,p165}.jpg` | 1930 (US) | PD-USGov & xuất bản 1930 | Đúng hồ sơ tòa D.C. Cir. 1930 | **Đúng** | `archive.org/details/dc_circ_1930_5240_kfkb_broad_assn_v_fed_radio_commn` |
| `docs/flower-1921-{title,billy}-page.jpg` | c. 1921 | `NOT_IN_COPYRIGHT` (IA) | `Flower (1921)` | **Đúng** | `archive.org/details/goatglandtranspl00flow` |
| `brinkley/radio-digest-1930-introducing-brinkley.jpg`, `docs/radio-digest-may1930-gold-cup.jpg` | 05–10/1930 | `NOT_IN_COPYRIGHT` (IA) | `Radio Digest, 1930 / May 1930` | **Đúng** | `archive.org/details/radiodigest193025radi` |
| `newspapers/{us-daily-06-14,chicago-tribune-09-18,nyt-11-02,nyt-11-16}.jpg` | 06–11/1930 | PD (báo Mỹ xuất bản 1930) | Đúng tên báo & ngày | **Đúng** | `archive.org/details/{sim_united-states-daily_1930-06-14_5_88,per_chicago-...,sim_new-york-times_...}` |
| `radio/benwood-radio-studio-1922.jpg` | 09/02/1922 | `PD-US-expired` (*St. Louis Star*) | `Radio studio, 1922 (illustrative)` | **Đúng** | `commons:File:Benwood_Company_radio_studio_-10February1922.jpg` |
| `context/{adams-drug-store-1915,american-medicine-co-1920,ballot-1920-dpla,del-rio-texas-1910-1930}.jpg` | 1915, 1920, 1920, c. 1910–30 | `PD-old-100`, `PD-1923`, `NoC-US`, Flickr no known restr. | Đúng năm & nguồn | **Đúng** | `commons:File:{Adams_Drug_Store_1915...,1920_-_American...,1920_Democratic...,Del_Rio,_Texas...}` |
| `maps/kansas-state-glo-1925-nara.jpg`, `maps/us-map-eb1911.jpg` | 1925, 1911 | `PD-USGov-BLM` (NARA 7369110), `PD-Britannica` | Đúng năm & nguồn | **Đúng** | `commons:File:Map_of_Kansas_Showing_Railroad_Land_Grants...` & `EB1911_United_States.jpg` |
| `film/{radio-communication-1924-nara,harvesting-wheat-1921-nara,kinograms-newsreel-1924}.mp4`, `LincolnH1915.mp4` | 1924, 1921, 1924, 1915 | NARA Ford (pre-1931) / CC Public Domain Mark | Đúng năm; `LincolnH1915` thêm `"San Francisco"` | **Đúng** | `archive.org/details/{fc-fc-536,fc-fc-2025,Kinogram1924,LincolnH1915}` |

## Cần Claude quyết / Lệch so với task
- Không có lệch. Thay 3 ảnh (Landon, 2 ảnh phòng thu/micro Yle Phần Lan) bằng 3 ảnh LoC Mỹ đã xác thực PD (`sources.md` đã cập nhật, lặp ≤ 1 lần/phần). Giọng S43 giữ nguyên chờ anh Tuấn.
