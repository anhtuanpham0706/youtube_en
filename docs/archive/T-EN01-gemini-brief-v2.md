# T-EN01: Prompt Gemini bản 2 (chia nhỏ, chống treo)

Ngày 30/11/2026. Viết lại 3 phần Gemini còn thiếu (6, 3, 2a) thành **11 prompt nhỏ**. Bản cũ: `T-EN01-gemini-web-brief.md`.

**Lý do chia nhỏ:** prompt to (14 chủ đề, 40 nguồn, 40 kênh) làm Deep Research treo ở bước "viết báo cáo cuối". Bản mới: mỗi prompt chỉ 2–4 chủ đề hoặc 7–11 nguồn, và yêu cầu **báo cáo ngắn (chỉ bảng + vài dòng)** để bước viết cuối không quá tải.

## Cách chạy (anh Tuấn)

1. **Mỗi prompt một chat mới.** Bấm Công cụ → Deep Research → dán prompt → bấm "Bắt đầu nghiên cứu".
2. **Chạy từng cái một**, xong cái này mới chạy cái sau. Đừng chạy song song.
3. **Không nhắn gì trong lúc Gemini đang chạy.**
4. Quá **40 phút** vẫn chưa xong thì dừng, mở chat mới, chạy lại đúng prompt đó. Treo lần hai thì báo em, em chia nhỏ tiếp.
5. Xong thì bấm **Xuất → Tải Markdown** (hoặc Chép) và gửi em file. Tên file ghi ở dòng "Lưu thành".

## Thứ tự ưu tiên

| Ưu tiên | Prompt | Nội dung | Ghi chú |
|---|---|---|---|
| 1 | 6A | Bong bóng, công ty sụp, thương hiệu biến mất, lừa đảo đã xử | Quan trọng nhất |
| 2 | 6B | Lịch sử tiền tệ, nhượng quyền/MLM, tâm lý tiền bạc, lịch sử giá cả | |
| 3 | 6C | Đời sống Mỹ thế kỷ 20, Chiến tranh Lạnh, quảng cáo xưa, thị trấn biến mất | |
| 4 | 6D | Kỹ thuật/hạ tầng, thảm họa công nghiệp | |
| 5 | 6E | So sánh với 5 kênh chuẩn, tìm góc còn trống | Chạy sau 6A và 6B |
| 6 | 3A | Nguồn tư liệu của chính phủ Mỹ | |
| 7 | 3B | Bảo tàng và lưu trữ châu Âu | |
| 8 | 3C | Dữ liệu, tài liệu gốc, stock miễn phí | |
| 9 | 3D | Content ID claim nhầm và quy tắc public domain | |
| 10 | 2a-1 | Kênh lớn mảng tiền/kinh doanh | Có thể bỏ nếu hết lượt |
| 11 | 2a-2 | Kênh lớn mảng lịch sử/kỹ thuật | Có thể bỏ nếu hết lượt |

Prompt 6 là phần quyết định chọn ngách. Nếu quota Gemini có hạn, ưu tiên chạy 6A–6E trước.

---

**Mọi khối prompt bên dưới đã đầy đủ: anh chép nguyên khối, không phải sửa gì.** Định nghĩa Trống/Nông/Bão hòa giữ như T-EN01 để số liệu so sánh được.

---

