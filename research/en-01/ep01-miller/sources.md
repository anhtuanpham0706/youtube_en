# EP01 Miller — sổ nguồn tư liệu và shotlist (01/12/2026)

- **Thư mục tư liệu:** `video-studio/public/en-ep01/raw/`. Báo nằm trong `raw/news/`, mỗi trang báo có kèm file `.alto.xml` ghi tọa độ từng dòng chữ để dựng khung gạch chân.
- **Contact sheet:** `video-studio/public/en-ep01/contact-sheet-raw.jpg`.
- **Giọng nháp:** `video-studio/public/en-ep01/vo/`.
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

> Ghi chú 01/12: tên `train-pXXX-*.jpg` bên dưới là tên cũ; file thật là `raw/train/pXXX.jpg`. Bản dựng thật nằm ở `video-studio/src/episodes/EnEp01Miller.tsx` (mỗi cảnh ghi rõ trang và câu). (dựng theo skill `style-archival-crowd-doc`)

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
