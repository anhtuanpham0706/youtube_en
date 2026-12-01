# Biên bản kiểm file Gemini (T-EN01)

Ngày kiểm: 29/11/2026. Người kiểm: Claude Code, đo lại bằng trình duyệt trong app.

## Lượt 2: 1-formats, 2b-small-channels, 7-revenue → ĐẠT, kèm ghi chú

| # | Dữ liệu Gemini | Đo lại | Kết quả |
|---|---|---|---|
| 1 | @WorldView-Documentary 48.1K sub, video 1.3M view (1 tháng) | 48.1K sub, 136 video; video "Elizabeth I…" 1.4M view, 1 tháng | Khớp (view tăng thêm) |
| 2 | @ColdWarFilms1947 3.89K sub, video 80K view (3 tháng) | 3.89K sub, 250 video; có video 80K, 3 tháng | Khớp |
| 3 | @aftermath.public 3 sub, 36 video, view 1–80 | 3 sub, 38 video, view 0–81 | Khớp |
| 4 | CookStudio: 4.474 kênh, 2.497 bật kiếm tiền, 2.575 kênh mới | Trang gốc đúng các số này | Khớp |
| 5 | CookStudio: 1.186 kênh mới bật (46,1%); 306 kênh ≥ $1K/tháng | Đúng | Khớp |
| 6 | CookStudio: giọng AI 38,9% (63/162), giọng người 41,5% (307/740) | Đúng | Khớp |
| 7 | CookStudio: video ≥ 20 phút, 53,1% có RPM ≥ $3 | Đúng | Khớp |
| 8 | Rex's Hangar Ehfn30pk1x4: "100K–400K+" | 409.433 view (06/2025) | Khớp |
| 9 | Fascinating Horror 9ksj6J7sNBk: "700K–1.3M" | 760.398 view | Khớp |
| 10 | CaspianReport XIFWG8ea6HI 639K | 639.807 view (2019) | Khớp |
| 11 | Plainly Difficult / Fascinating Horror "137K–1.4M" | 345K, 353K | Khớp với khoảng nêu |
| 12 | Reddit 1w77eiz: kênh lịch sử 43K sub, $14K | Trình duyệt chặn reddit | **Chưa kiểm** |

**Ghi chú:**
- 2b chỉ có **27 kênh**, chưa đủ 40 kênh như yêu cầu. Nhiều cột còn "chưa đo". Kênh World View đăng phim có hậu tố "OTF", nhiều khả năng là phim cấp phép lại, không phải tự làm. Không dùng kênh này làm mẫu "kênh nhỏ bứt phá".
- Ở 1-formats, ví dụ Buildfall (j24Dv5tPu8o) chỉ có 3 view. Ví dụ CaspianReport đăng từ 2019. Ví dụ đúng là có thật, nhưng không chứng minh được nhu cầu hiện nay.
- Ở 7-revenue, các mục 5b và 8 là mô hình giả định, chưa phải số đo. Ảnh công thức (image1–3) bị mất khi xuất file.

**Phát hiện quan trọng khi kiểm (CookStudio, đọc trực tiếp):** tỷ lệ bật kiếm tiền theo phong cách hình ảnh:
- footage có bình luận 50,4%
- photo documentary 50,0%
- stock footage + giọng đọc 45,5%
- ảnh AI 31,9%
- video AI 32,2%
- hoạt hình 2D 29,9%

Số này ủng hộ định dạng tư liệu thật đã chọn ở T-VN06.

## Prompt 4 (chính sách)
Gemini từ chối. Claude Code tự làm → `4-policy.md`, đọc trực tiếp trang support.google.com.

## Prompt 5 (mổ xẻ video)
Gemini không làm được → Claude Code tự làm `5-video-teardown.md` (30/11), dữ liệu đo trực tiếp trên YouTube.


## Lượt 3 (brief v2): 6A–6D, 3A–3D, 2a-1, 2a-2 → ĐẠT, kèm ghi chú. Còn thiếu 6E.

Kiểm ngày 30/11/2026. Đọc trực tiếp `ytInitialPlayerResponse` của từng video (view, độ dài, ngày đăng, sub kênh).

