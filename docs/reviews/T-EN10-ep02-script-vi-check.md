# Soát kịch bản VI tập 2 (T-EN10)

- **Người soát:** Antigravity · **Ngày:** 02/12/2026 · **Kịch bản:** `research/en-01/ep02-snake-oil/script-vi.md` (S01–S56)
- **Tóm tắt lỗi phát hiện:** **4 P0**, **5 P1**, **5 P2**. (Không sửa `script-vi.md`.)

---

## 1. Bảng lỗi và góp ý

| Câu | Mức | Loại | Vấn đề | Bằng chứng (file + trang/leaf + nguyên văn) | Đề xuất |
|---|---|---|---|---|---|
| **S28, S48** | **P0** | dữ kiện + hình | **3 tờ báo PA trong `raw/ads/` KHÔNG có quảng cáo Clark Stanley's Snake Oil** (khớp nhầm từ khóa rời "Stanley" + "snake"). | ALTO XML `ocr/pa-sn83031981-1899-09-01-seq-6-alto.xml` ("Stanley Matthews" + "Our Friend the Snake"); `pa-sn86081854-1901-01-31-seq-1-alto.xml` ("Governor Stanley" + "Choctaw Snakes"); `pa-sn85038411-1919-03-14-seq-20-alto.xml` ("Stan Stanley" vaudeville + "Snake Robbed Turkey Nest"). | **Xóa khẳng định** "quảng cáo trên báo PA 1899–1919" và "chạy trên báo ít nhất 20 năm" (S28, S48); đổi hình S28 sang `book/stanley-ad-does-all-advertised.jpg` hoặc giao tìm lại báo PA bằng cụm chính xác `"Snake Oil Liniment"`. |
| **S02–S03** | **P0** | trích | Sách Stanley **không nhắc "bao tải" hay "nấu nó thành thuốc"** ở đoạn Chicago 1893; chỉ nói giết hàng trăm con rắn và làm thuốc trước mắt khán giả. | `ocr/stanley-1897.txt`, tr. 26 (leaf 45): *"during the World's Fair in Chicago in 1893, as an advertisement I made my Snake Oil Liniment in full view of the audience, killing hundreds of snakes which were shipped to me by my two brothers from my home in Texas."* | Bỏ chi tiết "thò tay vào bao tải" và "nấu" khỏi câu gắn nhãn `[S tr.26]` (hoặc tách rõ nếu có nguồn thứ cấp khác ở B3). |
| **S36** | **P0** | dữ kiện | Nói luật 30/06/1906 "lần đầu tiên ghi sai trên nhãn thuốc là phạm luật" dễ gây hiểu nhầm: luật 1906 bị Tòa Tối cao (*U.S. v. Johnson*, 1911) tuyên **không cấm lời quảng cáo công dụng sai**; phải tới **Sherley Amendment (23/08/1912)** mới cấm lời hứa chữa bệnh gian dối. | `ocr/fda-nj-1917.txt`, tr. 592: *"in violation of the Food and Drugs Act, **as amended**"* và *"falsely and fraudulently represented"*. | Nêu rõ 30/06/1906 là ngày **ký** luật, và bổ sung 1 ý về tu chính án 1912 (Sherley Amendment) giúp truy tố được lời quảng cáo chữa bệnh sai sự thật. |
| **S17** | **P0/P1** | hình + trích | 1) **Sai file hình:** ghi `book/stanley-p27-bio.jpg` (đây là tranh "Round-up Driving", leaf 46), còn bài *Boston Transcript* tr. 27 nằm ở **`book/stanley-p29-fair.jpg`** (leaf 48). 2) Chưa chính xác địa điểm: phóng viên tới **nhà riêng** (67 Park St., Beverly), nơi Stanley nuôi rắn trong phòng ngủ, còn màn mổ rắn diễn ra khi đi lưu diễn các thị trấn. | `book/stanley-p29-fair.jpg` (leaf 48, tr. 27): *"Down in Beverly, at No. 67 Park street... On stopping at a town... He kills the creature with cloriform, cuts it open, and shows where the fat lies..."* | Đổi hình sang `book/stanley-p29-fair.jpg`; sửa lời thành "tới nhà riêng ở Beverly" và "khi đi lưu diễn các thị trấn, ông đánh thuốc mê con rắn...". |
| **S13** | **P1** | hình + dữ kiện | Nhãn hình ghi `"Patent medicine ad, 1890s"` cho `shows/indian-tonics-fda180.jpg` chưa chuẩn: nửa trái là bìa biếm họa chính trị *Puck* ngày **02/11/1910** (về Theodore Roosevelt), nửa phải mới là tờ rơi quảng cáo *Kickapoo Indian Prairie Plant* (không ghi năm). | Mở trực tiếp `public/en-ep02/raw/shows/indian-tonics-fda180.jpg`: góc trên trái ghi *"PUCK BUILDING, New York, November 2nd, 1910"*. | Crop lấy nửa phải (quảng cáo Kickapoo thật) hoặc ghi nhãn `"Puck (1910) & Kickapoo Indian Medicine ad"`. |
| **S31** | **P1** | trích + hình | Ảnh `colliers/gaf-1906-p3-75m.jpg` là **trang 6** (leaf 9, hợp đồng *Cheney Medicine Co.* với *Emporia Gazette*, 14/06/1904), không phải trang 3 (tên file gây hiểu nhầm). Mục "Red Clause" bắt đầu từ tr. 5–6. | Mở `colliers/gaf-1906-p3-75m.jpg` (tr. 6): *"It is mutually agreed that this Contract is void, if any law is enacted by your State restricting or prohibiting the manufacture or sale of proprietary medicines."* | Giữ ảnh này cho S31 (đúng hợp đồng Red Clause), nhưng sửa nhãn trích thành `[Adams tr.6]`; lưu ý sách in lại bằng chữ in đậm (*"shown in heavy type"*), không in mực đỏ trên trang sách đen trắng. |
| **S34** | **P1** | hình + dữ kiện | Đang dùng `colliers/kemble-deaths-laboratory-1905.jpg` (bản `.gif` cũ 765×1248), trong khi `raw/colliers/` đã có bản phân giải cao **`colliers/nostrum-menace-cartoon-fda019.jpg`** (5702×7200). Ngoài ra tranh này đăng trên *Collier's* ngày **03/06/1905** (bài mở đầu của Adams đăng ngày **07/10/1905**). | `public/en-ep02/raw/colliers/nostrum-menace-cartoon-fda019.jpg` (chú thích FDA/LoC: *Collier's*, June 3, 1905). | Đổi hình sang `colliers/nostrum-menace-cartoon-fda019.jpg` để phóng chậm không vỡ nét. |
| **S06** | **P1** | dữ kiện | Ghi "Hai mươi ba năm sau" (1893 → 1916): lô thuốc bị thu mẫu vận chuyển ngày **09/01/1915** (22 năm sau 1893), truy tố và phạt năm **1916** (23 năm sau). | `ocr/fda-nj-1917.txt`, tr. 592: shipment *"January 9, 1915"*, information *"May 20, 1916"*, plea *"June 15, 1916"*. | Đổi thành "Hơn hai mươi năm sau" (*"More than twenty years later"*) để vừa gọn vừa tránh lệch 1915/1916. |
| **Phần 2** | **P1** | luật nội dung | Phần 2 (S15–S19) mới có **1** hình rõ ràng không phải trang chữ (`fair/chicago-1893-midway-views.jpg`); S17 là trang chữ `stanley-p29-fair.jpg`, S19 là `QuestionCard` trên nền trang quảng cáo mờ. | Luật `docs/CHANNEL.md`: mỗi phần cần ≥ 2 hình không phải trang chữ. | Chèn thêm `film/coney-island-1903.mp4` (illustrative: đám đông hội chợ/giải trí 1903) ở S18 hoặc tranh `book/stanley-p27-bio.jpg` để đạt ≥ 2. |
| **S11** | **P2** | trích | Sách Stanley viết là người **"Moki"** (cách gọi cũ thời 1897 của người Hopi) tại **"Wolpi"** (Walpi, Arizona). | `ocr/stanley-1897.txt`, tr. 26: *"to the Moki, Pueblos at Wolpi, Arizona... I lived with the Moki tribe two years and five months"*. | Dùng "người Hopi" là chuẩn và tôn trọng hiện đại; bản EN có thể ghi chú nhỏ nếu hiện trang sách có chữ "Moki". |
| **S19, S47, S56** | **P2** | nhịp | 3 câu hỏi mở viết sẵn bằng tiếng Anh ngay trong kịch bản VI — tốt, khớp luật không nài like/sub. Câu S19 (25 từ) hơi dài chút khi đọc to, cần ngắt nhịp rõ bằng dấu chấm. | S19: *"If you'd been standing in that crowd, a real snake, a real cowboy, fifty cents a bottle: would you have bought one? Tell me in the comments."* | Tách 2 câu ngắn khi chuyển sang EN để đọc tự nhiên. |
| **S23** | **P2** | nhịp | Câu trích dịch hơi dài (32 chữ tiếng Việt), dễ hụt hơi nếu đọc liền. | `ocr/stanley-1897.txt`, leaf 68: *"The most remarkable curative discovery ever made in any age or country. A Liniment that penetrates muscle, membrane and tissue to the very bone."* | Tách thành 2 nhịp hình (câu 1 trên trang sách, câu 2 `PullQuote`). |
| **S30** | **P2** | hình | Chưa có bản scan trang 3 *The Great American Fraud* trong `raw/colliers/` (file `gaf-1906-p3-75m.jpg` thực ra là trang 6). S30 hiện dùng `BigNumber "$75,000,000"` nên vẫn ổn. | `greatamericanfra00adam` leaf 9 = tr. 6; câu *"seventy-five millions"* ở tr. 3 (leaf 6). | Nếu muốn hiện trang 3 gốc ở S30/S33 thì tải thêm leaf 6 của `greatamericanfra00adam`. |
| **S55** | **P2** | dữ kiện | Hồ sơ `research/en-01/ep01-ponzi/research-outline.md` đã có; câu S55 chỉ nêu "Boston năm 1920" và "Charles Ponzi" là khớp dữ kiện đã kiểm ở tập 1. | `research/en-01/ep01-ponzi/research-outline.md`, `ep01-miller/sources.md`. | Giữ nguyên, rất gọn và không hứa lịch ("Lần tới"). |

