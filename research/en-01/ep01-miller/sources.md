# EP01 Miller — sổ nguồn tư liệu và shotlist (01/12/2026)

- **Thư mục tư liệu:** `public/en-ep01/raw/`. Báo nằm trong `raw/news/`, mỗi trang báo có kèm file `.alto.xml` ghi tọa độ từng dòng chữ để dựng khung gạch chân.
- **Contact sheet:** `public/en-ep01/contact-sheet-raw.jpg`.
- **Giọng nháp:** `public/en-ep01/vo/`.
  - Kokoro `af_heart`, 111 câu, 14:20.
  - `narration.wav` (gốc, −25,4 LUFS).
  - `narration-16lufs.wav` (đã chuẩn hóa).
  - `narration-preview.m4a` (bản nghe thử).
  - `timing.json` (mốc thời gian từng chữ).

## 1. Sổ nguồn (đưa vào mô tả YouTube)

| File | Nội dung | Nguồn | Quyền |
|---|---|---|---|
| `train-cover.jpg`, `train/p125.jpg` … `train/p154.jpg` (30 trang, tên file = số trang in) | Arthur Train, *True Stories of Crime From the District Attorney's Office* (Scribner, 1908), ch. V "The Franklin Syndicate". Có hình biên lai Franklin Syndicate (tr. 130) và phiếu gửi tiền của Ammon (tr. 137) | Internet Archive `truestoriesofcri00trai` | Public domain (xuất bản ở Mỹ năm 1908) |
| `news/pa-sn84026355-1899-11-28-p1.jpg` | *The Scranton Tribune*, 28/11/1899, tr. 1: chỉ định người quản lý tài sản cho Franklin Syndicate | Pennsylvania Newspaper Archive (NDNP) | Public domain |
| `news/pa-sn87078321-1899-11-29-p6.jpg` | *The Star* (Reynoldsville, Pa.), 29/11/1899, tr. 6: "Nowhere was there any denunciation of the vanished Miller" | như trên | Public domain |
| `news/pa-sn83032011-1899-11-30-p2.jpg` | *The Columbian* (Bloomsburg, Pa.), 30/11/1899, tr. 2: "THE FRANKLIN SYNDICATE… 10 per cent a week, or 520 per cent per annum" | như trên | Public domain |
| `news/pa-evening-public-ledger-1920-08-02-p2-miller-interview.jpg` | *Evening Public Ledger* (Philadelphia), 02/08/1920, tr. 2: "'520 PER CENT MILLER' WOULD NOT BE PONZI" | như trên | Public domain |
| `news/pa-evening-public-ledger-1920-08-12-p1-ponzi.jpg` | như trên, 12/08/1920, tr. 1: "PONZI IS ARRESTED ON FRAUD CHARGE; GIVES HIMSELF UP" | như trên | Public domain |
| `news/pa-evening-public-ledger-1920-08-13-p1-ponzi.jpg` | như trên, 13/08/1920, tr. 1: "ARREST OF PONZI TO BE FOLLOWED…" | như trên | Public domain |
| `news/pa-evening-public-ledger-1920-08-14-p8-miller-grocery.jpg` | như trên, 14/08/1920, tr. 8: xã luận, "now modestly conducts a grocery store in a Long Island village" | như trên | Public domain |
| `loc-bain-1915-ponzi.jpg` | "Chas. Ponzi", Bain News Service, 1915 | LoC LCCN 2014711137 (qua Wikimedia Commons) | Public domain, LoC: "no known restrictions" |
| `loc-bain-c1900-sing-sing.jpg` | "Sing Sing Prison", Bain News Service, **ảnh chụp từ máy bay, chắc chắn sau năm 1900** | LoC LCCN 2014711448 (qua Commons) | Public domain. Trên màn hình ghi "later aerial view", không gắn năm 1900 |
| `nypl-1905-raymond-street-jail.jpg` | Raymond Street Jail, Brooklyn, khoảng năm 1905, L.H. Nelson Co. | NYPL Digital Collections (qua Commons) | Public domain |
| `harpers-1885-brooklyn-elevated.jpg` | Ngày khai trương đường sắt trên cao Brooklyn, *Harper's Weekly* 23/05/1885, tranh của W.P. Snyder | HathiTrust (qua Commons) | Public domain. Là tranh năm 1885: chỉ dùng làm không khí "Brooklyn elevated", không gắn năm 1899 |