## Prompt 6A: Bong bóng, công ty sụp, thương hiệu biến mất, lừa đảo
**Lưu thành:** `6A-gap-money.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật trên YouTube. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

BỐI CẢNH: Tôi sắp mở kênh YouTube tiếng Anh, không lộ mặt, video 10–20 phút dựng từ tư liệu thật + giọng đọc AI, khán giả Mỹ/Anh/Canada/Úc. Tôi cần biết chủ đề nào còn chỗ cho kênh MỚI.

ĐỊNH NGHĨA:
- "Video đủ điều kiện" = tiếng Anh, ≥ 10 phút, đăng sau 30/11/2024, đúng chủ đề.
- "Trống" = 0–2 video đủ điều kiện và không video nào ≥ 100K view.
- "Nông" = 3–9 video đủ điều kiện, hoặc 1–2 video ≥ 100K view.
- "Bão hòa" = ≥ 3 video ≥ 100K view, hoặc ≥ 1 video ≥ 1M view.
- "Kênh nhỏ chen được" = có kênh < 100K sub với video ≥ 100K view về chủ đề này, đăng sau 30/11/2025.

NHIỆM VỤ: Chỉ làm 4 chủ đề dưới đây. Mỗi chủ đề tìm trên YouTube bằng đúng 3 truy vấn tiếng Anh, xem 10 kết quả đầu của mỗi truy vấn, chỉ ghi các video ĐỦ ĐIỀU KIỆN.
1. Cơn sốt và bong bóng tài chính (manias, bubbles)
2. Công ty từng rất lớn rồi sụp đổ
3. Thương hiệu/sản phẩm biến mất
4. Lừa đảo tài chính đã xử (Ponzi, gian lận kế toán)

QUY TẮC: số view ghi đúng như YouTube hiển thị. Không đọc được → "chưa đo". Không ước lượng. Trả lời bằng tiếng Việt.

XUẤT RA (NGẮN, chỉ 2 phần):
A) Với mỗi chủ đề, một bảng: | Video (link) | Kênh | Sub kênh | View | Phút | Ngày đăng |
B) Bảng tổng: | Chủ đề | 3 truy vấn đã dùng | Số video đủ điều kiện | Số ≥100K | Số ≥1M | Phân loại | Kênh nhỏ chen được (link) |
Không viết phần mở bài hay kết luận dài.
```

## Prompt 6B: Tiền tệ, nhượng quyền/MLM, tâm lý tiền bạc, lịch sử giá cả
**Lưu thành:** `6B-gap-money2.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật trên YouTube. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

BỐI CẢNH: Tôi sắp mở kênh YouTube tiếng Anh, không lộ mặt, video 10–20 phút dựng từ tư liệu thật + giọng đọc AI, khán giả Mỹ/Anh/Canada/Úc. Tôi cần biết chủ đề nào còn chỗ cho kênh MỚI.

ĐỊNH NGHĨA:
- "Video đủ điều kiện" = tiếng Anh, ≥ 10 phút, đăng sau 30/11/2024, đúng chủ đề.
- "Trống" = 0–2 video đủ điều kiện và không video nào ≥ 100K view.
- "Nông" = 3–9 video đủ điều kiện, hoặc 1–2 video ≥ 100K view.
- "Bão hòa" = ≥ 3 video ≥ 100K view, hoặc ≥ 1 video ≥ 1M view.
- "Kênh nhỏ chen được" = có kênh < 100K sub với video ≥ 100K view về chủ đề này, đăng sau 30/11/2025.

NHIỆM VỤ: Chỉ làm 4 chủ đề dưới đây. Mỗi chủ đề tìm trên YouTube bằng đúng 3 truy vấn tiếng Anh, xem 10 kết quả đầu của mỗi truy vấn, chỉ ghi các video ĐỦ ĐIỀU KIỆN.
5. Lịch sử tiền tệ (lạm phát, đổi tiền, bản vị vàng)
12. Nhượng quyền và bẫy kinh doanh nhỏ (franchise traps, MLM đã sụp)
13. Tâm lý học hành vi trong tiền bạc (bẫy hành vi người tiêu dùng)
14. Lịch sử giá cả: "how much X cost in year Y"

QUY TẮC: số view ghi đúng như YouTube hiển thị. Không đọc được → "chưa đo". Không ước lượng. Trả lời bằng tiếng Việt.

XUẤT RA (NGẮN, chỉ 2 phần):
A) Với mỗi chủ đề, một bảng: | Video (link) | Kênh | Sub kênh | View | Phút | Ngày đăng |
B) Bảng tổng: | Chủ đề | 3 truy vấn đã dùng | Số video đủ điều kiện | Số ≥100K | Số ≥1M | Phân loại | Kênh nhỏ chen được (link) |
Không viết phần mở bài hay kết luận dài.
```