---

## 2. Nguyên văn tiếng Anh cho mọi câu có nhãn nguồn (để Claude dùng cho bản EN)

| Câu | Nhãn | Trang/Leaf | Nguyên văn gốc (≤ 40 chữ) |
|---|---|---|---|
| S02–S03, S15 | [S tr.26] | tr. 26 (leaf 45) | *"during the World's Fair in Chicago in 1893, as an advertisement I made my Snake Oil Liniment in full view of the audience, killing hundreds of snakes which were shipped to me by my two brothers from my home in Texas."* |
| S04, S21 | [S leaf 63] | leaf 63 | *"GOOD FOR MAN AND BEAST... PRICE, 50 CENTS PER BOTTLE. FOR SALE BY ALL DRUGGISTS."* |
| S05, S08 | [S leaf 0, 2] | leaf 0, 2 | *"THE LIFE AND ADVENTURES OF THE AMERICAN COW-BOY... By CLARK STANLEY, BETTER KNOWN AS THE RATTLE-SNAKE KING. PUBLISHED BY CLARK STANLEY. 1897."* (bìa: *"TEN CENTS"*) |
| S09 | [S tr.26] | tr. 26 (leaf 45) | *"I was born in Abilene, Taylor County, Texas, and at the age of fourteen I took my first trip up the trail and followed the life of a Cow-boy for eleven years."* |
| S11 | [S tr.26] | tr. 26 (leaf 45) | *"I lived with the Moki tribe two years and five months... he gave me the secret of making the Snake Oil Medicine, which is now named Clark Stanley's Snake Oil Liniment."* |
| S17 | [BT] | tr. 27 (leaf 48) | *"He kills the creature with cloriform, cuts it open, and shows where the fat lies, explaining how the fat is made into oil and the oil into liniment. Then he sells the liniment."* |
| S22 | [S leaf 66] | leaf 66 | *"Clark Stanley's Snake Oil Liniment is the only known remedy that will cure Paralysis."* |
| S23 | [S leaf 68] | leaf 68 | *"The most remarkable curative discovery ever made in any age or country. A Liniment that penetrates muscle, membrane and tissue to the very bone."* |
| S24 | [S leaf 71] | leaf 71 | *"You have heard about Lumbago 'cures' before. You tried them, and you've still got Lumbago."* |
| S26 | [S leaf 67] | leaf 67 | *"It promises only what it can do under proof and does all it promises to do in the cure of pain."* |
| S30 | [Adams tr.3] | tr. 3 | *"Gullible America will spend this year some seventy-five millions of dollars in the purchase of patent medicines."* |
| S31 | [Adams tr.6] | tr. 6 (leaf 9) | *"It is mutually agreed that this Contract is void, if any law is enacted by your State restricting or prohibiting the manufacture or sale of proprietary medicines."* |
| S33 | [Adams tr.3] | tr. 3 | *"Should the newspapers, the magazines and the medical journals refuse their pages to this class of advertisements, the patent medicine business in five years would be as scandalously historic as the South Sea Bubble."* |
| S38, S40–S42, S44–S46 | [NJ] | tr. 592 (leaf 49) | *"consist principally of a light mineral oil (petroleum product) mixed with about 1 per cent of fatty oil (probably beef fat) capsicum, and possibly a trace of camphor and turpentine... plea of nolo contendere... fine of $20."* |

