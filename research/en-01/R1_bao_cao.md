# R1 — Kênh tiếng Anh từ tư liệu thật + giọng AI: tổng hợp và đề xuất (không chốt)

**Ngày:** 30/11/2026. **Người viết:** Claude Code. **Task:** T-EN01 (P7 + P9).
**Dữ liệu gốc:** `research/en-01/gemini/` (file 1–7, 6A–6E, ma trận `6-matrix.md`). Biên bản kiểm số liệu ở `gemini/CHECKLOG.md`.
**Ký hiệu:** [Q] = quan sát, có link hoặc số đo. [S] = suy luận của em.

**Định nghĩa cố định:**
- *Video đủ điều kiện:* tiếng Anh, dài ≥10 phút, đăng sau 30/11/2024.
- *Trống:* 0–2 video đủ điều kiện, không video nào ≥100K view.
- *Nông:* 3–9 video đủ điều kiện, hoặc 1–2 video ≥100K view.
- *Bão hòa:* ≥3 video ≥100K view, hoặc ≥1 video ≥1M view.
- *Kênh nhỏ chen được:* kênh dưới 100K sub có video ≥100K view, đăng sau 30/11/2025.

---

## 1. Kết luận ngắn

1. **[S] Hướng đáng làm nhất là "tiền và đám đông trong lịch sử":** bong bóng, lừa đảo đã xét xử, MLM cũ. Kênh dùng hồ sơ gốc để kể: hồ sơ tòa án, SEC, báo cũ. Đây là định dạng điểm cao nhất (80/100).
   - [Q] Chủ đề ở mức Nông.
   - [Q] Có mẫu kênh nhỏ thành công: Adam's Axiom, 42K sub, video 319K view.
   - [S] Tư liệu phần lớn là văn bản công cộng, ít rủi ro bản quyền.
   - [Q] 5 kênh lớn cùng mảng gần như chỉ làm chuyện thời sự (AI, nợ công, chuỗi nhà hàng). Không kênh nào kể chuyện tiền bạc *trước 1990* (6E).
2. **[S] Hướng thứ hai là quảng cáo và văn hóa tiêu dùng xưa**, dựng từ phim quảng cáo và phim công nghiệp cũ.
   - [Q] Kênh Dear Old Blighty, 75,5K sub, có video 124K view, dài 27 phút, đăng 09/2026. Ít đối thủ.
   - [Q] Rủi ro: một số quảng cáo vẫn còn bản quyền (nhạc, nhân vật, nhãn hiệu).
3. **[S] Hướng thứ ba là Chiến tranh Lạnh, góc ít người kể, dựng từ phim chính phủ Mỹ.**
   - [S] Tư liệu an toàn nhất.
   - [Q] Bằng chứng kênh nhỏ chen được mới chỉ có ở dạng video tổng hợp 3 giờ.
4. **[S] Không nên làm:**
   - Thị trấn ma: các kênh thắng đều tự đi quay tại hiện trường.
   - Tâm lý tiêu tiền: nhu cầu thấp, lại dính chính sách "AI tư vấn tài chính".
   - Thời sự tài chính, tức 10 góc mà 6E gợi ý (BNPL, lừa đảo tiền ảo…): không có tư liệu lưu trữ, phải dùng stock footage, đúng loại YouTube xếp rủi ro "inauthentic" cao.
5. **[S] Giọng AI dùng được**, nhưng phát âm sai tên riêng và sai một dữ kiện là hai cách lộ AI nhanh nhất (`5-video-teardown.md`). Mỗi tập phải qua `fact-checker` và có bảng phát âm tên riêng.

---

## 2. Chấm điểm 21 định dạng (P9)

**Trọng số:**
- Khoảng trống / kênh nhỏ chen được: 25%
- Nhu cầu: 20%
- Tư liệu hợp pháp và rủi ro: 25%
- Công biên tập thấp: 15%
- Giá trị gia tăng: 15%

Mỗi tiêu chí chấm từ 1 đến 5. Tổng điểm quy về thang 100. Toàn bộ điểm là [S], dựa trên dữ liệu ở cột "Căn cứ".