## Prompt 6C: Lịch sử Mỹ, Chiến tranh Lạnh, quảng cáo xưa, thị trấn biến mất
**Lưu thành:** `6C-gap-history.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật trên YouTube. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

BỐI CẢNH: Tôi sắp mở kênh YouTube tiếng Anh, không lộ mặt, video 10–20 phút dựng từ tư liệu thật + giọng đọc AI, khán giả Mỹ/Anh/Canada/Úc. Tôi cần biết chủ đề nào còn chỗ cho kênh MỚI.

ĐỊNH NGHĨA:
- "Video đủ điều kiện" = tiếng Anh, ≥ 10 phút, đăng sau 30/11/2024, đúng chủ đề.
- "Trống" = 0–2 video đủ điều kiện và không video nào ≥ 100K view.
- "Nông" = 3–9 video đủ điều kiện, hoặc 1–2 video ≥ 100K view.
- "Bão hòa" = ≥ 3 video ≥ 100K view, hoặc ≥ 1 video ≥ 1M view.
- "Kênh nhỏ chen được" = có kênh < 100K sub với video ≥ 100K view về chủ đề này, đăng sau 30/11/2025.

NHIỆM VỤ: Chỉ làm 4 chủ đề dưới đây. Mỗi chủ đề tìm trên YouTube bằng đúng 3 truy vấn tiếng Anh, xem 10 kết quả đầu của mỗi truy vấn, chỉ ghi các video ĐỦ ĐIỀU KIỆN.
6. Lịch sử Mỹ thế kỷ 20 đời thường (giá cả, nghề nghiệp, đời sống)
7. Chiến tranh Lạnh (góc ít người kể)
10. Quảng cáo và văn hóa tiêu dùng xưa
11. Đô thị và địa lý (thị trấn biến mất, thành phố ma)

QUY TẮC: số view ghi đúng như YouTube hiển thị. Không đọc được → "chưa đo". Không ước lượng. Trả lời bằng tiếng Việt.

XUẤT RA (NGẮN, chỉ 2 phần):
A) Với mỗi chủ đề, một bảng: | Video (link) | Kênh | Sub kênh | View | Phút | Ngày đăng |
B) Bảng tổng: | Chủ đề | 3 truy vấn đã dùng | Số video đủ điều kiện | Số ≥100K | Số ≥1M | Phân loại | Kênh nhỏ chen được (link) |
Không viết phần mở bài hay kết luận dài.
```

## Prompt 6D: Kỹ thuật/hạ tầng, thảm họa công nghiệp
**Lưu thành:** `6D-gap-engineering.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật trên YouTube. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

BỐI CẢNH: Tôi sắp mở kênh YouTube tiếng Anh, không lộ mặt, video 10–20 phút dựng từ tư liệu thật + giọng đọc AI, khán giả Mỹ/Anh/Canada/Úc. Tôi cần biết chủ đề nào còn chỗ cho kênh MỚI.

ĐỊNH NGHĨA:
- "Video đủ điều kiện" = tiếng Anh, ≥ 10 phút, đăng sau 30/11/2024, đúng chủ đề.
- "Trống" = 0–2 video đủ điều kiện và không video nào ≥ 100K view.
- "Nông" = 3–9 video đủ điều kiện, hoặc 1–2 video ≥ 100K view.
- "Bão hòa" = ≥ 3 video ≥ 100K view, hoặc ≥ 1 video ≥ 1M view.
- "Kênh nhỏ chen được" = có kênh < 100K sub với video ≥ 100K view về chủ đề này, đăng sau 30/11/2025.

NHIỆM VỤ: Chỉ làm 2 chủ đề dưới đây. Mỗi chủ đề tìm trên YouTube bằng đúng 3 truy vấn tiếng Anh, xem 10 kết quả đầu của mỗi truy vấn, chỉ ghi các video ĐỦ ĐIỀU KIỆN.
8. Kỹ thuật/hạ tầng (đập, kênh đào, đường sắt, cầu)
9. Thảm họa công nghiệp đã điều tra xong

QUY TẮC: số view ghi đúng như YouTube hiển thị. Không đọc được → "chưa đo". Không ước lượng. Trả lời bằng tiếng Việt.

XUẤT RA (NGẮN, chỉ 2 phần):
A) Với mỗi chủ đề, một bảng: | Video (link) | Kênh | Sub kênh | View | Phút | Ngày đăng |
B) Bảng tổng: | Chủ đề | 3 truy vấn đã dùng | Số video đủ điều kiện | Số ≥100K | Số ≥1M | Phân loại | Kênh nhỏ chen được (link) |
Không viết phần mở bài hay kết luận dài.
```

