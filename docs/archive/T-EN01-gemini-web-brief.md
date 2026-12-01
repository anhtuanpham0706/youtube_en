# T-EN01 bản cho Gemini web: khảo sát kênh YouTube tiếng Anh (tư liệu thật + giọng dẫn)

> **Cho anh Tuấn.** Antigravity hết quota nên T-EN01 chuyển sang Gemini web. Tài liệu gồm **7 prompt độc lập**. Mỗi prompt chạy trong **một cuộc trò chuyện Gemini mới** và tự chứa đủ bối cảnh, anh không cần gửi kèm gì thêm.
>
> **Chế độ nên dùng**
> - Prompt 1–4 và 6: bật **Deep Research**.
> - Prompt 5: chat thường, bật tiện ích **YouTube** để Gemini mở được video.
>
> **Kiểm tra trước khi chạy (thêm 29/11 sau lượt 1 hỏng, cả 8 file trống vì Gemini không duyệt web):**
> - Deep Research đúng nghĩa sẽ hiện **kế hoạch nghiên cứu** và nút **"Start research"**, chạy 5–15 phút, có danh sách website đã đọc. Nếu Gemini trả lời ngay trong vài giây thì đó **không phải** Deep Research.
> - Dùng gemini.google.com (không dùng Gem, Canvas hay AI Studio). Chọn công cụ **Deep Research** ở ô nhập.
> - Dán câu sau lên **đầu mỗi prompt**: *"Bạn PHẢI tìm kiếm web và mở trang thật. Nếu không truy cập được web, chỉ trả lời đúng một câu 'KHÔNG CÓ WEB' rồi dừng, không tạo bảng."*
> - Câu trả lời có chữ "không truy cập" hoặc "chưa đo" ở phần lớn các ô → bỏ, chạy lại.
>
> **Sau mỗi prompt**
> 1. Bấm "Export to Docs" hoặc copy toàn bộ câu trả lời.
> 2. Lưu thành `research/en-01/gemini/<số>-<tên>.md` (tên file ghi ở đầu mỗi prompt).
> 3. Nhắn em "xong prompt <số>". Em sẽ kiểm ngẫu nhiên 10 số liệu, vì Gemini hay bịa số view và số sub.
>
> **Khi Gemini dừng giữa chừng hoặc thiếu bảng**, gửi tiếp: *"Tiếp tục đúng định dạng, từ dòng còn thiếu, không lặp lại phần đã viết."*
>
> **Phần em làm sau khi đủ 7 file:** P7 (quy trình dựng bằng Remotion/ffmpeg của dự án) và P9 (tổng hợp, chấm điểm, 3 mô hình kênh). Gemini không cần làm hai phần này.

---

## Prompt 1: Danh mục định dạng
**Lưu thành:** `research/en-01/gemini/1-formats.md`

```text
BỐI CẢNH: Tôi đang chuẩn bị mở một kênh YouTube TIẾNG ANH, không lộ mặt, khán giả chính ở Mỹ/Anh/Canada/Úc. Mỗi video: lấy tư liệu thật (phim tư liệu lưu trữ, ảnh lịch sử, tài liệu gốc, bản đồ, số liệu) → biên tập → kịch bản gốc do chúng tôi viết → giọng đọc AI (ElevenLabs) → đăng video dài 10–20 phút. KHÔNG làm hoạt hình, KHÔNG dùng video do AI sinh ra. Tôi cần nghiên cứu thị trường nghiêm túc trước khi chọn ngách.

QUY TẮC BẮT BUỘC:
1. Mọi kênh/video nêu ra phải có link YouTube thật. Không tìm được link → không đưa vào.
2. Không bịa số liệu. Số nào không kiểm được thì ghi "chưa đo".
3. Tách rõ "Quan sát" (có nguồn) và "Suy luận" (ý kiến của bạn).
4. Trả lời bằng tiếng Việt, giữ nguyên tên kênh/thuật ngữ tiếng Anh.

NHIỆM VỤ: Lập danh mục ÍT NHẤT 20 định dạng video tiếng Anh dùng tư liệu thật + giọng dẫn. Gợi ý (tự thêm nếu tìm thấy): phim tài liệu từ tư liệu lưu trữ; giải thích bằng biểu đồ/bản đồ tự dựng; kể chuyện trên ảnh lịch sử; đọc và phân tích tài liệu gốc (hồ sơ tòa, báo cáo công ty, báo cũ); "rise and fall" của công ty hoặc cơn sốt; so sánh số liệu theo dòng thời gian; tư liệu chính phủ Mỹ (NARA, NASA, quân đội) kèm bình luận; phân tích phim tuyên truyền/quảng cáo cũ; tour bản đồ; vụ án hoặc thảm họa đã khép lại (chỉ dùng tài liệu công khai).

XUẤT RA:
A) Bảng markdown, mỗi định dạng một dòng, các cột:
| # | Tên định dạng | Mô tả 1–2 câu | Loại tư liệu cần dùng | 3 kênh ví dụ (tên + link) | Mức công biên tập ước tính (giờ/tập) và cách tính | Nhu cầu (Suy luận: thấp/vừa/cao + lý do) |
B) Danh sách 5 định dạng bạn cho là hợp nhất với một kênh mới làm một mình, mỗi định dạng có lý do 2–3 câu (ghi rõ là Suy luận).
```