| # | Định dạng | Trống | Nhu cầu | Pháp lý | Công | Giá trị | Điểm | Căn cứ chính |
|---|---|---|---|---|---|---|---|---|
| 7 | Hồ sơ gốc: gian lận, bong bóng | 4 | 4 | 4 | 3 | 5 | **80** | 6A chủ đề 1 và 4 ở mức Nông. Adam's Axiom 319K. Văn bản tòa án và SEC là tài liệu công cộng (4-policy B, 3C) |
| 19 | Số liệu theo dòng thời gian | 3 | 3 | 5 | 4 | 4 | **76** | Biểu đồ tự dựng có rủi ro thấp nhất (4-policy B). Dữ liệu BLS, OWID, World Bank (3C) |
| 1 | Phim quân sự/hàng không từ NARA | 3 | 4 | 5 | 3 | 3 | **74** | 6C chủ đề 7 Nông. Mark Felton, Dark Docs trên 1M sub (2a-2) |
| 11 | Nghịch lý địa lý | 2 | 4 | 5 | 3 | 4 | **72** | RealLifeLore và Geography By Geoff đã chiếm chỗ (file 5) |
| 21 | Phản biện ngộ nhận bằng tư liệu gốc | 3 | 3 | 4 | 3 | 5 | **71** | Bình luận người xem lớn tuổi hay sửa chi tiết sai (5, bài học 6) |
| 20 | Phim tuyên truyền, huấn luyện, quảng cáo cổ | 4 | 3 | 3 | 4 | 4 | **71** | Dear Old Blighty 124K (đã đo lại). Tư liệu Prelinger, phải kiểm từng phim (3A) |
| 2 | Tư liệu NASA kèm thuyết minh | 3 | 3 | 5 | 3 | 3 | **70** | Phải ghi NASA là nguồn, không dùng logo (đã kiểm trang nasa.gov) |
| 13 | Bản đồ học, biên giới | 3 | 2 | 5 | 3 | 4 | **69** | 1-formats |
| 12 | Tour bản đồ, lãnh thổ lạ | 2 | 3 | 5 | 4 | 3 | **68** | 1-formats |
| 16 | Tai nạn hàng không/đường sắt | 2 | 4 | 4 | 3 | 4 | **67** | Báo cáo NTSB là tài liệu công cộng. Mảng đông kênh |
| 14 | Thảm họa công nghiệp | 2 | 4 | 4 | 3 | 4 | **67** | 6D Bão hòa. USCSB 682K, Plainly Difficult |
| 10 | Địa chính trị bằng bản đồ | 1 | 4 | 5 | 3 | 4 | **67** | Wendover, RealLifeLore (6E) |
| 9 | Lịch sử công nghiệp sản xuất | 3 | 3 | 4 | 3 | 3 | **65** | 1-formats |
| 5 | Hồ sơ nguyên mẫu khí tài | 3 | 3 | 4 | 3 | 3 | **65** | 1-formats |
| 4 | Lịch sử quân sự trên ảnh tĩnh | 3 | 3 | 4 | 4 | 2 | **65** | Rủi ro bị coi là "slideshow" (4-policy B) |
| 6 | Rise & fall tập đoàn | 2 | 5 | 3 | 3 | 3 | **63** | Company Man và Modern MBA chiếm chỗ (6E) |
| 18 | Vụ án đã khép từ hồ sơ tòa | 2 | 4 | 3 | 3 | 3 | **59** | Mảng true crime rất đông |
| 15 | Lỗi kết cấu, siêu dự án | 2 | 4 | 3 | 3 | 3 | **59** | 6D chủ đề 8 Bão hòa |
| 8 | Thương hiệu/cửa hàng biến mất | 3 | 4 | 2 | 3 | 3 | **59** | List 25 1,16M. Her Style Audit 367K. Ảnh sản phẩm khó dùng hợp pháp |
| 17 | Băng thẩm vấn công khai | 2 | 5 | 2 | 3 | 2 | **55** | Nhạy cảm, nhiều kênh lớn |
| 3 | Biên niên sử từ newsreel | 3 | 3 | 2 | 3 | 2 | **52** | British Pathé bán giấy phép (3B) |

**Top 5 định dạng:**
1. #7 Hồ sơ gốc: gian lận, bong bóng
2. #19 Số liệu theo dòng thời gian
3. #1 Phim quân sự/hàng không từ NARA
4. #20 Phim tuyên truyền, quảng cáo cổ
5. #21 Phản biện ngộ nhận

Định dạng #11 (72 điểm) đứng trên #20 và #21, nhưng em để ngoài top 5 vì mảng này đã có kênh lớn chiếm chỗ.

**Top 10 cặp định dạng × chủ đề** [S]:

