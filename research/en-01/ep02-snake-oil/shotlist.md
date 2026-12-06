# Shotlist tập 2: "The Real Snake Oil Salesman" (bản 1)

- **Người viết:** Claude Code, 03/12/2026.
- **Dựa trên:**
  - `script-en.md` v3 (85 câu);
  - `sources.md`;
  - Claude **đã mở xem thu nhỏ cả 29 ảnh** trong `public/en-ep02/raw/`.
- **Người dựng:** Antigravity (T-EN17), theo `.agents/skills/style-archival-crowd-doc/SKILL.md` và bài học tập 1 (`docs/reviews/T-EN08…`, `T-EN15…`, `T-EN16…`).
- **Luật:**
  - Một sự kiện hình mỗi 2–4 s. **Không khoảng nào > 4 s không có sự kiện**, kể cả trong thẻ và đồ họa.
  - Số và chữ trên thẻ **không hiện trước lời**.
  - Trang chữ (`doc()`) ≤ 50 %. Mỗi phần ≥ 2 hình không phải trang chữ.
  - Không lặp ảnh, trừ callback ghi rõ.
  - Không tên kênh, không "next week".
- **Hình người bản địa:** không dùng ảnh người Hopi. Chỉ có một quảng cáo Kickapoo (S16), dùng làm bằng chứng về kiểu quảng cáo "Indian remedy", kèm nhãn rõ.

## Tư liệu: dùng / không dùng / cần tải thêm

| File | Quyết định |
|---|---|
| `objects/stanley-snake-oil-bottle-1905-cc0.jpg` | **Dùng** (hình chính: S01, S78) |
| `fair/chicago-1893-midway-plaisance.jpg` | **Dùng** (S02) |
| `fair/chicago-1893-midway-views.jpg` | **Dùng** (S18) |
| `fair/chicago-1893-official-directory.jpg` | **Không**: chân dung ban tổ chức, không liên quan |
| `book/stanley-cover.jpg`, `stanley-portrait.jpg`, `stanley-p26-bio.jpg`, `stanley-p29-fair.jpg` | **Dùng** |
| `book/stanley-p27-bio.jpg` | **Dùng** (S11). Ảnh in nằm ngang trong sách: **xoay 90°** cho đứng đúng chiều. Nhãn "From Stanley's booklet, 1897" |
| 4 trang quảng cáo `book/stanley-ad-*.jpg` | **Dùng** (phần 3) |
| `colliers/nostrum-menace-cartoon-fda019.jpg` | **Dùng** (S57; bản phân giải cao) |
| `colliers/kemble-deaths-laboratory-1905.jpg` | **Không**: trùng ảnh trên, độ phân giải thấp |
| `colliers/colliers-ad-dec-1905.jpg` | **Dùng** (S46) |
| `colliers/gaf-1906-p3-75m.jpg` | **Dùng** (S48–S49). **Tên file sai**: đây là trang có hợp đồng "Red Clause", không phải trang 3. Ghi lại trong `sources.md` |
| `lab/wiley-poison-squad-fda012.jpg`, `lab/poison-squad-slogan-fda004.jpg` | **Dùng** (S58; callback S66) |
| `lab/harvey-wiley-portrait-fda107.jpg` | **Không**: tranh sơn dầu, không rõ năm vẽ |
| `notice/fda-nj-4944-p592.jpg` | **Dùng** (S06, S65–S74) |
| `notice/fda-nj-4944-p593.jpg` | Không cần |
| `shows/indian-tonics-fda180.jpg` | **Dùng, tách 2 nửa**: nửa trái là tranh Puck "The Indian Medicine Show" (S21), nửa phải là quảng cáo Kickapoo (S16) |
| `shows/patent-med-*.jpg` (3 thẻ màu) | **Dùng** (S43, `PrintStack`) |
| `ads/pa-sn83031981-1899-09-01-seq-6.jpg`, `ads/pa-sn86081854-1901-01-31-seq-1.jpg` | **Dùng** (S45): crop đúng ô quảng cáo Stanley theo ALTO |
| `ads/pa-sn85038411-1919-03-14-seq-20.jpg` | **Không**: năm 1919, lời không nói tới |
| `film/coney-island-1903.mp4` | **Dùng** (S24; đám đông, "illustrative") |
| `film/pan-american-expo-1901.mp4` | **Dùng** (S03; đám đông hội chợ, "Buffalo, 1901 (illustrative)") |
| **Cần tải** (archive.org, được tải tự động) | Sách Stanley `F596S822CowboyImages`: leaf 66 (Paralysis), leaf 67 ("under proof"), leaf 71 (Lumbago). Sách Adams `greatamericanfra00adam`: trang in 3 ("Gullible America"), 4 (lời chứng), 5–6 (lời chứng giả), 12 (Peruna) |
| **Lấy từ tập 1** (callback) | `public/en-ep01/raw/news/pa-sn83032011-1899-11-30-p2.jpg` (mark `col_520`, S82); `public/en-ep01/raw/loc-bain-1915-ponzi.jpg` (S84) |

