# Brief tập 3: "The Newspaper That Made Ponzi, Then Ended Him"

- **Người viết:** Claude Code · **Ngày:** 09/12/2026 · **Trạng thái:** chờ anh Tuấn chốt tiêu đề và thumbnail
- **Nhóm:** A (cơn sốt, lừa đảo)
- **Thời lượng dự kiến:** 12–14 phút (tập 1 dài 12:38 là mức vừa; hồ sơ cũ dự 15–18 phút, em muốn gọn lại)
- **Hồ sơ nền:** `research-outline.md` (01/12, chưa qua `fact-checker`)

## Tiêu đề và thumbnail (chốt trước khi viết)

| # | Tiêu đề (≤ 60 ký tự, `so-lieu.mjs` đều Đạt) | Ý thumbnail (hình chính · chữ ≤ 4 từ) |
|---|---|---|
| A | **The Newspaper That Made Ponzi, Then Ended Him** (44) | Trang Boston Post 1920 với tít to, chân dung Ponzi 1915 (Bain) cắt từ trang báo · **19 DAYS** |
| B | **Boston Lined Up to Be Robbed** (28) | Hàng người dài trước cửa School Street (ảnh tư liệu; không có thì khắc gỗ AI `A12`) · **THE LINE** |

**Em chọn A.** Lý do:
- Có tên **Ponzi**, từ khán giả đã biết (bài học 06/12: dùng từ quen, hiểu ngay).
- Có hứa hẹn "chuyện ngược": tờ báo vừa nâng vừa hạ ông ta.
- B hay hơn về giọng văn nhưng không có từ khóa, dễ lặp lỗi "khó hiểu" như N3 của tập 1.

## Bằng chứng có người xem

**Chưa có.** Máy thiếu `yt-dlp` nên radar không chạy (`brew install yt-dlp` mới chạy được), và tìm web không cho số view.
- Đã biết (chưa đo trực tiếp): Patrick Boyle, "Charles Ponzi The Documentary", khoảng 1,4–2,1 triệu view, dài 1 giờ 12 phút → chủ đề có người xem rất lớn.
- Việc cần: cài `yt-dlp`, chạy radar lấy 3–5 video cùng đề ở kênh nhỏ (xem kênh nhỏ làm đề này được bao nhiêu) rồi bổ sung vào bảng này **trước khi chốt tiêu đề**.

## Khác tập trước (`docs/so-khac-biet.md`)

| Cột | Tập 2 | Tập 3 (đề xuất) | Khác? |
|---|---|---|---|
| Cách mở | Cụm từ quen "You know the phrase…" → hội chợ 1893 | Vào thẳng một buổi sáng: **bộ đếm "Day 1 of 19"** kèm hàng người, câu hỏi trong 30 s đầu | Khác |
| Cú lật | Phòng thí nghiệm: không có rắn | **Tờ báo là người nâng ông ta lên trước khi đánh sập** (24/7 là bài đưa tin, cần kiểm bản gốc) | Khác |
| Cấu trúc | 4 phần theo nhân vật | **Đếm ngược theo ngày**, 19 ngày | Khác |
| Cách kết | Nối tập 1, "Next time", câu hỏi chung | Không dùng "Next time"; kết bằng **hình ảnh quay lại hàng người**, rồi 1 câu hỏi cụ thể về đám đông | Khác |
| Đồ họa chủ lực | Trang sách, biên bản | **Biểu đồ đường cong tiền vào** (dấu ấn kênh) + bộ đếm ngày | Khác |

Khác 5/5 cột (yêu cầu ≥ 2).

**Bài học `docs/learnings.md` áp dụng:**
- Tiêu đề và thumbnail dùng từ khán giả đã biết ("Ponzi"), hứa hẹn hiểu ngay.
- 30 giây đầu: ~75 từ, mỗi câu < 15 từ, có ≥ 1 câu hỏi, `voice_lint --chi-30s` 0 LỖI.
- Kênh đang thiếu **hiển thị**, không phải thiếu giữ chân (Short 1 xem trung bình 80 %): tập này cần tiêu đề dễ được đề xuất, nên bám từ khóa "Ponzi".

## Câu chuyện trong 3 câu

1. **Mở:** một sáng tháng 7/1920 ở School Street, Boston, hàng người xếp trước văn phòng một người nhập cư 38 tuổi hứa lãi 50 % trong 45 ngày. Hỏi: *một tờ báo viết gì mà trong 19 ngày hàng người đó quay sang đòi tiền?*
2. **Cơ chế:** phiếu đổi tem quốc tế nghe hợp lý, nhưng phép tính của Barron cho thấy cần ~160 triệu phiếu trong khi cả thế giới chỉ có ~27.000; tiền thật chảy từ người sau sang người trước. Cú lật: khi Ponzi trả tiền cho người đòi, **đám đông reo hò**, vì trả được tiền lại là bằng chứng.
3. **Kết:** Ponzi đầu thú 12/8; ngân hàng đổ, chủ nợ lấy lại rất ít; Florida 1925; chết ở Rio 1949 với 75 USD. Cơ chế nằm ở đám đông, không ở tờ phiếu.