| # | Video (Gemini) | Đo lại | Kết quả |
|---|---|---|---|
| 1 | Her Style Audit 3IB7cYx7LhI: 20.3K sub, 363K view, 15:39 | 20.3K sub, 366.717 view, 16 phút, 25/06/2026 | Khớp |
| 2 | List 25 q7MNwQmLUWA: 1.1M view, chưa đo phút | 1.158.891 view, **22 phút**, kênh **2.85M sub** | Khớp. Đủ ≥10 phút → chủ đề 3 là **Bão hòa** |
| 3 | All Out Warfare OXEQh7GWQyQ: 56.9K sub, 116K, 3:24:31 | 116.096 view, 205 phút, 21/08/2026 | Khớp. Lưu ý: video tổng hợp 3 giờ |
| 4 | Dear Old Blighty 3umrQ8OAzvU: 75.3K sub, 122K, chưa đo phút | 75.5K sub, 123.563 view, **27 phút**, 11/09/2026 | Khớp. Đủ ≥10 phút → kênh nhỏ chen được thật |
| 5 | SIGNUM 3_InXUl9180: 27.1K sub, 155K | 27.2K sub, 155.987 view, **194 phút**, 09/02/2026 | Khớp. Cũng là video tổng hợp 3 giờ |
| 6 | Adam's Axiom LQ0S_IPUOrM: 319K, 15:48 | 319.488 view, 16 phút, 10/01/2025, 42K sub | Khớp |
| 7 | Pure Declassified vKiqdIABYlk: 135K sub, 159K | 136K sub, 159.196 view, 44 phút | Khớp. Phim cấp phép lại (nhãn "SLICE EXPERTS") |
| 8 | David Hoffman aXSKeBhvuao: 162K, 12:16 | 162.935 view, 12 phút, 11/03/2025 | Khớp |
| 9 | Modern MBA _LFOH9PGvv0: 210K, 41:47 | 210.708 view, 42 phút | Khớp |
| 10 | USCSB HmiQFYGc6C4: 677K | 681.687 view, 18 phút, 30/09/2026 | Khớp |
| 11 | Ghost Town Two DVQDjlW9iaM, RangerRickTV 08IrLSpW6zw, 2swag 9Xs418q7u9I | 449K / 556K / 2.30M, đều quay tại hiện trường | Khớp |
| 12 | Pawn Stars E-LWI4LA0-Q (chủ đề 10) | Trích đoạn chương trình TV, 12/11/2025 | Khớp số, nhưng **lệch chủ đề**, loại |
| 13 | BRCg2DOVQ8c (AmericaLookback, 37K) | Không đọc được trang | **Chưa kiểm** |
| 14 | DVIDS: bắt buộc dòng "non-endorsement disclaimer" | Trang dvidshub.net/about/copyright đúng như vậy | Khớp |
| 15 | NASA: logo không phải public domain, phải ghi NASA là nguồn | Trang nasa.gov đúng | Khớp |
| 16 | Content ID: dispute trong 5 ngày thì giữ doanh thu, bên claim có 30 ngày | Trang support 7000961 và 2797454 đúng | Khớp |
| 17 | Census: tài sản đa phương tiện "not licensed for commercial" | Trang bị Cloudflare chặn (403) | **Chưa kiểm** |

**Ghi chú:**
- Phần 6: nhiều ô "chưa đo phút" và phân loại của Gemini chưa nhất quán. Em đã phân loại lại trong `6-matrix.md` bằng số đo lại ở trên.
- Chủ đề 5: Gemini xếp "Bão hòa" dựa vào 3 video ≥100K, nhưng cả 3 là kênh châu Á (EZ Sử, EBS, Upbit), không phải kênh tiếng Anh bản địa. Xếp lại thành **Nông**.
- Chủ đề 2 "Trống" chỉ có nghĩa là ít video *mới*. Kết quả tìm kiếm toàn video cũ 2–8 năm, nghĩa là đề tài đã có người làm từ lâu, không phải chưa ai làm.
- 2a-1 / 2a-2: phần lớn ô "chưa đo". Chỉ dùng làm danh sách tên kênh tham khảo, không dùng số liệu.
- Nguồn 3A–3C: không nguồn nào được ghi là "dùng tự do mọi thứ". Luôn phải kiểm từng tệp. Danh sách nguồn an toàn nằm trong `6-matrix.md`, mục C.

## 6E (benchmark 5 kênh) → ĐẠT số view, có lỗi gắn link

| Video | Đo lại | Kết quả |
|---|---|---|
| How Money Works QmWyQ-BCD8E: 3.1M | 3.106.696 view, 19 phút, 07/09/2026 | Khớp |
| Modern MBA niQ7mk13xew: 1.7M | 1.764.989 view, 54 phút | Khớp |
| Company Man P6bN1WjZVSQ: 345K | 345.412 view, 11 phút | Khớp |
| Wendover gLkbK8h_9fc: 2.3M | 2.371.373 view | Khớp |
| Grant Rudow 1XYtTmCLmNE (BNPL): 2.7M | 2.728.737 view, 156K sub | Khớp |
| By Kristina Studio iT89u5c7sDM: 10K | 10.924 view, 68.6K sub | Khớp |
| 7FIufJFQpIE gắn cho HMW "Jensen Huang" | Thực ra là "It's Worth Being Angry About This" của **Hank Green** | **Sai link** |
| NyOeLB0WVNE gắn cho Patrick Boyle "Resurrection of Jensen Huang" | Thực ra là "Elon Musk's Power Plant on Wheels" (dòng #4) | **Sai link** |

Ghi chú: 10 góc gợi ý ở Nhiệm vụ 3 đều là chuyện thời sự (BNPL, lừa đảo tiền ảo…), thiếu tư liệu lưu trữ. Không hợp định dạng tư liệu thật, em không dùng trong R1.
