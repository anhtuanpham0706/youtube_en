# Shotlist tập 1 (bản v5)

- **Người viết:** Claude Code, 02/12/2026.
- **Dựa trên:**
  - `script-en.md` v3 (109 câu, **số câu mới**; bảng số cũ → mới ở `id-map-v3.json`);
  - code v4 `src/episodes/EnEp01Miller.tsx`;
  - contact sheet `out/en-ep01/extra-sheet-*.jpg`;
  - `sources.md` mục 4.
- **Người dựng:** Antigravity (T-EN08), theo `.agents/skills/style-archival-crowd-doc/SKILL.md`.
- **Cách đọc file này:**
  - Mọi cảnh **không ghi trong bảng thì giữ như v4**, chỉ đổi số câu theo `id-map-v3.json`. Ví dụ `cue("S45","Wall")` ở v4 thành `cue("S43","Wall")`.
  - Bảng dưới chỉ liệt kê cảnh **mới / đổi / bỏ**.
- **Luật nhắc:**
  - Một sự kiện hình mỗi 2–4 s, dài nhất 5 s.
  - Một ảnh ≤ 8 s trừ khi máy đi ≥ 3 đích.
  - Không lặp ảnh, trừ khi gọi lại một cảnh trước (callback).
  - Chuyển cảnh không phải `cut` ≤ 40 %.
  - Không tên kênh, không "next week".
  - Mỗi phần ≥ 2 hình không phải trang chữ.
- **Mục tiêu trang chữ:** ≤ 50 % thời lượng (v4 là khoảng 67 %). Anti đo lại sau khi dựng và ghi vào báo cáo.

## Tư liệu T-EN07: dùng và không dùng

| File | Quyết định | Lý do |
|---|---|---|
| `film/1901-what-happened-1901.mp4` | **Dùng** (cold open) | Phố New York 1901, có xe ngựa, người đi bộ |
| `extra/p2-ny-herald-crowd-1890.jpg` | **Dùng** (S03) | Đám đông đêm chen trước tòa báo |
| `extra/p0-bank-run-poster.jpg` | **Dùng** (S06) | Đám đông trên bậc thềm. Nhãn: "Theatre poster, *The War of Wealth*, 1896 · Library of Congress (illustration)" |
| `extra/p1-edison-stock-ticker.jpg` | **Dùng** (S09) | Máy ticker |
| `extra/p1-10dollar-1880-note.jpg` | **Dùng** (S13) | Chỉ lấy mặt trước (nửa trên ảnh) |
| `extra/p3-brooklyn-map-nypl.jpg` | **Dùng** (S25) | Bản đồ có Floyd Street |
| `extra/p4-broad-street-manhattan.jpg` | **Dùng** (S43) | Khu Wall Street khoảng 1900 |
| `extra/p5-nypd-policemen-c1900.jpg` | **Dùng** (S67) | |
| `extra/p6-criminal-courts-nyc.jpg` | **Dùng** (S88) | Tòa Hình sự New York, nơi xử năm 1903 |
| `extra/p8-ponzi-1920-photo.jpg` | **Dùng** (S100) | Ảnh nhỏ 600×360: đặt khung trong, không phóng toàn màn hình |
| `extra/p8-dont-be-ponzied-1920.jpg` | **Dùng** (S106) | |
| `extra/p0-brooklyn-talman-street.jpg` | **Không** | Trong ảnh có ô tô, không phải khoảng 1900 |
| `extra/p1-christian-endeavor-1899.jpg` | **Không** | Tranh Kinh Thánh, không liên quan |
| `extra/p5-montreal-st-james-c1900.jpg` | **Không** | Ảnh lụt 1886 (người chèo thuyền trên phố), dễ hiểu sai |
| `extra/p6-racetrack-thoroughbred-1905.jpg` | **Không** | **Ghi sai nội dung:** ảnh chân dung một người đàn ông, không phải trường đua. Sửa dòng này trong `sources.md` |
| `extra/p3-nyc-post-office-nara.jpg`, `p4-wall-street-nara.jpg`, `p2-ledger-page-19c.jpg`, `p7-*`, `p5-nypd-mounted-1900.jpg` | Không | Thừa, hoặc sai thời điểm |
| Các phim 1901-csmha, 1903 yacht, 1904 nobleman | Không | Buffalo, mờ, hoặc không hợp |

## Cảnh mới / đổi