## Vì sao tập này

- **Góc riêng:** kể theo **19 trang báo, từng ngày** (Boyle làm tiểu sử 1 giờ 12; Apple TV làm phim dựng). Đám đông là nhân vật chính, dùng trang báo thật có gạch chân và biểu đồ tự dựng.
- **Tư liệu thật trước 1931:** có, nhưng **báo Boston Post 1920 khó lấy** (không có trên Chronicling America). Phải dựa báo các thành phố khác (NY Tribune, Evening Star, Washington Times…) viết về vụ này; Anti chưa vào được trang tìm kiếm, cần anh hoặc em mở bằng trình duyệt.
- **Nối chuỗi:** tập 1 (Miller 1899) là "Ponzi trước Ponzi"; tập 3 là bản chính, nên cuối tập 1–2 đã giới thiệu sẵn.

## Tư liệu Antigravity cần tìm (B1, theo luật 2a)

Mức tối thiểu: **≥ 30 hình, ≥ 3 đoạn phim, ≥ 3 loại nguồn gốc**, mục "Chi tiết đắt" 5–10 chi tiết, `refs.md`.

| # | Tư liệu | Nơi tìm (ưu tiên) | Dùng cho đoạn |
|---|---|---|---|
| 1 | Báo 24/7–13/8/1920 từ **≥ 3 tờ, nhiều ngày** (đưa tin Ponzi, Barron, McMasters, Hanover, đầu thú) | Chronicling America, NYS Historic Newspapers, Fultonhistory (tải tay nếu bị chặn) | Đếm ngược 19 ngày |
| 2 | Phim thời sự Boston 1920 hoặc cùng thời (phố, đám đông, ngân hàng); nếu không có thì ghi "(illustrative)" | archive.org (Prelinger), LoC, NARA | Mở đầu, cao trào |
| 3 | Ảnh Ponzi: Bain 1915 (LoC LCCN 2014711137), ảnh 1920 trên báo | LoC, báo gốc | Nhân vật |
| 4 | Phiếu đổi tem IRC mẫu, tem 1920, bưu điện | Smithsonian Postal Museum, Wikimedia | Giải thích cơ chế |
| 5 | Tờ rơi, séc, hợp đồng Securities Exchange Co. | NARA (*Prologue* 2010 có hồ sơ tù), archive.org | Cơ chế |
| 6 | Hồ sơ tòa: *Ponzi v. Fessenden* (1922), hồ sơ liên bang | Justia, archive.org | Phần sau |
| 7 | Bản đồ Boston–Montreal, ảnh School Street, Hanover Trust, Bowdoin Sq | LoC, Wikimedia | Bối cảnh |
| 8 | Sách gốc: Ponzi tự truyện *The Rise of Mr. Ponzi* (1936) và báo cáo Hanover | archive.org / HathiTrust (kiểm bản quyền từng trang) | Trích dẫn có trang |

**Tránh:** ảnh Leslie Jones (BPL, CC BY-NC-ND), ảnh mug shot Bettmann nếu chưa có nguồn PD rõ (dùng bản báo 1920), bản scan Boston Post từ kho trả phí.

## Câu hỏi mở cho người xem (2–3)

1. Giữa tập: *Nếu bạn xếp hàng hôm đó và thấy người trước nhận đủ tiền, bạn có tin không?*
2. Cuối tập: *Điều gì khiến bạn tin vào một đám đông hơn là tin vào một phép tính?*

## Câu hỏi cần nguồn (gửi `fact-checker` sau B2)

Danh sách 10 mục ở `research-outline.md` mục 5; ưu tiên:
1. Bài Boston Post 24/7/1920 là bài khen hay phanh phui? (đang lệch nguồn, ảnh hưởng cú lật).
2. Tổng tiền thu và số người góp (20 triệu/15.000 hay 10 triệu/30.000).
3. Ngày Post đăng tiền án Montreal.
4. Chủ nợ lấy lại bao nhiêu xu/USD; án 5 năm hay 2 năm; số tội danh.

## Rủi ro

- **Pháp lý / người còn sống:** không có người trong cuộc còn sống; không nhắc coin/MLM hiện nay.
- **Dữ kiện tranh cãi:** nhiều số lệch giữa Wikipedia và massmoments; phải chốt sau `fact-checker`.
- **Thiếu hình:** Boston Post bản gốc, phim đúng sự kiện. Có thể phải dựa nhiều vào báo thành phố khác và ảnh minh họa (`public/en-ep03/ai-clips/` đã có 14 clip AI, thêm 19 shot chờ ảnh).
- **Đối thủ mạnh:** từ khóa "Ponzi" rất cạnh tranh; thắng nhờ góc đếm 19 ngày, không phải nhờ tên.

## Chi phí

0đ cho tư liệu. Giọng đọc theo nov.ai.vn (~25–30 nghìn đ/tập; số dư 2.100đ **cần nạp trước khi đọc tập 3**). Dreamina còn 1.749 credit hết hạn 24/12, chỉ chạy khi anh duyệt.