---

## Prompt 2: Bản đồ kênh (chạy 2 lần)
**Lưu thành:** `research/en-01/gemini/2a-channels-established.md` và `2b-channels-small-new.md`

Lần 1 dùng phần **[NHÓM]** = *"kênh lớn và kênh dẫn đầu (thường > 100K sub)"*.
Lần 2 dùng **[NHÓM]** = *"kênh nhỏ (< 100K sub) hoặc kênh mới mở trong 24 tháng gần đây"*.

```text
BỐI CẢNH: Tôi đang chuẩn bị mở một kênh YouTube TIẾNG ANH, không lộ mặt, khán giả Mỹ/Anh/Canada/Úc. Video dài 10–20 phút dựng từ tư liệu thật (phim lưu trữ, ảnh lịch sử, tài liệu, bản đồ, số liệu) + kịch bản gốc + giọng đọc AI. Không hoạt hình, không video AI sinh. Chủ đề tôi quan tâm: lịch sử kinh tế/tiền tệ, cơn sốt và bong bóng tài chính, công ty thất bại, thương hiệu biến mất, lịch sử Mỹ thế kỷ 20, Chiến tranh Lạnh, kỹ thuật/hạ tầng, lừa đảo tài chính đã xử, quảng cáo/tiêu dùng xưa, thảm họa công nghiệp.

QUY TẮC BẮT BUỘC:
1. Mọi kênh phải có link thật (youtube.com/@...). Không có link → bỏ.
2. Số sub và số view ghi kèm ngày bạn đọc. Không đọc được → ghi "chưa đo". KHÔNG ước lượng rồi ghi như số thật.
3. "Giọng người/AI": chỉ ghi "người" hoặc "AI" nếu có bằng chứng (kênh tự nói, mô tả kênh, bài báo, nhiều bình luận nhắc tới). Không chắc → ghi "không chắc".
4. Tách rõ "Quan sát" và "Suy luận". Trả lời bằng tiếng Việt, giữ nguyên tên tiếng Anh.

NHIỆM VỤ: Lập bản đồ ÍT NHẤT 40 kênh tiếng Anh thuộc [NHÓM] làm video dựng từ tư liệu thật + giọng dẫn trong các chủ đề trên.

XUẤT RA:
A) Bảng markdown, các cột:
| # | Kênh | Link | Sub (ngày đọc) | Ngày lập kênh | Số video 12 tháng gần nhất | Nhịp đăng | Chủ đề chính | Định dạng | Loại tư liệu | Giọng người/AI/không chắc + bằng chứng | View của 3–5 video gần nhất (link) | Video nổi bật nhất 12 tháng (link + view) |
B) Danh sách các kênh có sub < 100K nhưng có video > 300K view trong 12 tháng gần nhất (link video + view).
C) Kênh nào có dấu hiệu công khai do người ở Việt Nam/châu Á vận hành (chỉ khi có nguồn), và kết quả của kênh đó.
D) Nhận xét: chủ đề nào đông kênh nhất, chủ đề nào ít kênh nhưng video vẫn nhiều view (ghi Quan sát/Suy luận).
```

