# Tập 1 bản v5: phương án nâng cấp hình, hiệu ứng, câu hỏi mở

- **Người viết:** Claude Code, 02/12/2026 · **Theo ý anh Tuấn:** thêm hình sinh động, thêm hiệu ứng, bỏ tên kênh, thêm câu hỏi mở.
- **Hiện trạng v4:** 54 cảnh là trang sách/báo (`doc()`), khoảng 67 % thời lượng là trang sách Train. Chưa dùng: `Print`, `PrintStack`, `Clipping`, `SplitCompare`, `PullQuote`, `Pin`, `Route`, `PanWide`, `Spotlight`, `Stamp`.
- **Mục tiêu v5:** trang chữ ≤ 50 %, mỗi phần ≥ 2 hình không phải trang chữ, có phim tư liệu ở cảnh mở, không tên kênh, 3 câu hỏi mở (Q1 giữa phần 1, Q2 phần 7, Q3 cuối).

## 1. Trình tự (gộp để chỉ đọc giọng và render một lần)

| # | Việc | Ai | Task |
|---|---|---|---|
| 1 | Tìm tư liệu bổ sung theo mục 3 | Antigravity | T-EN07 |
| 2 | Duyệt sửa lời (mục 2) + chốt giọng kênh | Anh Tuấn | — |
| 3 | Viết shotlist v5 (thay/chen cảnh, hiệu ứng mới) | Claude Code | — |
| 4 | Đọc lại giọng (nếu đổi lời/giọng), thêm hiệu ứng vào `en-fx`, dựng, render v5 | Antigravity | T-EN08 |
| 5 | `cut-reviewer` → anh Tuấn duyệt | Claude Code, anh Tuấn | — |

Nếu anh Tuấn chốt ElevenLabs trước bước 4 thì đọc lại cả tập bằng giọng mới trong cùng lượt (khoảng 12.100 credit + phần lời mới).

## 2. Sửa lời (đã ghép vào `script-en.md` v3 ngày 02/12/2026 cùng các sửa theo T-EN13; số câu đổi, xem `id-map-v3.json`) (✅ anh Tuấn duyệt cả S109, bỏ S111, Q1–Q3, 02/12/2026)

| Câu | Hiện tại | Đề xuất |
|---|---|---|
| S109 | Next week, the man who gave English another word for a fake: the real snake oil salesman. | **Next time**, the man who gave English another word for a fake: the real snake oil salesman. |
| S111 | This is Sold to the Crowd. | *(bỏ, thay bằng câu hỏi cuối Q3)* |
| Q1, sau S20 | — | So here's a question for you. If a friend showed you a receipt, and a real dollar, every Monday… how many Mondays would you wait before handing over your own ten? |
| Q2, sau S98 | — | Train asked that in nineteen oh eight. So now I'm asking you. The clerk at the desk, or the lawyer behind him? Tell me in the comments. |
| Q3, thay S111 | — | A promise. A few real payments. A crowd. Where have you seen this script play out in your own lifetime? |

Ghi chú: Q2 dựa trên câu hỏi Train tự đặt ở S98 (có nguồn [T151]), không thêm dữ kiện mới. Q1, Q3 là câu hỏi, không khẳng định dữ kiện.

Màn hình: bỏ dòng "SOLD TO THE CROWD" ở thẻ tựa (`ThesisCard`) và dòng "Sold to the Crowd" ở màn kết (`EpEndCard`); đổi "NEXT WEEK" thành "NEXT TIME". Khi đọc Q1–Q3, hiện câu hỏi lên màn hình (chữ to, nền tối, biểu tượng bình luận đơn giản) để người xem nhớ mà comment.

## 3. Tư liệu cần tìm thêm (T-EN07)

Mốc giờ theo v4. "Có" = đã có trong `raw/`.