| Cảnh | Câu | Hình | Máy đi tới | Dấu / chữ trên màn hình | Chữ mốc | Chuyển vào | Ghi chú |
|---|---|---|---|---|---|---|---|
| C1 | S01 (tới "Ponzi") | `FilmClip` phim 1901 | Đoạn phố đông người, tốc độ ≈ 0,8× cho tự nhiên | `DateTag` "NEW YORK · 1901" | đầu S01 | — | Nhãn "Edison film, 1901 (illustration)" |
| C2 | S01 "Ponzi" → "ten" | `loc-bain-1915-ponzi.jpg` | Mặt Ponzi | Lower "Charles Ponzi" / "photographed in 1915" | S01 "Ponzi" | flash | Khoảng 1,5 s |
| C3 | S01 "ten" → hết S01 | `FilmClip` phim 1901 (đoạn khác) | | `KeywordStack` "10%" / "EVERY WEEK" | S01 "ten", S01 "week" | cut | |
| C4 | S02 | `train/p131` | `o_fridays` → `o_stoop` | Highlight, rồi `Circle` ở "stoop", sfx thud | S02 "Friday", S02 "stoop" | whip | `DateTag` "BROOKLYN · 1899" ở S02 "eighteen" |
| C5 | S03 | `p2-ny-herald-crowd-1890.jpg` | Đẩy chậm vào đám đông | — | đầu S03 | cut | Nhãn "New York crowd, 1890 · engraving (illustration)" |
| C6 | S04 | `train/p131` | `o_floor` → `o_knee` | Highlight | S04 "cash", S04 "knees" | cut | Cùng trang C4: được, vì là một mạch |
| C7 | S05 | `col` rồi `p127` | Như v4 (cảnh `col_520`, `n_520`) | Box "520" | S05 "five", S05 "Five" (lần 2) | cut | Gộp 2 cảnh v4 |
| C8 | S06 | `p0-bank-run-poster.jpg` | Đi từ cửa ngân hàng sang đám đông | `KeywordStack` "NOT GENIUS" / "A CROWD" | S06 "genius", S06 "crowd" | slide | |
| C9 | S07 | `ThesisCard` sửa | | Bỏ dòng tên kênh và dòng "first". Chữ to: "Who ended up with the money?" Nền: `train/p137` vùng `SLIPS`, mờ mạnh (blur ≥ 12 px), không đọc được tên | S07 "money", S07 "who" | dip | Không lộ tên Ammon |
| — | S08 | `p128` | Như v4 nhưng **bỏ** mark `p1_unfit` (cụm này đã cắt) | Lower "William F. Miller" | S08 "sick" | | Chapter ONE ở đầu S08 |
| D1 | S09 "habit" → "nobody" | `p1-edison-stock-ticker.jpg` | Đẩy vào bánh xe ticker | — | S09 "bucket" | cut | Nhãn "Edison stock ticker · Smithsonian (illustration)" |
| D2 | S09 "nobody" → hết S09 | `BucketShopCard` | | tBroker = S09 "bucket", tShop = S09 "nobody", tBet = S09 "bet" | | cut | |
| D3 | S13 "ten" → "receipt" | `p1-10dollar-1880-note.jpg` (nửa trên) | Đi ngang tờ tiền | — | S13 "ten" | cut | Nhãn "U.S. $10 note, 1880 · Smithsonian (illustration)" |
| D4 | S15–S18 | `MoneyMachine` | | Chỉ các pha title/first/real/where/next/friends | như v4, đổi số câu | slide | Kết thúc ở cuối S18 |
| D5 | S19 (Q1) | `QuestionCard` (mới) | | Chữ to: "How many Mondays would you wait?" + biểu tượng bình luận | S19 "how" | dip | Ẩn phụ đề dưới khi thẻ hiện |
| D6 | S20–S23 | `MoneyFlow` (mới, nhãn "Illustration") | | 1 người gửi $10 → mũi tên $1/tuần về người cũ lấy từ người mới; hàng người dài ra; "$1,000 a week · just to stand still"; "NOT the stock market → the line at the door"; hàng dài thêm ở "longer" | S21 "dollar", S21 "thousand", S21 "still", S22 "stock", S22 "line", S23 "longer" | cut | Thay pha arith của `MoneyMachine` v4 |
| E1 | S25 "Floyd" → S26 "Franklin" | `p3-brooklyn-map-nypl.jpg` | Toàn bản đồ → khu Floyd Street (Bedford–Stuyvesant, gần Flushing Ave; Anti tự tìm, ghi tọa độ) | `Pin` "144 Floyd Street" | S25 "Floyd" | cut | Nhãn "Map of Brooklyn, c. 1899 · NYPL (CC0)". Phần đầu S25 giữ trang `p129` như v4 |
| F1 | S43 đầu → "bull" | `p4-broad-street-manhattan.jpg` | Đẩy chậm vào đám đông | Lower "Wall Street district" / "c. 1900" | S43 "Wall" | cut | Sau đó về `p126` (bull, swindlers) như v4 |
| F2 | S45 | `PullQuote` | | "…into a state of vacuous credulity." — Arthur Train, 1908 | S45 "vacuous" | cut | Thay cảnh `p126` (police) |
| F3 | S48 | `p134` như v4 | | thêm `Stamp` "SWINDLE" lệch bên mark `b_post` | S48 "swindle" | | Stamp lần 1/2 |
| G1 | S67 | `p5-nypd-policemen-c1900.jpg` | Đẩy vào hàng cảnh sát | `Stamp` "INDICTED" | S67 "indicted" | cut | Nhãn "New York police, c. 1900 · LoC (illustration)". Stamp lần 2/2. Thay trang `p139` cho câu này |
| H1 | S88 | `p6-criminal-courts-nyc.jpg` | Đi từ trái qua mặt tiền | `DateTag` "JUNE 1903" | đầu S88 | cut | Nhãn "Criminal Courts Building, New York · engraving". Sau đó về `p127` (S89) như v4 |
| H2 | S97 (Q2) | `QuestionCard` | | "The clerk at the desk — or the lawyer behind him?" | S97 "clerk" | dip | |
| I1 | S100 | `p8-ponzi-1920-photo.jpg` (khung trong, viền giấy) trên nền tối | | `KeywordStack` "50%" / "in 45 days"; ở cuối câu chuyển `SplitCompare`: "MILLER 1899 · 10% a week" / "PONZI 1920 · 50% in 45 days" | S100 "fifty", S100 "forty-five" | cut | Thay ảnh Ponzi 1915 (đã dùng ở C2). Chapter EIGHT giữ |
| I2 | S103 | `PullQuote` trên nền `epl0802` mờ | | "I may be rather dense, but I cannot understand how Ponzi made so much money in so short a time." — W. F. Miller, 1920 | S103 "dense" | cut | Tách khỏi cảnh `epl0802` v4 (S101–S102 giữ) |
| I3 | S106 | `p8-dont-be-ponzied-1920.jpg` | Dòng "DON'T BE PONZIED" → thân bài | — | S106 "Ponzi's" | cut | Thay cảnh callback `p131` v4; nhãn "Newspaper ad, 1920" |
| I4 | S107 | `ClosingWords` | như v4 | | đổi số câu S108 cũ → S107 | | |
| I5 | S108 (Q3) | `QuestionCard` | | "Where have you seen this script play out?" | S108 "Where" | dip | |
| I6 | S109 → hết | `EpEndCard` sửa | | "NEXT TIME", "The Real Snake Oil Salesman". **Bỏ** dòng Ponzi và tên kênh (bỏ `tPonzi`, `tLesson`, `tName`) | S109 "man", S109 "snake" | dip | |