---

## 3. Kết luận 12 dòng mục "Dữ kiện cần kiểm"

| Câu | Nội dung cần kiểm | Kết luận | Chi tiết |
|---|---|---|---|
| S01 | Số khách hội chợ Chicago 1893 | **Đúng** | Hơn 27 triệu lượt khách (nguồn phổ biến/Wikipedia; dùng "hàng triệu người" là an toàn). |
| S06 | Khoảng cách 1893 → 1916 (23 năm) | **Cần chỉnh** | Vận chuyển mẫu 01/1915 (22 năm), truy tố & phạt 06/1916 (23 năm). Nên nói "hơn hai mươi năm". |
| S10 | Năm lập Abilene, TX; năm sinh Stanley | **Đúng (Abilene) / Thứ cấp (năm sinh)** | Abilene, TX thành lập năm **1881** (tuyến đường sắt T&P); các nguồn thứ cấp ghi Stanley sinh ~1854 (không có trong sách 1897). |
| S13 | Năm và nguồn tờ "Indian tonics" | **Sai nhãn hiện tại** | Ảnh `indian-tonics-fda180.jpg` ghép bìa *Puck* **02/11/1910** (trái) và tờ rơi *Kickapoo Indian Prairie Plant* không ghi năm (phải). |
| S29 | Ngày số đầu "The Great American Fraud" | **Đúng (10/1905)** | Số mở đầu đăng trên *Collier's* ngày **07/10/1905** (xác nhận từ nguồn FDA/Britannica/Gutenberg). |
| S31 | Nội dung "Red Clause", số trang | **Đúng nội dung / Trang 6** | Nguyên văn ở mục 2 trên; ảnh hợp đồng nằm tại **trang 6** (`gaf-1906-p3-75m.jpg`), phần chữ giải thích từ tr. 5–6. |
| S34 | Năm, số báo bìa "Death's Laboratory" | **Đúng (1905)** | Tranh của E. W. Kemble đăng trên *Collier's Weekly* ngày **03/06/1905** (trước loạt bài của Adams 4 tháng). |
| S35 | Năm bắt đầu "Poison Squad" | **Đúng (1902)** | Bắt đầu năm **1902** tại USDA Bureau of Chemistry dưới quyền TS. Harvey W. Wiley (nguồn FDA History). |
| S36 | Ngày 30/06/1906 & phạm vi luật | **Sai phạm vi (P0)** | 30/06/1906 là ngày Tổng thống Roosevelt **ký** luật. Luật 1906 ban đầu không cấm lời quảng cáo công dụng sai (*U.S. v. Johnson*, 1911); phải tới **Sherley Amendment (23/08/1912)** mới xử được vụ Stanley. |
| S44 | Lý do "misbranded" trong NJ 4944 | **Đúng** | NJ 4944 tr. 592: nhãn và sách kèm theo *"falsely and fraudulently represented it as a remedy for all pain and lameness, for rheumatism... partial paralysis... when, in truth and in fact, it was not."* |
| S50 | Mốc nghĩa bóng "snake oil" trong từ điển | **Không thấy nguồn gốc** | Chỉ thấy nguồn thứ cấp trích OED (1830s nghĩa đen; nghĩa bóng phổ biến thập niên 1920). Cách diễn đạt hiện tại ở S50 ("Ngày nay...") an toàn, không gán Stanley "sinh ra" từ này. |
| S55 | Chi tiết Ponzi giới thiệu tập sau | **Đúng** | "Boston năm 1920" và tên "Charles Ponzi" khớp hoàn toàn hồ sơ tập 1 và `ep01-ponzi/research-outline.md`. |

---

## 4. Soát luật nội dung (`docs/CHANNEL.md`)

- **Tên kênh:** 0 lần xuất hiện → **Đạt**.
- **Hứa lịch:** Không dùng "tuần tới", dùng "Lần tới" (S55) → **Đạt**.
- **3 câu hỏi mở (S19, S47, S56):** Đúng chuẩn đặt người xem vào tình huống, không nài like/sub → **Đạt**.
- **Hình người bản địa:** Chỉ dùng ở S13 để chỉ ra chiêu quảng cáo bịa, không làm điểm nhấn → **Đạt** (cần sửa nhãn/crop ảnh `indian-tonics-fda180.jpg`).
- **Hình không phải trang chữ mỗi phần (yêu cầu ≥ 2):** Mở đầu (3), Phần 1 (2), **Phần 2 (1 — thiếu 1)**, Phần 3 (≥ 5), Phần 4 (≥ 5), Kết (2).