| # | Cặp | Vì sao |
|---|---|---|
| 1 | #7 × bong bóng tài chính | Mức Nông. Có mẫu kênh nhỏ. Có báo cũ và biểu đồ giá |
| 2 | #7 × lừa đảo đã xét xử | Mức Nông. Hồ sơ tòa và SEC là tài liệu công cộng |
| 3 | #20 × quảng cáo, tiêu dùng xưa | Có kênh nhỏ chen được (Dear Old Blighty) |
| 4 | #1/#20 × Chiến tranh Lạnh góc ít người kể | Phim phòng vệ dân sự, phim huấn luyện là tư liệu chính phủ |
| 5 | #19 × lịch sử tiền tệ, lạm phát | Mức Nông với kênh tiếng Anh. Biểu đồ tự dựng |
| 6 | #7 × MLM và nhượng quyền thời trước | Modern MBA chỉ làm thời nay. Hồ sơ FTC cũ |
| 7 | #21 × đời sống Mỹ thế kỷ 20 | Đối trọng với loạt video hoài niệm AI làm sai chi tiết |
| 8 | #2 × chạy đua vũ trụ góc ít người kể | Tư liệu NASA |
| 9 | #14 × thảm họa công nghiệp, dùng tư liệu USCSB | Mảng bão hòa, nhưng tư liệu chính phủ rất tốt |
| 10 | #8 góc hẹp × thương hiệu biến mất của một ngành | Her Style Audit cho thấy góc hẹp vẫn chen được |

---

## 3. Ba mô hình kênh (đề xuất, chưa chốt)

Tên tập chỉ là gợi ý, **chưa kiểm dữ kiện**.

### Mô hình A — "Crowd Traps" (tiền và đám đông trong lịch sử)
- **Lời hứa:** Mỗi tuần một lần đám đông mất tiền, kể lại từ chính giấy tờ gốc.
- **Nhịp:** 1 tập/tuần, 15–20 phút.
- **Tập mẫu:**
  1. Cơn sốt đất Florida thập niên 1920
  2. Vụ bê bối dầu salad năm 1963
  3. Holiday Magic và cuộc truy quét MLM của FTC thập niên 1970
  4. Beanie Babies: bong bóng đồ chơi
  5. Charles Ponzi đọc từ báo năm 1920
- **Nguồn:** Chronicling America, Library of Congress, hồ sơ SEC/tòa án (CourtListener), BLS/FRED (chỉ chuỗi không ghi bản quyền), biểu đồ tự dựng.
- **Điểm mạnh:** điểm định dạng cao nhất. 5 kênh lớn không làm chuyện tiền bạc trước 1990.
- **Rủi ro:** không được nói giọng tư vấn đầu tư. Chính sách "AI personas" cấm AI tư vấn tài chính (4-policy). Kênh chỉ kể lịch sử, không khuyên mua bán.

### Mô hình B — "Sold to America" (quảng cáo và tiêu dùng xưa)
- **Lời hứa:** Quảng cáo thế kỷ 20 đã bán cho người Mỹ những gì, xem bằng chính thước phim gốc.
- **Nhịp:** 1 tập/tuần, 15–25 phút.
- **Tập mẫu:**
  1. Thời mỹ phẩm chứa radium
  2. Bác sĩ trong quảng cáo thuốc lá
  3. Tiệc Tupperware
  4. Quảng cáo ăn kiêng thập niên 1950
  5. Phim "nhà bếp tương lai" của các hãng
- **Nguồn:** Prelinger/Internet Archive (kiểm từng phim), LoC, Chronicling America, Smithsonian CC0.
- **Điểm mạnh:**
  - [Q] Có kênh nhỏ chen được.
  - [S] Khán giả Mỹ lớn tuổi, RPM cao.
  - [S] Công biên tập thấp hơn A.
- **Rủi ro:** nhãn hiệu và nhạc trong quảng cáo. Content ID claim nhầm. Phải có sổ ghi nguồn của từng đoạn tư liệu.

### Mô hình C — "Cold War Paper Trail"
- **Lời hứa:** Những chuyện Chiến tranh Lạnh ít ai kể, dựng từ phim và hồ sơ chính phủ Mỹ.
- **Nhịp:** 1 tập mỗi 1–2 tuần, 20–30 phút.
- **Tập mẫu:**
  1. Camp Century, căn cứ dưới băng Greenland
  2. Hầm trú ẩn Quốc hội dưới khách sạn Greenbrier
  3. Phim "Duck and Cover" và nước Mỹ phòng vệ dân sự
  4. Bom thất lạc Palomares
  5. Đường dây nóng Washington–Moscow