## Cảnh

| Cảnh | Câu | Hình | Máy / dấu / chữ trên màn hình | Chữ mốc | Ghi chú |
|---|---|---|---|---|---|
| **Cold open** ||||||
| 1 | S01 | Nhãn chai Stanley 1905 | Từ chữ "SNAKE OIL LINIMENT" kéo lên mặt người trên nhãn | S01 "snake" (lần 1), S01 "real" | Nhãn "Clark Stanley's Snake Oil Liniment, c. 1905" |
| 2 | S02 | Midway Plaisance 1893 | Đẩy vào đám đông. `DateTag` "CHICAGO · 1893" | S02 "Chicago", S02 "crowd" | |
| 3 | S02 "self-proclaimed" → S03 | `p26` rồi phim Pan-Am 1901 | Highlight "World's Fair" / "killed"; S03 cắt sang phim đám đông, `KeywordStack` "HUNDREDS" | S02 "cowboy", S03 "Hundreds" | Phim ghi "(illustrative) Buffalo, 1901" |
| 4 | S04 | Trang quảng cáo leaf 63 | Zoom thẳng "50 CENTS PER BOTTLE", Box | S04 "Fifty" | |
| 5 | S05 | Chân dung Stanley rồi trang bìa | Lower third "Clark Stanley" / "author of his own legend". Ở "Rattlesnake" cắt sang trang bìa, gạch dưới "the Rattle-Snake King" | S05 "Clark", S05 "Rattlesnake" | |
| 6 | S06 | NJ 4944 tr. 592 | `DateTag` "1916". Highlight tít "Misbranding of Clark Stanley's Snake Oil Liniment" | S06 "government", S06 "lab" | |
| 7 | S07 | NJ tr. 592, vùng kết quả xét nghiệm | `Stamp` "NO SNAKE" (lần 1/2) | S07 "snake" | Ngắt 1,0 s sau câu |
| 8 | S08 | `ThesisCard` (dùng chung) | Hai dòng hiện theo lời: "No snake in it — so how did it sell?" ở "how"; "What happened when the law caught up?" ở "government" | | Nền: nhãn chai làm mờ |
| **Part one — The Rattlesnake King** ||||||
| 9 | S09 đầu | `ChapterCard` "ONE · The Rattlesnake King" | | | |
| 10 | S09–S10 | Chân dung Stanley (khung khác cảnh 5: toàn thân) | Đẩy chậm. S10 thêm vạch đỏ ngang mờ | S09 "storyteller" | |
| 11 | S11 | `p26` → ảnh "Round-up Driving" (xoay đúng chiều) | Highlight "Abilene, Taylor County, Texas"; cắt sang ảnh lùa bò ở "cattle" | S11 "Abilene", S11 "cattle" | |
| 12 | S12 | Đồ họa **Timeline** ("Illustration") | Trục năm: "born (by his account)" → "1881: Abilene founded, railroad arrives" → "≈ 27 years old". Các mốc hiện theo lời | S12 "Abilene", S12 "eighteen", S12 "twenty-seven" | Không ghi năm sinh cụ thể (sách không ghi) |
| 13 | S13 | Trang bìa (khung khác cảnh 5) | Gạch dưới tên sách, `DateTag` "1897", nhãn "10¢" | S13 "himself", S13 "ten" | |
| 14 | S14 | `p26` | Highlight "two years and five months" và "Moki", rồi "secret" | S14 "Hopi", S14 "Moki", S14 "secret" | Không hình người Hopi |
| 15 | S15 | `PullQuote` | "The only source is his own sales booklet." | S15 "only" | Nền `p26` mờ |
| 16 | S16 | Nửa phải `indian-tonics-fda180.jpg` (quảng cáo Kickapoo) | Đẩy vào tít "KICKAPOO INDIAN PRAIRIE PLANT" | S16 "Indian" | Nhãn "Kickapoo Indian Medicine Co. advertisement (undated)" |
| 17 | S17 | `KeywordStack` trên nền nhãn chai | "A COWBOY." · "A HEALER." · "A SNAKE." rồi "HE SOLD A STORY." | S17 "cowboy", "healer", "snake", "story" | |
| **Part two — The show** ||||||
| 18 | S18 đầu | `ChapterCard` "TWO · The Show" | | | |
| 19 | S18 | `midway-views` (toàn cảnh hội chợ) | Lia ngang. Ở "advertisement" chèn khung `p26` highlight "as an advertisement" | S18 "Chicago", S18 "advertisement" | |
| 20 | S19 | Cùng ảnh hội chợ, khung tối dần | Chữ "No newspaper report found" ở "no" | S19 "no" | |
| 21 | S20 | `p29-fair` (bài Boston Transcript) | Highlight "Beverly" rồi "snakes" | S20 "Boston", S20 "Beverly", S20 "snakes" | `DateTag` "BEVERLY, MASS." |
| 22 | S21 | Nửa trái `indian-tonics` (tranh Puck "The Indian Medicine Show") → `p29-fair` | Đẩy vào sân khấu trong tranh. Ở "chloroform" về trang, highlight "chloroform", "fat", "oil" | S21 "road", S21 "chloroform", S21 "fat" | Nhãn tranh "Puck, 'The Indian Medicine Show' (illustrative)" |
| 23 | S22 | `p29-fair` | Box "Then he sells the liniment" | S22 "sells" | |
| 24 | S23 | Trang bìa sách thu nhỏ trên `Desk`, bài báo đặt chồng lên | Chữ "reprinted by Stanley himself" | S23 "reprinted" | |
| 25 | S24 | Phim Coney Island 1903 | Ba nhãn hiện theo lời: "REAL SNAKE ✓" · "REAL COWBOY ✓" · "REAL FAT ✓" | S24 "snake", "cowboy", "fat" | "(illustrative) Coney Island, 1903" |
| 26 | S25 | Nhãn chai, xám dần | Dấu "?" đỏ trên chai | S25 "bottle" | |
| 27 | S26–S27 | Đồ họa **Proof** ("Illustration") | Hai cột "WHAT YOU SAW" / "WHAT YOU BOUGHT": cột trái đầy dần theo lời; ở "About the snake." cột phải còn "?" | S26 "demonstration", S27 "eyes", S27 "snake" | |
| 28 | S28 | `QuestionCard` | Dòng dẫn "a real snake · cut open · 50¢" theo lời; câu hỏi "Would you have bought one?" ở "would" | S28 "would" | Ẩn phụ đề từ "would" |
| **Part three — The pitch** ||||||
| 29 | S29 đầu | `ChapterCard` "THREE · The Pitch" | | | |
| 30 | S29 | `PrintStack`: 4 trang quảng cáo Stanley xếp chồng | Từng trang trượt vào | S29 "advertising", "Page" | |
| 31 | S30 | Leaf 63 | Highlight "Good for Man and Beast", "50 cents", "all druggists" | theo lời | |
| 32 | S31 | Leaf 66 (tải thêm) | Highlight "Paralysis" | S31 "Paralysis" | |
| 33 | S32–S33 | Leaf 68 (remarkable discovery) | Highlight dòng tít; S33 "to the very bone" + hình xoa bóp | S32 "remarkable", S33 "bone" | |
| 34 | S34 | Leaf 71 (tải thêm) | Highlight hai câu Lumbago | S34 "Lumbago" (lần 1, lần 2) | |
| 35 | S35 | `PullQuote` | "Last time was the fake. This time is the real thing." | S35 "Last" | |
| 36 | S36 | Leaf 67 (tải thêm) | Circle "promises only what it can do under proof" | S36 "proof" | |
| 37 | S37 | 3 thẻ màu (`PrintStack`, nhanh) | Chữ "TESTIMONIALS" ở "Testimonials" | S37 "Testimonials" | |
| 38 | S38 | Adams tr. 4 (tải thêm) | Lower third "Samuel Hopkins Adams" / "journalist, Collier's" | S38 "Adams" | |
| 39 | S39 | `PullQuote` | "…doesn't bear witness to what it did for him." — Adams, 1906 | S39 "doesn't" | |
| 40 | S40 | Adams tr. 4 | Highlight "If that cured Mrs. Smith of Oshkosh it may cure me" | S40 "Oshkosh" | |
| 41 | S41–S42 | Adams tr. 5–6 (tải thêm) | Highlight "good, strong testimonials to fill out with", rồi "prominent citizens" | S41 "testimonials", S42 "prominent" | |
| 42 | S43 | `PrintStack` 3 thẻ màu (Hood's, Tarrant's, Thorn's) → tranh Puck (khung khác cảnh 22) | Từng thẻ trượt vào theo "Pretty bottles", "secret formulas", "mail"; ở "medicine shows" sang tranh Puck | S43 "flooded", "bottles", "shows" | Nhãn "Trade cards, 1880s–90s · Boston Public Library (illustrative)" |
| 43 | S44 | Leaf 75 (quảng cáo đỏ) + bản đồ nhỏ "Illustration" | Highlight "Providence, R.I."; mũi tên thư → Providence | S44 "mail", S44 "Providence" | |
| 44 | S45 | 2 trang báo PA 1899, 1901 | `Clipping` cắt đúng ô quảng cáo Stanley theo ALTO; `DateTag` mỗi tờ | S45 "Newspaper" | Nhãn tên báo và ngày |
| **Part four — The man who opened the bottle** ||||||
| 45 | S46 đầu | `ChapterCard` "FOUR · The Man Who Opened the Bottle" | | | |
| 46 | S46 | Quảng cáo Collier's 12/1905 | Đẩy vào "COLLIER'S EXPOSÉ OF THE PATENT MEDICINE FRAUD" | S46 "Collier's", S46 "Fraud" | `DateTag` "OCTOBER 1905" |
| 47 | S47 | Adams tr. 3 (tải thêm) | Highlight câu mở; `BigNumber` "$75,000,000" ở "seventy-five" | S47 "Gullible", S47 "seventy-five" | Số chỉ hiện ở chữ mốc |
| 48 | S48–S49 | `gaf-1906-p3-75m.jpg` (trang hợp đồng) | Box quanh hợp đồng; S49 highlight dòng "void, if any law is enacted"; `Stamp` "RED CLAUSE" (lần 2/2) | S48 "red", S49 "void" | |
| 49 | S50 | Đồ họa nhỏ ("Illustration") | "NEW LAW → CONTRACT VOID → NO AD MONEY" hiện từng ô theo lời | S50 "law", S50 "cancel", S50 "income" | |
| 50 | S51 | `PullQuote` | "…as scandalously historic as the South Sea Bubble." | S51 "scandalously" | |
| 51 | S52 | Nhãn chai Stanley, đẩy vào nắp chai | | S52 "inside" | |
| 52 | S53–S54 | Đồ họa **Peruna** ("Illustration") | Thanh chai: "7 drugs < 0.5 %" (vệt mỏng) hiện ở "half"; phần còn lại chia "water 3 : alcohol 1" hiện ở "three" | S53 "Peruna", S53 "half", S54 "water", S54 "three" | Kèm khung Adams tr. 12 ở góc |
| 53 | S55 | `PullQuote` | "They have faith in Peruna. It gives them a gentle stimulant and so they get well." | S55 "faith" | |
| 54 | S56 | `KeywordStack` trên nền leaf 75 | "THE STORY" · "THE SHOW" · "THE PROMISE" | S56 "story", "show", "promise" | |
| 55 | S57 | Collier's "Death's Laboratory" | Đi từ đầu lâu xuống hàm răng là chai thuốc | S57 "skull", S57 "teeth", S57 "Death's" | Nhãn "Collier's, June 3, 1905 · E. W. Kemble" |
| 56 | S58 | Ảnh Poison Squad → khẩu hiệu | Lower third "Harvey W. Wiley" / "Bureau of Chemistry"; ở "Poison Squad" sang ảnh khẩu hiệu | S58 "Wiley", S58 "Poison" | |
| 57 | S59–S60 | Thẻ luật ("Illustration") | "PURE FOOD AND DRUG ACT · JUNE 30, 1906" ở "signed"; dòng "Lying about contents → federal offense" ở "federal" | S59 "signed", S60 "federal" | Không có ảnh Roosevelt: không tự thêm |
| 58 | S61–S63 | Đồ họa **Law timeline** ("Illustration") | 1906 → 1911 "U.S. v. Johnson: cures not covered" → 1912 "Sherley Amendment: false *and fraudulent*". S63 gạch đỏ "fraudulent" = "intent to deceive" | S61 "nineteen", S61 "cure", S62 "twelve", S63 "deceive" | |
| 59 | S64 | Nhãn chai | | S64 "Stanley's" | |
| 60 | S65 | Bản đồ **Rhode Island → Massachusetts** ("Illustration") | `Route` Providence → biên giới bang → MA; `DateTag` "JAN. 9, 1915"; vạch biên giới sáng lên ở "line" | S65 "January", S65 "Massachusetts", S65 "line" | |
| 61 | S66 | Callback ảnh Poison Squad (khung khác) → NJ tr. 592 | Chữ "Bureau of Chemistry" | S66 "Bureau", S66 "tests" | |
| 62 | S67–S69 | NJ tr. 592, đoạn kết quả | Highlight lần lượt "light mineral oil", "fatty oil", "red pepper", "camphor and turpentine". Cột "INSIDE THE BOTTLE" bên phải cộng dần | S67 "mineral", S68 "fatty", S69 "pepper", S69 "camphor" | |
| 63 | S70 | Cột "INSIDE THE BOTTLE" | Dòng cuối "SNAKE ✗" đỏ | S70 "snake" | Ngắt 1,0 s sau câu |
| 64 | S71–S72 | NJ tr. 592 | Highlight "falsely and fraudulently"; S72 Underline | S71 "falsely", S72 "not" | `DateTag` "MAY 20, 1916" |
| 65 | S73 | NJ tr. 592 | Highlight "nolo contendere"; chữ "NO CONTEST" | S73 "nolo" | `DateTag` "JUNE 15, 1916" |
| 66 | S74 | `BigNumber` "$20" | Chỉ hiện ở "twenty" | S74 "twenty" | Nền NJ mờ |
| 67 | S75 | `QuestionCard` | "Justice — or the cheapest advertising deal he ever got?" | S75 "justice" | |
| **End** ||||||
| 68 | S76–S77 | Trang quảng cáo leaf 70 (chai) | "No figures found" ở S76; S77 hai mốc "before 1893" / "still shipped 1915" | S76 "figures", S77 "eighteen", S77 "fifteen" | |
| 69 | S78 | Nhãn chai, toàn chai | Chữ to "SNAKE OIL" ở "Snake" | S78 "Two", S78 "Snake" | |
| 70 | S79 | Death's Laboratory (khung khác, chỉ hàm chai) → nhãn chai | | S79 "Today" | Callback |
| 71 | S80 | 3 khung nhanh: chân dung (cowboy) → `p26` "Moki" → tranh Puck | | S80 "cowboy", "healer", "snake" | Callback |
| 72 | S81 | Phim Coney Island (đoạn khác) | `KeywordStack` "mineral oil · red pepper" rồi "THE FEELING OF SEEING IT" | S81 "mineral", S81 "feeling" | |
| 73 | S82 | Callback tập 1: báo Columbian 1899 | Box `col_520`. `DateTag` "BROOKLYN · 1899" | S82 "Miller", S82 "week" | Nhãn "The Columbian, Nov. 30, 1899" |
| 74 | S83 | `PullQuote` | "Real proof, standing next to a false promise." | S83 "Real" | |
| 75 | S84 | `EpEndCard` | "NEXT TIME" · "Boston, 1920" · ảnh Ponzi 1915 (tập 1) | S84 "Boston", S84 "Ponzi" | Không tên kênh |
| 76 | S85 | `QuestionCard` | "What's the one you've seen sold with the best show?" | S85 "What's" | Giữ màn kết ≥ 3 s, có chuyển động |

## Đồ họa tự dựng (nhãn "Illustration")

- **Timeline Abilene** (S12)
- **Proof** (S26–S27)
- **Red clause → no ad money** (S50)
- **Peruna** (S53–S54)
- **Pure Food and Drug Act card** (S59–S60)
- **Law timeline** (S61–S63)
- **Bản đồ RI → MA** (S65)
- **Bản đồ thư → Providence** (S44)
- **Cột "Inside the bottle"** (S67–S70)

Thẻ dùng chung (`ThesisCard`, `QuestionCard`, `PullQuote`, `EpEndCard`): chuyển từ `EnEp01Parts.tsx` vào `src/en-fx/` để mọi tập dùng chung, kèm 2 sửa ở review tập 1 v5c:
- `Circle` không khoanh quá cao (`padX = w*0.06+12`, `padY = h*0.35`);
- thẻ trích dẫn không để trống đầu thẻ.

## Ước tính trang chữ

Cảnh `doc()`: khoảng 25 cảnh ngắn (2–6 s), phần lớn ở phần 3 và đoạn NJ. Ước tính 35–40 % thời lượng. Anti đo lại sau khi dựng.

## Cập nhật v4 (T-EN32a, 06/12/2026)

- **Mở đầu PA2 (`0:00–0:38`, S01–S04, S06–S08; gộp S05–S06 thành `S06`):** dựng lại 13 nhịp hình (12 lần đổi cảnh trong 30 s đầu, cảnh dài nhất ở 16 s đầu là 3,46 s); S01 tách nhãn chai + hồ sơ NJ 4944 đáp lên `Desk`; S02 tách chân dung Stanley → trang bìa gạch dưới `"Rattle-Snake King"` → `ad63` Box `"50 CENTS"`; S03 tách Midway 1893 (`DateTag size="lg"`) → `p26` `"HUNDREDS"` → phim đám đông Pan-Am 1901; S04 tách `p26` `"made my Snake Oil Liniment in full view of the audience"` (`bio_made`) → hình chai `ad70`; S06 dùng `ExcerptPopout` trên `nj_title` → `doc()` `nj` xét nghiệm; S07 giữ `Stamp` `"NO SNAKE"`; S08 `ThesisCard` cập nhật theo lời mới.
- **Nhóm 1 (6 dòng sửa miễn phí):**
  1. Thêm `bgSrc` + `bgTag` cho 3 `QuestionCard` (S28, S75, S85), `EpEndCard` (S84) và 4 `ChapterCard` (S09, S18, S29, S46); `EpEndCard` đẩy chậm `driftTo={1.05}` và chú thích `"Miller's 520%, 1899"` (đóng 2 P2 T-EN23).
  2. Tách cảnh 58 (`LawTimeline` 28,6 s) thành 4 cảnh ≤ 9 s: S61 `DualQuote` (1906 contents vs 1911 *U.S. v. Johnson* cures), S62 `SherleyCard` (cận mốc 1912), S63a `ExcerptPopout` trên `nj_false` (`"falsely and fraudulently"`), S63b `doc()` `nj_title`.
  3. S38–S42 (`gaf4/5/6`): thay chuỗi trang phẳng bằng `ExcerptPopout` (`gaf4_test`, `gaf4_osh`, `gaf5_good`, `gaf6_prom`) + `Clipping` trên `Desk` + `Print` báo thời kỳ (`pa99` illustrative).
  4. Tách 2 trang `doc()` sát 20 s: S48–S49 tách thành `Clipping` `gaf6` + `doc()` `gaf6_contract`/`Stamp` + `ExcerptPopout` `gaf6_void`; S71–S72 tách thành `doc()` khởi tố `nj_title` + `DualQuote` (lời hứa nhãn vs `"when, in truth and in fact, it was not."`).
  5. Ảnh tĩnh > 7 s: S09b–S10 đổi sang `DossierCard` (Clark Stanley); S16 (Kickapoo), S46b (`Collier's`), S57 (`Death's Laboratory`), S58 (`Poison Squad`) tách nhiều góc cắt ≤ 3,5 s; S18b chèn `FramedFilm` đám đông Pan-Am 1901.
- **Cắt gọn đoạn kết (`9:18–10:24` v4, T-EN32b):** bỏ `S77` ở ranh giới câu (`[CẮT v4]`), khôi phục `S81` (phim đám đông Pan-Am `from={89}` + `KeywordStack`), giữ S84 (`NEXT TIME`, chú thích 30 px sáng hơn, nền `bgBrightness=0.30`) và S85 (câu hỏi cuối tập).
- **Danh sách cảnh tĩnh (`photoOverlay`/`doc()`) > 3,5 s — đúng 5/6 cảnh đánh `GIỮ` (không cảnh nào > 20 s):**

| # | Cảnh / câu | Mốc v4 | Dài | Nhãn & lý do `GIỮ` |
|---|---|---|---|---|
| 1 | S21c (`p29`, Boston Transcript) | `2:27–2:35` | 7,63 s | `GIỮ` — bài báo gốc với 3 dấu highlight liên tiếp theo lời (`chloroform`, `fat`, `oil`) |
| 2 | S30 (`ad63`, leaf 63) | `3:26–3:31` | 5,05 s | `GIỮ` — trang quảng cáo gốc với 3 dấu highlight/box liên tiếp (`Man and Beast`, `50 cents`, `druggists`) |
| 3 | S48b (`gaf6`, Red Clause) | `5:51–5:56` | 4,78 s | `GIỮ` — trang hợp đồng Red Clause cần đọc rõ khung hợp đồng + đóng dấu `RED CLAUSE` |
| 4 | S67–S69 (`nj`, xét nghiệm) | `8:27–8:40` | 12,79 s | `GIỮ` — biên bản xét nghiệm NJ 4944 với 4 dấu highlight liên tiếp song song bảng thành phần `InsideBottleList` |
| 5 | S71a (`nj`, khởi tố 20/05/1916) | `8:42–8:50` | 8,13 s | `GIỮ` — hồ sơ khởi tố liên bang 20/05/1916 (đọc mốc ngày + tiêu đề vụ án `nj_title` đã khóa trước khi cắt sang `DualQuote` tại `"said"`) |

## Cập nhật v5 (T-EN32c, 06/12/2026)

- **P1:** khóa `nj_title` (`locked: true` trong `marks-spec.json`, rect `[350, 326, 1635, 56]`, score 1.0) và hỗ trợ cờ `locked` trong `scripts/ocr_rects.py`; đổi nguồn câu trên `S71b DualQuote` thành `"Federal charge, as summarized in N.J. 4944 (1917)"`; nới `gaf6_void` + tách `S49` thành 2 `ExcerptPopout` (`gaf6_void` + `gaf6_restrict` tại `"restricting"`, dấu tại `"manufacture"`); dời `S71B_Q = cue("S71","said") - 0.15` + thêm clash `"remedy"`; dời `S61 DualQuote` `top.at = cue("S61","Supreme") - t("S61")`.
- **P2:** bỏ `DateTag` `"CHICAGO · 1893"` trên phim Buffalo 1901 (`S18b`); đổi `S41` `pa99` sang `Clipping` trên `Desk` (bỏ khoảng giấy trắng + không đè phụ đề); thêm `BOTTLE.tag` vào `SourceTag` `S38`; dời `Clipping` `S51` xuống đoạn `"South Sea Bubble"` trang 3 kèm 2 `Highlight` (`gaf3_refuse`, `gaf3_five`) trước `PullQuote`; đổi khung cắt `S43b` sang góc đám đông + thùng chai bên phải tranh Puck (không có tư liệu medicine show khác trong `public/en-ep02/raw/`); đồng bộ tên chương `5:30` trong `publish.md` thành `"The Man Who Opened the Bottle"`.