## Prompt 6E: Góc còn trống so với 5 kênh chuẩn
**Lưu thành:** `6E-benchmark-gaps.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật trên YouTube. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

BỐI CẢNH: Tôi sắp mở kênh YouTube tiếng Anh về "money mechanics & crowd traps": cơ chế tiền, bong bóng, lừa đảo, bẫy kinh doanh, bẫy tâm lý tiêu dùng. Video dựng từ tư liệu thật + giọng đọc AI.

NHIỆM VỤ:
1. Mở trang video của 5 kênh: How Money Works, Company Man, Modern MBA, Patrick Boyle, Wendover Productions. Với mỗi kênh, ghi số sub, rồi liệt kê 15 video gần nhất (tiêu đề, view, ngày đăng, link).
2. Từ 75 video đó, nhóm theo đề tài: mỗi kênh hay làm đề tài gì, đề tài nào nhiều view nhất.
3. Liệt kê 10 góc cụ thể trong "money mechanics & crowd traps" mà 5 kênh này CHƯA làm hoặc làm ít. Mỗi góc ghi: lý do, và link 1–2 video gần nhất đã có trên YouTube (của bất kỳ kênh nào) nếu tìm thấy, kèm view.

QUY TẮC: số liệu ghi đúng như YouTube hiển thị, không ước lượng. Phần 3 là Suy luận, ghi rõ. Trả lời bằng tiếng Việt.

XUẤT RA (NGẮN): 3 bảng tương ứng 3 nhiệm vụ. Không viết mở bài hay kết luận dài.
```

---

## Prompt 3A: Nguồn tư liệu của chính phủ Mỹ
**Lưu thành:** `3A-sources-us-gov.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

BỐI CẢNH: Tôi làm kênh YouTube tiếng Anh có kiếm tiền, dựng video từ phim lưu trữ, ảnh lịch sử, tài liệu gốc. Tôi cần biết điều khoản sử dụng của từng nguồn.

NHIỆM VỤ: Chỉ đánh giá 10 nguồn sau. Với mỗi nguồn, mở TRANG ĐIỀU KHOẢN/GIẤY PHÉP gốc của chính nguồn đó.
1. National Archives (NARA) và NARA Catalog
2. Library of Congress
3. NASA Images and Media
4. DVIDS (Defense Visual Information Distribution Service)
5. Internet Archive
6. Prelinger Archives
7. USGS
8. NOAA Photo Library
9. U.S. Army / Navy / Air Force media
10. FedFlix (Internet Archive)

QUY TẮC: Mỗi nguồn trích nguyên văn một câu ≤ 15 từ quan trọng nhất trong điều khoản. Không kết luận "chắc chắn dùng được". Điều khoản không rõ → ghi "không rõ". Trả lời bằng tiếng Việt, giữ nguyên tên tiếng Anh.

XUẤT RA (NGẮN, chỉ 1 bảng):
| # | Nguồn | Link trang điều khoản | Trích (≤15 từ) | Loại giấy phép | Cần ghi nguồn? | Có điều kiện riêng (logo, người trong ảnh, tư liệu bên thứ ba)? | Mạnh ở chủ đề nào |
Sau bảng: tối đa 5 dòng lưu ý.
```