**Nguồn chữ (không dùng làm hình):**
- *People v. Miller*, 169 N.Y. 339 (1902).
- Boston Post (Wikipedia: phát hành 1831–1956; giải Pulitzer 1921).

## 2. Shotlist sơ bộ

> Ghi chú 01/12: tên `train-pXXX-*.jpg` bên dưới là tên cũ; file thật là `raw/train/pXXX.jpg`. Bản dựng thật nằm ở `src/episodes/EnEp01Miller.tsx` (mỗi cảnh ghi rõ trang và câu). (dựng theo skill `style-archival-crowd-doc`)

| Câu | Hình | Kỹ thuật (thư viện en-fx) |
|---|---|---|
| S01–S04 | `train-p131-stoop`: camera chạy dọc trang, gạch chân "the stoop broke down", "knee high" | `ImageCamera` + `Highlight` khớp theo từng chữ được đọc |
| S05–S06 | `pa-sn83032011-1899-11-30-p2`: tít "THE FRANKLIN SYNDICATE", khung quanh "520 per cent per annum" | `Box` theo tọa độ ALTO (x 0,197, y 0,107) |
| S07 | `loc-bain-1915-ponzi` lóe lên rồi tắt | `flash`, ghi "Charles Ponzi" |
| S09–S16 | `train-p129-floyd-street`, `train-p130-receipt` (biên lai thật, phóng to dòng "William F. Miller") | `ImageCamera` |
| S21–S25 | **Sơ đồ dòng tiền tự dựng** (10 → 1.000 người góp) | `BigNumber`, sơ đồ đồ họa |
| S27–S32 | `train-p129` ("Manitoba and Louisiana"), bản đồ Mỹ tự dựng nối tới Louisiana và Manitoba, `train-p130` (dấu cao su) | `Pin`/`Route` |
| S33–S38 | `train-p131` (parlor, pantry, bath-room), biểu đồ 430.000 USD | `Highlight`, `BigNumber` |
| S39 | Con số "$1,000,000+ / 12,000+" trên nền chữ trích phán quyết | `BigNumber` |
| S43–S49 | `train-p126-vacuous` (gạch chân câu tả Ammon), `train-p125-chapter-open` | `Highlight` |
| S50–S55 | `train-p134-boston-post` (gạch chân "miserable swindle"), chữ "THE POST" | `Highlight`. Gắn sẵn dấu hiệu nhớ cho S106 |
| S56–S58 | `train-p136-telegram-jig`: khối điện tín in trong sách | `Box` |
| S61–S66 | `train-p136` ("The jig's up", "Billy…"), `train-p137-ammon-deposit-slips` | `Highlight`, phóng to phiếu gửi tiền |
| S67–S72 | `harpers-1885-brooklyn-elevated`, bản đồ New York → Canada tự dựng | `Route` |
| S73 | `pa-sn87078321-1899-11-29-p6`: gạch chân "Nowhere was there any denunciation" (y 0,363) | `Highlight` |
| S74–S77 | `train-p140-chuckled`, `train-p141-pulled-string`, `nypl-1905-raymond-street-jail` | |
| S78–S88 | `loc-bain-c1900-sing-sing`, `train-p146-i-am-a-thief`, `train-p147-da-reply` | `Highlight` câu nhận tội |
| S89–S98 | `train-p150-no-rule-of-law`, `train-p151-greater-criminal`, `train-p154-pardon` | `Highlight` |
| S101–S104 | `pa-evening-public-ledger-1920-08-02-p2`: tít (y 0,168), các câu "young Italian", "rather dense" (y 0,324–0,351) | **Cảnh đắt nhất**: `ImageCamera` dọc cột báo |
| S105 | `pa-evening-public-ledger-1920-08-12-p1`: tít "PONZI IS ARRESTED… GIVES HIMSELF UP" | |
| S106 | Gọi lại hình `train-p134` ("miserable swindle") cạnh tít năm 1920 | `SplitCompare` |
| S107–S111 | Tổng hợp, màn hình kết | `ChapterCard` |