---

## Prompt 3: Nguồn tư liệu được phép dùng
**Lưu thành:** `research/en-01/gemini/3-footage-sources.md`

```text
BỐI CẢNH: Tôi làm kênh YouTube tiếng Anh có kiếm tiền (monetized), dựng video từ tư liệu thật: phim lưu trữ, ảnh lịch sử, tài liệu gốc, số liệu. Tôi cần biết CHÍNH XÁC lấy tư liệu ở đâu thì được phép dùng thương mại trên YouTube, và rủi ro bị Content ID claim nhầm.

QUY TẮC BẮT BUỘC:
1. Mỗi nguồn phải có link TRANG ĐIỀU KHOẢN/GIẤY PHÉP gốc, kèm trích nguyên văn một câu ngắn (≤ 15 từ) quan trọng nhất.
2. Không kết luận pháp lý kiểu "chắc chắn được dùng" và không ghi "rủi ro = 0". Chỉ báo cáo điều khoản nói gì.
3. Điều khoản không rõ → ghi "không rõ, không dùng".
4. Trả lời bằng tiếng Việt, giữ nguyên tên tiếng Anh.

NHIỆM VỤ: Đánh giá ÍT NHẤT 40 nguồn, gồm:
- Lưu trữ Mỹ: National Archives (NARA), Library of Congress, NASA, DVIDS, Internet Archive / Prelinger Archives, các cơ quan liên bang (USGS, NOAA, quân đội...).
- Châu Âu và nguồn khác: Europeana, British Pathé, Imperial War Museum, Wikimedia Commons, Smithsonian Open Access, Rijksmuseum, The Met Open Access.
- Dữ liệu mở: FRED, World Bank, Our World in Data, BLS, US Census.
- Tài liệu: SEC EDGAR, Chronicling America (báo cũ), HathiTrust, hồ sơ tòa án công khai.
- Footage Creative Commons trên YouTube/Vimeo, kho stock miễn phí (Pexels, Pixabay).

XUẤT RA:
A) Bảng:
| # | Nguồn | Link điều khoản | Trích điều khoản (≤15 từ) | Loại giấy phép | Cần ghi nguồn? | Dùng thương mại? | Chất lượng video/ảnh | Mạnh ở chủ đề nào | 1 ví dụ tập video dùng được |
B) Giải thích ngắn quy tắc phạm vi công cộng (public domain) của Mỹ: tác phẩm của chính phủ liên bang; tác phẩm xuất bản trước 1930; nhóm 1930–1977 không có ghi chú bản quyền hoặc không gia hạn. Kèm nguồn (U.S. Copyright Office, Cornell "Copyright Term and the Public Domain"…). Ghi rõ đây là nguyên tắc chung, không áp dụng tự động cho từng tác phẩm.
C) Content ID: liệt kê các vụ tư liệu công cộng bị claim nhầm (NASA, FedFlix, phim lưu trữ…) kèm link, và cách creator khiếu nại thành công (theo trang hỗ trợ YouTube).
D) Cảnh báo: những nguồn trông "miễn phí" nhưng thực ra cấm dùng thương mại hoặc hay bị claim.
```

---

## Prompt 4: Chính sách YouTube & fair use
**Lưu thành:** `research/en-01/gemini/4-policy.md`