## Prompt 3B: Bảo tàng và lưu trữ châu Âu
**Lưu thành:** `3B-sources-museums-eu.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

BỐI CẢNH: Tôi làm kênh YouTube tiếng Anh có kiếm tiền, dựng video từ phim lưu trữ, ảnh lịch sử, tài liệu gốc. Tôi cần biết điều khoản sử dụng của từng nguồn.

NHIỆM VỤ: Chỉ đánh giá 7 nguồn sau. Với mỗi nguồn, mở TRANG ĐIỀU KHOẢN/GIẤY PHÉP gốc của chính nguồn đó.
1. Wikimedia Commons
2. Smithsonian Open Access
3. The Met Open Access
4. Rijksmuseum
5. Europeana
6. British Pathé
7. Imperial War Museums (IWM)

QUY TẮC: Mỗi nguồn trích nguyên văn một câu ≤ 15 từ quan trọng nhất trong điều khoản. Không kết luận "chắc chắn dùng được". Điều khoản không rõ → ghi "không rõ". Trả lời bằng tiếng Việt, giữ nguyên tên tiếng Anh.

XUẤT RA (NGẮN, chỉ 1 bảng):
| # | Nguồn | Link trang điều khoản | Trích (≤15 từ) | Loại giấy phép | Cần ghi nguồn? | Có điều kiện riêng (logo, người trong ảnh, tư liệu bên thứ ba)? | Mạnh ở chủ đề nào |
Sau bảng: tối đa 5 dòng lưu ý.
```

## Prompt 3C: Dữ liệu, tài liệu gốc, stock miễn phí
**Lưu thành:** `3C-sources-data-docs.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

BỐI CẢNH: Tôi làm kênh YouTube tiếng Anh có kiếm tiền, dựng video từ phim lưu trữ, ảnh lịch sử, tài liệu gốc. Tôi cần biết điều khoản sử dụng của từng nguồn.

NHIỆM VỤ: Chỉ đánh giá 11 nguồn sau. Với mỗi nguồn, mở TRANG ĐIỀU KHOẢN/GIẤY PHÉP gốc của chính nguồn đó.
1. FRED (Federal Reserve Bank of St. Louis)
2. World Bank Open Data
3. Our World in Data
4. BLS
5. US Census Bureau
6. SEC EDGAR
7. Chronicling America (Library of Congress)
8. HathiTrust
9. CourtListener / PACER (hồ sơ tòa án Mỹ)
10. Pexels
11. Pixabay

QUY TẮC: Mỗi nguồn trích nguyên văn một câu ≤ 15 từ quan trọng nhất trong điều khoản. Không kết luận "chắc chắn dùng được". Điều khoản không rõ → ghi "không rõ". Trả lời bằng tiếng Việt, giữ nguyên tên tiếng Anh.

XUẤT RA (NGẮN, chỉ 1 bảng):
| # | Nguồn | Link trang điều khoản | Trích (≤15 từ) | Loại giấy phép | Cần ghi nguồn? | Có điều kiện riêng (logo, người trong ảnh, tư liệu bên thứ ba)? | Mạnh ở chủ đề nào |
Sau bảng: tối đa 5 dòng lưu ý.
```