- **Nguồn:** NARA, DVIDS (mô tả phải có dòng non-endorsement disclaimer), FedFlix, NASA.
- **Điểm mạnh:** tư liệu an toàn nhất.
- **Rủi ro:** kênh quân sự lớn đông (Mark Felton, Dark Docs). Kênh nhỏ mới chỉ thắng bằng video tổng hợp dài.

[S] **Em nghiêng về A, và lấy B làm chủ đề phụ.** Tập "quảng cáo lừa người tiêu dùng" nằm ngay giữa hai hướng, nên có thể thử trước để xem phản ứng.

---

## 4. Quy trình và công cụ (P7)

Áp dụng cho định dạng #7, #19, #20, #1 và #21.

| Bước | Làm gì | Tự động bằng repo? | Ước tính giờ/tập 15 phút [S] |
|---|---|---|---|
| 1. Chọn đề tài | Đối chiếu ma trận và lịch ngày kỷ niệm (bài học 8, file 5) | Không | 1 |
| 2. Nghiên cứu | Đọc hồ sơ gốc, ghi dữ kiện kèm link | Một phần: subagent `fact-checker` | 3–5 |
| 3. Kịch bản | Viết bản gốc tiếng Anh (~2.200 từ). Mở đầu theo 3 khuôn ở file 5. Có luận điểm riêng | Không, làm tay | 3–4 |
| 4. Kiểm dữ kiện | `fact-checker` soát toàn bộ kịch bản | Có | 0,5 |
| 5. Bảng phát âm | Tên riêng và địa danh, kèm cách đọc | Một phần | 0,5 |
| 6. Giọng đọc | ElevenLabs qua `video-studio/scripts/elevenlabs_api.py`. Nghe soát toàn bộ | Có, nghe soát làm tay | 1 |
| 7. Tìm và tải tư liệu | Tải từ nguồn được phép. Ghi **sổ nguồn** (link, giấy phép, ngày tải) cho mỗi đoạn | Làm tay, chỉ tự động được phần tải | 3–5 |
| 8. Biểu đồ, bản đồ, văn bản gạch chân | Dựng bằng Remotion. Đây là phần giá trị gia tăng chính | Có (Remotion, Python) | 2–4 |
| 9. Dựng | Ghép tư liệu theo lời đọc bằng Remotion/ffmpeg, áp luật dựng hiện có | Một phần (`build_episode.py`, `episode_captions.py`) | 2–3 |
| 10. Soát bản dựng | Subagent `cut-reviewer` | Có | 0,5 |
| 11. Đóng gói | Thumbnail, mô tả có nguồn và disclaimer, chương | Một phần (`episode_thumb.py`, `episode_chapters.py`) | 1 |
| **Tổng** | | | **~18–26 giờ/tập** |

**Cần làm mới trước tập 1:**
- (a) Mẫu **sổ nguồn tư liệu** (CSV) và script in danh sách nguồn vào mô tả video.
- (b) Bộ khung Remotion cho văn bản gạch chân, biểu đồ giá và bản đồ, theo phong cách riêng của kênh. Mục đích là tránh lặp một template.
- (c) Script tải từ Internet Archive và LoC, có lưu kèm metadata giấy phép.
- (d) Luật dựng mới cho tư liệu thật, thay luật clip AI hiện tại.

---

## 5. Doanh thu (tóm tắt P8, từ `7-revenue.md`)

- **[Q] RPM:**
  - Trung vị toàn mẫu AIR: $2,30.
  - Khán giả Mỹ (Dynamoi): khoảng $5.
  - Trung vị nhóm Education & Science (AIR): $10,22.
  - Đây đều là số ước tính của nguồn.
- **Để có $1.000/tháng** cần khoảng 435K, 200K hoặc 98K view/tháng, tương ứng 3 mức RPM trên (công thức mở trong 7-revenue mục 5a).
- **[S] Đạt 8.000 giờ xem** với 1 tập/tuần, video 15 phút:
  - Kịch bản thấp: không đạt trong 12 tháng.
  - Kịch bản vừa: khoảng 7,5–10 tháng.
  - Kịch bản cao: khoảng 3–4 tháng.
  - Toàn bộ là mô hình giả định, chưa có số đo.