```text
BỐI CẢNH: Tôi sắp mở kênh YouTube tiếng Anh, không lộ mặt, dùng giọng đọc AI (ElevenLabs), dựng video từ tư liệu thật (phim lưu trữ, ảnh, tài liệu) + kịch bản gốc. Tôi cần hiểu chính xác chính sách hiện hành để kênh không bị từ chối kiếm tiền hay bị gỡ.

QUY TẮC BẮT BUỘC:
1. Ưu tiên trang gốc (support.google.com/youtube, blog.youtube, copyright.gov). Mỗi ý có link và ngày đăng/cập nhật nếu có, kèm trích nguyên văn ≤ 15 từ.
2. Đây không phải tư vấn pháp lý: không kết luận "chắc chắn được/không được".
3. Tách rõ Quan sát và Suy luận. Trả lời bằng tiếng Việt.

NHIỆM VỤ:
1. Chính sách "inauthentic content" (đổi tên từ "repetitious content" ngày 15/07/2025) và "reused content": định nghĩa, ví dụ YouTube đưa ra, mọi bản làm rõ sau đó tới hôm nay (kể cả năm 2026).
2. Quy định khai báo nội dung bị thay đổi/tổng hợp (altered or synthetic content): giọng đọc AI có phải khai báo không?
3. Điều kiện YouTube Partner Program hiện tại và bản mới áp dụng từ 01/02/2027 (8.000 giờ xem). Kênh mới cần biết gì?
4. Fair use cho phim tài liệu: tóm tắt "Documentary Filmmakers' Statement of Best Practices in Fair Use" (Center for Media & Social Impact), 4 yếu tố fair use (U.S. Copyright Office), và cách áp dụng khi dùng tư liệu có bản quyền ngắn kèm bình luận.
5. Các vụ thật 2025–2026: kênh faceless/tư liệu/giọng AI bị demonetize, bị từ chối YPP hoặc bị xóa (link báo hoặc bài của creator). Nguyên nhân được nêu là gì?
6. Theo các nguồn trên, những yếu tố nào giúp kênh được coi là "nội dung gốc"?

XUẤT RA:
A) Mỗi nhiệm vụ một mục, có link.
B) Bảng "định dạng × rủi ro" cho các định dạng: phim tài liệu tư liệu lưu trữ; giải thích bằng biểu đồ/bản đồ; slideshow ảnh lịch sử + giọng đọc; đọc/phân tích tài liệu gốc; tổng hợp clip người khác + bình luận; stock footage + giọng AI. Cột: | Định dạng | Rủi ro inauthentic (thấp/vừa/cao) | Rủi ro bản quyền | Lý do + link |
C) Checklist 10 điều kênh nên làm và 10 điều nên tránh, mỗi điều dẫn về nguồn.
```

---

## Prompt 5: Mổ xẻ video thành công & bình luận khán giả (bật tiện ích YouTube, không dùng Deep Research)
**Lưu thành:** `research/en-01/gemini/5-video-teardown.md`

Prompt này hay bị dừng giữa chừng. Nếu Gemini chỉ làm được vài video, anh nhắn: *"Làm tiếp 5 video nữa theo đúng bảng."* Lặp lại cho tới khi đủ 15 video.

```text
BỐI CẢNH: Tôi chuẩn bị mở kênh YouTube tiếng Anh, video dài dựng từ tư liệu thật (phim lưu trữ, ảnh lịch sử, tài liệu, bản đồ, số liệu) + kịch bản gốc + giọng đọc AI. Tôi muốn hiểu vì sao các video loại này thành công và khán giả phản ứng thế nào, đặc biệt với giọng đọc AI.

QUY TẮC BẮT BUỘC:
1. Chỉ dùng video bạn mở được thật qua YouTube. Ghi link từng video.
2. Không mở được phần nào (ví dụ bình luận) → ghi "không truy cập được", không đoán.
3. Trả lời bằng tiếng Việt.

NHIỆM VỤ: Tìm 15 video tiếng Anh, dài 10–30 phút, đăng trong 24 tháng gần đây, mỗi video ≥ 100K view, dựng chủ yếu từ tư liệu thật. Phủ ít nhất 5 định dạng: phim tài liệu tư liệu lưu trữ, giải thích bằng biểu đồ/bản đồ, rise-and-fall công ty, lịch sử kinh tế/cơn sốt tài chính, lịch sử Mỹ thế kỷ 20. Ít nhất 5 video phải có bằng chứng rõ là dùng giọng AI. Với mỗi video, dựa vào nội dung/transcript:
- Luận điểm chính hoặc "lời hứa" của video là gì (1 câu)?
- Cấu trúc: mở đầu 30 giây đầu làm gì để giữ người xem; số phần; cách kết.
- Giá trị gốc: số liệu tự tính, đồ họa/bản đồ tự dựng, tư liệu hiếm, góc nhìn riêng, phỏng vấn…
- Tiêu đề và thumbnail dùng kiểu gì (câu hỏi, con số, nghịch lý…).
- Bình luận: đọc tối đa ~10–20 bình luận nổi bật nếu truy cập được, đếm: khen nội dung / chê / yêu cầu chủ đề mới / nhắc đến giọng AI (khen hay chê) / chỉ ra sai dữ kiện.

XUẤT RA:
A) Bảng:
| # | Video (link) | Kênh | View | Độ dài | Định dạng | Giọng người/AI + bằng chứng | Lời hứa | Mở đầu 30s | Giá trị gốc | Kiểu tiêu đề | Số bình luận đã đọc | Khen/Chê/Yêu cầu/Nhắc AI/Sai dữ kiện |
B) Trích 10 bình luận tiêu biểu nhất về giọng AI hoặc chất lượng (mỗi bình luận ≤ 25 từ, kèm link video).
C) 8 bài học rút ra cho kênh mới (ghi rõ Suy luận).
```