## 3. Tư liệu còn thiếu

1. **Báo New York tháng 11/1899** (The Sun, The Evening World, New-York Tribune): thường có tranh khắc đám đông ở Floyd Street và chân dung Miller.
   - Chronicling America chặn bot, cần anh Tuấn mở bằng trình duyệt.
   - Ngày nên tìm: 18/11/1899 và 22–25/11/1899.
2. **Chân dung Miller và Ammon:** tranh khắc trên báo 1899–1903.
3. **Ảnh phố Brooklyn khoảng năm 1899** (LoC Detroit Publishing): loc.gov chặn bot.
4. ~~Trang 140–141 sách Train~~: đã tải (`train/p140.jpg`, `train/p141.jpg`).

Nếu không tìm được 1–3 thì vẫn dựng được bằng trang sách, báo đã có và đồ họa tự dựng. Định dạng của kênh vốn lấy văn bản gốc gạch chân làm phần nhìn chính.


## 4. Tư liệu bổ sung v5 (T-EN07, 02/12/2026)

### Ảnh bổ sung (`public/en-ep01/raw/extra/`)

| File | Mô tả | Năm | Nơi | Nguồn gốc | Link | Giấy phép | Đúng sự kiện hay minh họa |
|---|---|---|---|---|---|---|---|
| `extra/p0-brooklyn-talman-street.jpg` | Phố Talman Street (giữa Jay & Bridge St.), Brooklyn, dãy nhà gỗ & bậc thềm | ~1900 | Brooklyn, NY | NYPL Digital Collections (qua Commons) | https://commons.wikimedia.org/wiki/File:Talman_Street,_between_Jay_and_Bridge_street,_Brooklyn_(NYPL_b13668355-482667).jpg | Public domain | Minh họa (cùng khu vực Brooklyn) |
| `extra/p0-bank-run-poster.jpg` | Áp phích *The War of Wealth — The Run on the Bank* (đám đông chen trước bậc thềm ngân hàng) | 1896 | New York, NY | Library of Congress (qua Commons) | https://commons.wikimedia.org/wiki/File:War_of_wealth_bank_run_poster.jpg | Public domain | Minh họa (cùng thời) |
| `extra/p1-edison-stock-ticker.jpg` | Máy đọc giá chứng khoán Thomas Edison Stock Ticker | Cuối TK 19 | Hoa Kỳ | Smithsonian NMAH (qua Commons) | https://commons.wikimedia.org/wiki/File:Thomas_Edison_stock_ticker_NMAH-JN2014-3625.jpg | Public domain | Minh họa (bucket shop / sàn) |
| `extra/p1-10dollar-1880-note.jpg` | Tờ tiền giấy 10 USD (Series 1880, Legal Tender Note) | 1880 | Hoa Kỳ | Smithsonian National Numismatic Collection (qua Commons) | https://commons.wikimedia.org/wiki/File:US-$10-LT-1880-Fr-102.jpg | Public domain | Minh họa (tiền $10 thời đó) |
| `extra/p1-christian-endeavor-1899.jpg` | Tranh minh họa sách *Helps Upward* (phong trào nhà thờ cuối TK 19) | 1899 | Hoa Kỳ | Internet Archive Book Images (qua Commons) | https://commons.wikimedia.org/wiki/File:Helps_upward_(1899)_(14782476915).jpg | Public domain (No restrictions) | Minh họa (bối cảnh nhà thờ 1899) |
| `extra/p2-ledger-page-19c.jpg` | Trang sổ cái bán hàng viết tay thế kỷ 19 (*Patterson's General Store Ledger*) | TK 19 | Bắc Carolina | DPLA / State Archives of NC (qua Commons) | https://commons.wikimedia.org/wiki/File:Patterson%27s_General_Store_Ledger_-_DPLA_-_0079e562a497df98da2b2bf6a5740d22_(page_580).jpg | Public domain | Minh họa (sổ cái cùng thời) |
| `extra/p2-ny-herald-crowd-1890.jpg` | Đám đông đứng kín trước tòa soạn *New York Herald* | 1890 | New York, NY | Wikimedia Commons | https://commons.wikimedia.org/wiki/File:New_York_City_-_Scene_at_the_New_York_Herald_Office_on_the_night_of_the_election_-_Announcing_the_returns_(1890).jpg | Public domain | Minh họa (đám đông NYC) |
| `extra/p3-brooklyn-map-nypl.jpg` | Bản đồ quận Brooklyn (*Map of the Borough of Brooklyn Published for the Brooklyn Directory*) | ~1898–1900 | Brooklyn, NY | NYPL Digital Collections (`NYPL2012543`, qua Commons) | https://commons.wikimedia.org/wiki/File:Map_of_the_Borough_of_Brooklyn_Published_for_the_Brooklyn_Directory._NYPL2012543.tiff | CC0 | Đúng khu vực (Brooklyn ~1899) |
| `extra/p3-nyc-post-office-nara.jpg` | Ảnh không ảnh khu Battery / Lower Manhattan (lưu ý: chụp năm 1927, không phải bưu điện 1899) | 1927 | New York, NY | NARA (`68145672`, qua Commons) | https://commons.wikimedia.org/wiki/File:New_York_-_New_York_City_-_NARA_-_68145672.jpg | Public domain | Minh họa (cảnh NY, cần ghi nhãn năm nếu dùng) |
| `extra/p4-broad-street-manhattan.jpg` | Phố Broad Street / khu tài chính Wall Street đông người | ~1900 | New York, NY | Wikimedia Commons | https://commons.wikimedia.org/wiki/File:Broad_Street_(Manhattan).jpg | Public domain | Minh họa (khu Wall Street ~1900) |
| `extra/p4-wall-street-nara.jpg` | Toàn cảnh Lower Manhattan / khu tài chính Wall Street | ~1920s | New York, NY | NARA (`68146155`, qua Commons) | https://commons.wikimedia.org/wiki/File:New_York_-_New_York_City_-_NARA_-_68146155.jpg | Public domain | Minh họa |
| `extra/p5-nypd-policemen-c1900.jpg` | Nhóm cảnh sát New York (NYPD) trước đồn cảnh sát | ~1890s–1900 | New York, NY | Library of Congress (`LCCN95501724`, qua Commons) | https://commons.wikimedia.org/wiki/File:Group_of_New_York_City(%3F)_policemen_posed_in_front_of_police_station_LCCN95501724.jpg | Public domain | Minh họa (NYPD cùng thời) |
| `extra/p5-nypd-mounted-1900.jpg` | Cảnh sát cưỡi ngựa New York trước City Hall | 1900 | New York, NY | Library of Congress (`LCCN2014688154`, qua Commons) | https://commons.wikimedia.org/wiki/File:New_York_City_mounted_police_detail_in_1900-_Start_of_John-Ennis_C.A.J._Queck-Berner_from_city_hall,_N.Y._LCCN2014688154_(cropped).jpg | Public domain | Minh họa (NYPD 1900) |
| `extra/p5-montreal-st-james-c1900.jpg` | Phố St. James Street, Montreal, Quebec | ~1886–1900 | Montreal, Canada | McCord Museum / Commons | https://commons.wikimedia.org/wiki/File:Looking_West_from_%22Witness%22_office,_St._James_Street,_Montreal,_QC,_1886,_copied_about_1900.jpg | Public domain (No restrictions) | Minh họa (Montreal ~1900) |
| `extra/p6-criminal-courts-nyc.jpg` | Tòa án Hình sự New York (*Criminal Courts Building*, Valentine's Manual) | ~1900 | New York, NY | Wikimedia Commons | https://commons.wikimedia.org/wiki/File:Criminal_Courts,_New_York_City,_Valentine%27s_Manual_(cropped).jpg | Public domain | Đúng địa điểm (tòa xử vụ án NY) |
| `extra/p6-racetrack-thoroughbred-1905.jpg` | Ảnh chân dung một người đàn ông trong sách *The American Thoroughbred* (1905) — **không phải trường đua, không dùng** | 1905 | Hoa Kỳ | Internet Archive Book Images (qua Commons) | https://commons.wikimedia.org/wiki/File:The_American_thoroughbred_(1905)_(14759362156).jpg | Public domain (No restrictions) | Không dùng |
| `extra/p7-ny-court-of-appeals-room.jpg` | Phòng xử Tòa Phúc thẩm Bang New York (*Court of Appeals Room*, Albany) | ~1900 | Albany, NY | NYPL / Wikimedia Commons | https://commons.wikimedia.org/wiki/File:New_York_State_Capitol,_Court_of_Appeals_Room_(3678941204).jpg | Public domain (No restrictions) | Đúng địa điểm (*People v. Miller*, 1902) |
| `extra/p7-ny-court-of-appeals-fireplace.jpg` | Phòng xử Court of Appeals, Albany (góc lò sưởi) | ~1900 | Albany, NY | Wikimedia Commons | https://commons.wikimedia.org/wiki/File:New_York_Court_of_Appeals_courtroom_fireplace.jpg | Public domain | Đúng địa điểm |
| `extra/p8-dont-be-ponzied-1920.jpg` | Áp phích cảnh báo "Don't Be Ponzied" (1920) | 1920 | Hoa Kỳ | Wikimedia Commons | https://commons.wikimedia.org/wiki/File:Don%27t_Be_Ponzied.jpg | Public domain | Đúng sự kiện (vụ Ponzi 1920) |
| `extra/p8-ponzi-1920-photo.jpg` | Ảnh Charles Ponzi (1920) | 1920 | Boston, MA | Wikimedia Commons | https://commons.wikimedia.org/wiki/File:Charles_Ponzi.jpg | Public domain | Đúng sự kiện (Ponzi 1920) |

### Phim tư liệu bổ sung (`public/en-ep01/film/` — không commit, sao lưu Drive)

| File | Mô tả | Năm | Nơi | Nguồn gốc | Link | Giấy phép | Đúng sự kiện hay minh họa |
|---|---|---|---|---|---|---|---|
| `film/1901-what-happened-1901.mp4` | *What Happened on Twenty-Third Street, New York City* (Edison, 320×240, 29.97 fps, 1:18, 4.8 MB) | 1901 | New York, NY | Edison / Internet Archive (`What_Happened_1901`) | https://archive.org/details/What_Happened_1901 | Public domain | Minh họa (phố NYC 1901) |
| `film/1901-csmha-000015.mp4` | *Pan-American Exposition, Buffalo, NY* & cảnh đám đông 1901–1903 (640×480, 29.97 fps, 7:51, 39.1 MB) | 1901 | New York State | Edison / Internet Archive (`csmha_000015`) | https://archive.org/details/csmha_000015 | Public domain | Minh họa (đám đông NY 1901) |
| `film/1903-silent-seeing-new-york-by-yacht.mp4` | *Seeing New York by Yacht* (cầu Brooklyn & cảng NY, 544×452, 29.97 fps, 3:18, 17.1 MB) | 1903 | New York, NY | Edison / Internet Archive (`silent-seeing-new-york-by-yacht`) | https://archive.org/details/silent-seeing-new-york-by-yacht | Public domain | Minh họa (cầu Brooklyn & NY 1903) |
| `film/1904-silent-how-a-french-nobleman-got-a-w.mp4` | *How a French Nobleman Got a Wife Through the 'New York Herald'* (598×446, 29.97 fps, 7:51, 39.1 MB) | 1904 | New York, NY | Edison / Internet Archive (`silent-how-a-french-nobleman-got-a-wife-through-the-new-york-herald-personal-columns`) | https://archive.org/details/silent-how-a-french-nobleman-got-a-wife-through-the-new-york-herald-personal-columns | Public domain | Minh họa (NYC 1904) |