## Đồ họa tự dựng

| Tên | Câu | Nội dung | Nhãn "Illustration" |
|---|---|---|---|
| `FilmClip` (mới, `src/en-fx/film.tsx`) | C1, C3 | Phim cũ, có `FilmLook`; tham số `from`, `to` (giây trong phim), `rate`, `crop`; tắt tiếng | Không (nhãn nguồn phim) |
| `QuestionCard` (mới) | S19, S97, S108 | Nền tối, chữ trắng to (Playfair), một biểu tượng bóng thoại vẽ nét; hiện cùng chữ mốc, giữ tới hết câu | Không |
| `MoneyFlow` (mới) | S20–S23 | Như D6 | Có |
| `ThesisCard`, `EpEndCard` (sửa) | S07, S109 | Như C9, I6 | — |

## Thẻ và nhãn

- **Chapter** (giữ như v4, số câu mới): ONE S08, TWO S24, THREE S31, FOUR S41, FIVE S54, SIX S72, SEVEN S88 (chapter trước, rồi H1), EIGHT S100.
- **Ẩn phụ đề dưới khi có thẻ chữ to:** S11 (TextCard nhà thờ), S19, S97, S108, S107–hết.
- **Màn kết:** I6. Không tên kênh ở bất kỳ đâu.

## Chỗ thiếu hình (giữ như v4)

| Câu | Thiếu gì | Phương án tạm |
|---|---|---|
| S42 | Chân dung Ammon | Trang `p125` như v4 (anh Tuấn tải tay được thì thay) |
| S48–S52 | Báo Boston Post 1899 | Trang `p134` như v4 |
| S69 | Montreal khoảng 1899 | Trang `p139` như v4 |