## Prompt 3D: Content ID claim nhầm và quy tắc public domain
**Lưu thành:** `3D-contentid-publicdomain.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

BỐI CẢNH: Tôi làm kênh YouTube tiếng Anh dùng tư liệu công cộng (phim NASA, NARA, phim lưu trữ cũ).

NHIỆM VỤ:
1. Tìm 5–8 vụ có thật: tư liệu công cộng hoặc của chính phủ Mỹ bị Content ID claim nhầm trên YouTube. Mỗi vụ ghi link bài báo hoặc bài của creator, năm, ai claim, kết quả.
2. Tóm tắt cách khiếu nại (dispute) Content ID theo trang hỗ trợ chính thức của YouTube (support.google.com/youtube): các bước, thời hạn, rủi ro. Có link.
3. Quy tắc public domain của Mỹ, theo U.S. Copyright Office và Cornell "Copyright Term and the Public Domain": tác phẩm của chính phủ liên bang; tác phẩm xuất bản trước 1931; nhóm 1931–1977 không có ghi chú bản quyền hoặc không gia hạn. Có link.

QUY TẮC: không kết luận pháp lý chắc chắn. Trả lời bằng tiếng Việt.

XUẤT RA (NGẮN): 1 bảng các vụ claim, 1 danh sách các bước khiếu nại, 1 bảng quy tắc public domain. Không viết mở bài dài.
```

---

## Prompt 2a-1: Kênh lớn mảng tiền và kinh doanh (ưu tiên thấp)
**Lưu thành:** `2a1-channels-money.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật trên YouTube. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

NHIỆM VỤ: Liệt kê 15 kênh YouTube tiếng Anh trên 100K sub, làm video dài về lịch sử kinh tế, tiền tệ, bong bóng tài chính, công ty sụp đổ, lừa đảo tài chính, mà KHÔNG lộ mặt người dẫn (chỉ có giọng). Mở trang kênh thật để đọc số.

QUY TẮC: số sub/view ghi đúng như YouTube hiển thị. Không đọc được → "chưa đo". "Giọng AI" chỉ ghi khi có bằng chứng (kênh tự nói, nhiều bình luận nhắc), nếu không thì ghi "không chắc". Trả lời bằng tiếng Việt.

XUẤT RA (NGẮN, chỉ 1 bảng):
| # | Kênh (link @) | Sub | Số video | Video mới nhất (link, view, ngày) | Video nhiều view nhất 12 tháng qua (link, view) | Loại hình ảnh chính (tư liệu thật / hoạt hình / stock / AI) | Giọng người/AI/không chắc |
```

## Prompt 2a-2: Kênh lớn mảng lịch sử và kỹ thuật (ưu tiên thấp)
**Lưu thành:** `2a2-channels-history.md`

```text
Bạn PHẢI tìm kiếm web và mở trang thật trên YouTube. Nếu không truy cập được web, chỉ trả lời đúng một câu "KHÔNG CÓ WEB" rồi dừng.

NHIỆM VỤ: Liệt kê 15 kênh YouTube tiếng Anh trên 100K sub, làm video dài về lịch sử Mỹ thế kỷ 20, Chiến tranh Lạnh, kỹ thuật/hạ tầng, thảm họa công nghiệp, quảng cáo/tiêu dùng xưa, mà KHÔNG lộ mặt người dẫn (chỉ có giọng). Mở trang kênh thật để đọc số.

QUY TẮC: số sub/view ghi đúng như YouTube hiển thị. Không đọc được → "chưa đo". "Giọng AI" chỉ ghi khi có bằng chứng (kênh tự nói, nhiều bình luận nhắc), nếu không thì ghi "không chắc". Trả lời bằng tiếng Việt.

XUẤT RA (NGẮN, chỉ 1 bảng):
| # | Kênh (link @) | Sub | Số video | Video mới nhất (link, view, ngày) | Video nhiều view nhất 12 tháng qua (link, view) | Loại hình ảnh chính (tư liệu thật / hoạt hình / stock / AI) | Giọng người/AI/không chắc |
```

---

## Sau khi có file

Claude Code sẽ:
- chép vào `research/en-01/gemini/`;
- kiểm ngẫu nhiên số liệu bằng trình duyệt;
- ghi kết quả vào `CHECKLOG.md`;
- gộp 6A–6D thành ma trận 14 chủ đề.

Đủ phần 6 thì Claude Code làm P7 + P9 (`R1_bao_cao.md`) luôn, không cần chờ 2a.