- **[S] Kịch bản xấu:**
  - Content ID claim nhầm: chuẩn bị sẵn link nguồn, khiếu nại trong 5 ngày.
  - Bị từ chối YPP vì "inauthentic": giảm rủi ro bằng biểu đồ tự dựng, luận điểm riêng, tránh dạng slideshow.

---

## 6. Những gì chưa đo hoặc không chắc

1. **Phần còn thiếu so với T-EN01:**
   - P1: mới có 57 kênh (27 kênh nhỏ + 30 kênh lớn), chưa đủ 80. Phần lớn chưa có trung vị 20 video gần nhất.
   - P5: mới mổ xẻ 15 video, chưa đủ 30.
   - P3: mới đo 14 chủ đề, chưa chia theo ≥8 định dạng.
2. Ma trận chủ đề có nhiều video "chưa đo phút". Em chỉ đo lại các video quyết định phân loại.
3. Chưa đo trung vị view của các kênh nhỏ chen được (Dear Old Blighty, Her Style Audit, Adam's Axiom). Chưa biết đó là thành công đều đặn hay một video bứt phá lẻ.
4. Chưa kiểm được: chính sách multimedia của Census (trang chặn), video BRCg2DOVQ8c, bài Reddit về kênh lịch sử 43K sub.
5. Giờ công ở mục 4 là ước tính, chưa làm thử tập nào.
6. Chưa kiểm dữ kiện của mọi tên tập mẫu ở mục 3.
7. **6E (Gemini) có lỗi gắn link:**
   - Link 7FIufJFQpIE thực ra là video của Hank Green.
   - Link NyOeLB0WVNE là "Elon Musk's Power Plant on Wheels", không phải "The Resurrection of Jensen Huang".
   - Số view các video em đo lại đều khớp.

## 7. Đề xuất bước tiếp theo (anh Tuấn quyết)

1. Chọn mô hình A, B, C hoặc gộp A+B.
2. Đo trung vị 20 video gần nhất của 3 kênh nhỏ ở mục 6.3 để biết thành công của họ có đều không. Em làm được khoảng 15 phút bằng trình duyệt.
3. Làm thử 1 tập (pilot) ngắn khoảng 8–10 phút theo mô hình được chọn để đo giờ công thật.

---

## 8. Quyết định của anh Tuấn (30/11/2026): gộp A + B

**Trục chung [S]:** đám đông bị cuốn theo, do cơn sốt tiền bạc (A) hoặc do quảng cáo (B). Cả hai cùng kể *cơ chế* khiến hàng triệu người cùng mua một thứ, cùng tin một lời hứa.

- **Tên tạm (chưa kiểm trùng tên kênh hay handle):**
  - *Sold to the Crowd*
  - *Crowd Traps*
  - *The Pitch*
- **Lời hứa:** Mỗi tuần một lần nước Mỹ bị bán cho một lời hứa, từ cơn sốt chứng khoán tới quảng cáo thuốc lá, kể bằng tư liệu gốc.
- **Nhịp đăng:** 1 tập/tuần, 15–20 phút. Tỷ lệ khoảng 60% tập A (cơn sốt, lừa đảo, MLM), 40% tập B (quảng cáo, tiêu dùng).
- **Giọng kể:** người kể sử, không khuyên mua bán, không bình luận thị trường hiện tại. Lý do: tránh chính sách "AI tư vấn tài chính".
- **Phần nhìn cố định của kênh:**
  - Văn bản gốc gạch chân.
  - Biểu đồ giá tự dựng.
  - Trích đoạn phim quảng cáo hoặc báo cũ.
  - Sổ nguồn in trong mô tả mỗi tập.

**10 tập gợi ý (chưa kiểm dữ kiện, chưa kiểm bản quyền tư liệu):**

| # | Loại | Tập |
|---|---|---|
| 1 | A | Cơn sốt đất Florida thập niên 1920 |
| 2 | B | Khi bác sĩ quảng cáo thuốc lá |
| 3 | A | Charles Ponzi, đọc từ báo năm 1920 |
| 4 | B | Mỹ phẩm và nước uống chứa radium |
| 5 | A | Vụ bê bối dầu salad 1963 |
| 6 | B+A | Tiệc Tupperware: quảng cáo trở thành mạng lưới bán hàng |
| 7 | A | Holiday Magic và cuộc truy quét MLM của FTC |
| 8 | B | Quảng cáo ăn kiêng thập niên 1950 |
| 9 | A | Beanie Babies: bong bóng đồ chơi |
| 10 | B | "Nhà bếp tương lai": phim công nghiệp bán giấc mơ |

**Việc tiếp theo đề xuất:**
1. Đo trung vị 20 video gần nhất của Adam's Axiom, Dear Old Blighty và Her Style Audit.
2. Kiểm tên kênh, handle.
3. Chọn 1 tập thử (gợi ý tập 6, vì nó nối được cả A lẫn B), rồi viết task pilot có trần chi phí.

## 9. Đo thêm 30/11/2026: trung vị 3 kênh nhỏ và kiểm tên kênh

### 9a. Trung vị 20 video dài gần nhất (tab Videos, không tính Shorts)

Đo trực tiếp view của từng video. [Q]

| Kênh | Sub | 20 video đăng trong khoảng | Trung vị view | Thấp nhất – cao nhất | Số video ≥100K | Kiểu video gần đây |
|---|---|---|---|---|---|---|
| Adam's Axiom | 42K | 01/10 → 10/11/2026 (~3 video/tuần) | **1.052** | 348 – 30.061 | 0 | "Every Trick X Uses…", phần lớn dài 9 phút |
| Dear Old Blighty | 75,5K | 07/11 → 29/11/2026 (**gần 1 video/ngày**) | **13.937** | 1.551 – 192.866 | 2 | List hoài niệm nước Anh, 15–50 phút |
| Her Style Audit | 20,3K | 11/08 → 18/11/2026 (~1,5 video/tuần) | **11.653** | 1.390 – 106.622 | 1 | Tư vấn mua sắm cho phụ nữ lớn tuổi |

**Đọc kết quả [S]:**
- **Adam's Axiom:** video 319K (01/2025) là một lần bứt phá lẻ. Hiện trung vị chỉ khoảng 1K view. Không nên coi là bằng chứng "kênh nhỏ làm đều được".
- **Dear Old Blighty:** thành công có thật (2/20 video ≥100K, trung vị khoảng 14K), nhưng đến từ **số lượng rất lớn**, gần 1 video/ngày, dạng list hoài niệm dài. Kênh mình đăng 1 tập/tuần thì không so được về lượng. Điểm dùng được: khán giả lớn tuổi rất thích nội dung hoài niệm tiêu dùng. Điều này ủng hộ nhánh B.
- **Her Style Audit:** đều tay (trung vị khoảng 12K) nhưng là kênh tư vấn mua sắm, không phải tư liệu lịch sử. Chỉ chứng minh rằng góc hẹp + khán giả lớn tuổi thì chen được.
- **Hệ quả cho kế hoạch:** với 1 tập/tuần, nên dự tính trung vị vài nghìn view mỗi tập trong 6 tháng đầu (gần kịch bản "thấp–vừa" ở mục 5). Muốn tăng tốc thì phải tăng nhịp đăng hoặc tìm được tập bứt phá. Tập thử (pilot) sẽ cho biết giờ công thực tế, từ đó mới biết tăng nhịp được tới đâu.

### 9b. Kiểm tên kênh (handle YouTube, 30/11/2026)

| Tên | Handle | Kênh trùng hoặc gần trùng (tìm trên YouTube) | Nhận xét [S] |
|---|---|---|---|
| **Sold to the Crowd** | @SoldToTheCrowd: chưa có kênh (trang báo 404) | Không có kênh trùng tên | **Nên chọn.** Tên rõ nghĩa, nói được cả A ("bán" cổ phiếu, giấc mơ) lẫn B (quảng cáo) |
| Crowd Traps | @CrowdTraps: chưa có kênh | Không trùng hẳn. Có "Trap Crowd" (17 sub) và nhiều kênh nhạc "trap" | Dùng được, nhưng dễ lẫn với nhạc trap khi tìm kiếm |
| The Pitch | @ThePitch: chưa có kênh | Rất nhiều kênh "The Pitch" (bóng đá, gọi vốn). "Pitch Meeting" 1,43M sub | **Không nên**: trùng nhiều, khó tìm |

**Lưu ý:**
- Trang 404 chỉ cho biết chưa có kênh dùng handle đó, chưa chắc YouTube cho đăng ký. Anh Tuấn tự kiểm khi tạo kênh.
- Chưa kiểm nhãn hiệu (trademark) và tên miền.