---

## Prompt 6: Ma trận khoảng trống chủ đề, có đo riêng hướng "cơ chế tiền & bẫy đám đông"
**Lưu thành:** `research/en-01/gemini/6-gap-matrix.md`

```text
BỐI CẢNH: Tôi chuẩn bị mở kênh YouTube tiếng Anh, không lộ mặt, video dài 10–20 phút dựng từ tư liệu thật + kịch bản gốc + giọng AI, khán giả Mỹ/Anh/Canada/Úc. Tôi cần biết chủ đề nào còn chỗ cho một kênh MỚI.

ĐỊNH NGHĨA CỐ ĐỊNH (dùng đúng như sau, ghi lại ở đầu câu trả lời):
- "Video đủ điều kiện" = tiếng Anh, ≥ 10 phút, đăng trong 24 tháng gần đây, đúng chủ đề.
- "Trống" = 0–2 video đủ điều kiện và không video nào ≥ 100K view.
- "Nông" = 3–9 video đủ điều kiện, hoặc 1–2 video ≥ 100K view.
- "Bão hòa" = ≥ 3 video ≥ 100K view, hoặc ≥ 1 video ≥ 1M view.
- Phải đảm bảo: số video ≥ 1M ≤ số video ≥ 100K ≤ số video đủ điều kiện.
- Cột "Kênh nhỏ chen được" = có kênh < 100K sub với video ≥ 100K view về chủ đề này trong 12 tháng (Có/Không + link).

QUY TẮC: mỗi số đếm phải kèm link các video đã đếm. Không đếm được → "chưa đo". Tách Quan sát/Suy luận. Trả lời bằng tiếng Việt.

NHIỆM VỤ: Với MỖI chủ đề dưới đây, tìm trên YouTube bằng ít nhất 3 truy vấn tiếng Anh (ghi lại truy vấn), xem khoảng 10 kết quả đầu, rồi phân loại:
1. Cơn sốt và bong bóng tài chính (manias, bubbles)
2. Công ty từng rất lớn rồi sụp đổ
3. Thương hiệu/sản phẩm biến mất
4. Lừa đảo tài chính đã xử (Ponzi, gian lận kế toán)
5. Lịch sử tiền tệ (lạm phát, đổi tiền, bản vị vàng)
6. Lịch sử Mỹ thế kỷ 20 đời thường (giá cả, nghề nghiệp, đời sống)
7. Chiến tranh Lạnh (góc ít người kể)
8. Kỹ thuật/hạ tầng (đập, kênh đào, đường sắt, cầu)
9. Thảm họa công nghiệp đã điều tra xong
10. Quảng cáo và văn hóa tiêu dùng xưa
11. Đô thị và địa lý (thị trấn biến mất, thành phố ma)
12. Nhượng quyền và bẫy kinh doanh nhỏ (franchise traps, MLM đã sụp)
13. Tâm lý học hành vi trong tiền bạc (bẫy hành vi người tiêu dùng)
14. Lịch sử giá cả: "how much X cost in year Y"

XUẤT RA:
A) Bảng: | # | Chủ đề | 3 truy vấn đã dùng | Số video đủ điều kiện | Số ≥100K | Số ≥1M | Phân loại | Kênh nhỏ chen được (link) | 3 kênh mạnh nhất | Link các video đã đếm |
B) Riêng hướng "MONEY MECHANICS & CROWD TRAPS" (gộp chủ đề 1, 4, 12, 13): so sánh với How Money Works, Company Man, Modern MBA, Patrick Boyle, Wendover Productions và các kênh gần nhất bạn tìm được. Những góc cụ thể nào CHƯA có ai làm tốt? Liệt kê 10 góc, mỗi góc có lý do và link các video gần nhất đã có.
C) Top 5 chủ đề nên thử cho kênh mới, có lý do (Suy luận).
```