| Phần | Giờ | Hiện có | Cần tìm |
|---|---|---|---|
| Cold open | 0–66 s | trang Train | **Phim tư liệu** phố New York/Brooklyn 1896–1905 (Edison, Biograph; archive.org, Wikimedia Commons); ảnh dãy nhà có bậc thềm (stoop) Brooklyn khoảng 1900; ảnh/tranh đám đông chen trước ngân hàng 1890–1910 |
| 1. Ten dollars | 66–133 s | Train, Harper's 1885 | Tranh/ảnh **bucket shop** hoặc máy ticker 1890s; ảnh hội **Christian Endeavor** 1890s (đại hội, huy hiệu); tờ **$10 cũ** trước 1900 (ảnh bảo tàng, không phải tiền đang lưu hành) |
| 2. The machine | 133–192 s | BigNumber | Đồ họa tự dựng là chính (mục 4); thêm ảnh **sổ cái/biên nhận** cũ 1890s |
| 3. The crowd | 192–319 s | Train, báo PA 1899 | **Bản đồ Brooklyn khoảng 1899** có Floyd Street; **quảng cáo "syndicate"/đầu tư** trên báo 1899; ảnh **bưu điện/bao thư** 1890s |
| 4. The lawyer | 319–373 s | Train | **Chân dung Robert A. Ammon** (báo 1900–1903); ảnh **Wall Street** khoảng 1899 |
| 5. The run | 373–512 s | Train | **Boston Post** 1899 (tít về Miller nếu có); ảnh **Montreal** khoảng 1900 (Miller trốn sang Canada); cảnh **cảnh sát New York** 1890s |
| 6. The man who kept the money | 512–688 s | Train, Sing Sing, Raymond St | **Trường đua** Sheepshead Bay / Gravesend khoảng 1899; **tòa án** New York khoảng 1900 |
| 7. The verdict | 688–770 s | Train | Tòa **Court of Appeals** Albany; tít báo về bản án Ammon 1903 |
| 8. Nineteen twenty | 770–858 s | Ponzi (Bain 1915), báo PA 1920 | Thêm ảnh **Ponzi 1920** và **đám đông trước văn phòng Ponzi ở Boston 1920**; ảnh **Rockville Centre** khoảng 1920 |

Ưu tiên nguồn: Wikimedia Commons (ghi giấy phép), archive.org, Pennsylvania Newspaper Archive. Chronicling America/LoC chặn bot: ghi tên + link để anh Tuấn tải tay.

## 4. Hiệu ứng thêm (dựng ở T-EN08, theo shotlist v5)

| Hiệu ứng | Dùng ở | Ghi chú |
|---|---|---|
| `FilmClip` (mới): phim tư liệu có `FilmLook`, chỉnh tốc độ quay tay về tự nhiên | Cold open, cảnh đông người | Nhãn nguồn + năm |
| `MoneyFlow` (mới, "Illustration"): tiền người mới chảy sang trả lãi người cũ, hàng người dài ra | Phần 2 (S21–S26) | Thay cảnh chữ hiện tại |
| `QuestionCard` (mới): câu hỏi mở chữ to + biểu tượng bình luận | Q1, Q2, Q3 | Hiện đúng lúc đọc |
| `PrintStack`, `Print` (có sẵn) | Quảng cáo, ảnh nhóm Christian Endeavor | |
| `Clipping` (có sẵn) | Tít báo 1899, 1903, 1920 | Thay một số cảnh `doc()` toàn trang |
| `Pin` + `Route` (có sẵn) | Bản đồ Brooklyn (Floyd Street), đường trốn Brooklyn → Montreal | |
| `SplitCompare` (có sẵn) | Miller 1899 vs Ponzi 1920: 10 %/tuần vs 50 %/45 ngày | Phần 8 |
| `PullQuote` (có sẵn) | Câu Miller nói năm 1920 (S103–S104) | |
| `Stamp` (có sẵn) | "SWINDLE", "INDICTED" trên tài liệu | Tối đa 2 lần |