---

## Prompt 7: Doanh thu & thời gian đạt kiếm tiền
**Lưu thành:** `research/en-01/gemini/7-revenue.md`

```text
BỐI CẢNH: Tôi chuẩn bị mở kênh YouTube tiếng Anh mới, video dài 10–20 phút về lịch sử/kinh tế/tài liệu, dựng từ tư liệu thật + giọng AI. Khán giả mục tiêu Mỹ/Anh/Canada/Úc. Tôi sống ở Việt Nam. Tôi cần kế hoạch tài chính thực tế, không phải số liệu quảng cáo.

QUY TẮC BẮT BUỘC:
1. Chỉ dùng nguồn có dữ liệu: báo cáo dựa trên nhiều kênh (ví dụ AIR Media-Tech, Dynamoi), hoặc creator công khai số liệu kèm ảnh YouTube Studio. KHÔNG dùng blog bán khóa học hay "make money online" làm nguồn số.
2. Mỗi con số có link và ghi rõ là ước tính. Không có nguồn → "không đo được".
3. Trả lời bằng tiếng Việt.

NHIỆM VỤ:
1. RPM (không phải CPM) cho kênh tiếng Anh ngách lịch sử/tài liệu, giáo dục, kinh doanh/tài chính: khoảng giá trị và trung vị, theo từng nguồn.
2. RPM khi khán giả ở Mỹ, Anh, Canada, Úc so với khi khán giả lẫn nhiều nước khác.
3. Ít nhất 5 creator kênh tư liệu/lịch sử/giải thích đã công khai doanh thu hoặc RPM (link + năm + số sub lúc đó).
4. Tốc độ tăng trưởng thực tế của kênh tài liệu mới: các case có số liệu (sau 6/12 tháng bao nhiêu sub, bao nhiêu giờ xem).
5. Công thức mở và 3 kịch bản (thấp/vừa/cao, ghi rõ giả định):
   a) Số view/tháng cần để đạt $300, $1.000, $3.000 / tháng.
   b) Thời gian để đạt 8.000 giờ xem trong 12 tháng (điều kiện YPP từ 01/02/2027) nếu đăng 1 video/tuần, video 15 phút, với các giả định về view/video và thời gian xem trung bình.
6. Thu nhập ngoài quảng cáo phù hợp cho kênh loại này (membership, sponsor, Patreon, bán tư liệu/sách): ví dụ có link.
7. Rủi ro: video bị Content ID claim (doanh thu về đâu), bị hạn chế quảng cáo (vàng), bị từ chối YPP. Mỗi trường hợp ảnh hưởng doanh thu thế nào.

XUẤT RA: mỗi nhiệm vụ một mục, có bảng và link. Cuối bài là bảng "Kế hoạch 12 tháng" ở 3 kịch bản.
```

---

## Sau khi xong 7 prompt
- Thư mục cần có: `research/en-01/gemini/` với 8 file (1, 2a, 2b, 3, 4, 5, 6, 7).
- Em (Claude Code) sẽ:
  1. kiểm ngẫu nhiên số liệu (≥ 10 ô mỗi file, đo lại bằng tay);
  2. làm P7 (quy trình dựng và công cụ);
  3. viết `research/en-01/R1_bao_cao.md`: chấm điểm định dạng, top cặp chủ đề × định dạng, 3 mô hình kênh, mỗi mô hình 5 tập mẫu, danh sách điều chưa chắc.
- Bản đầy đủ của task (để đối chiếu) là `handoff/tasks/T-EN01-antigravity-english-footage-channel-survey.md`.
