# T-EN44: B1 tư liệu tập 4 (nhà Sears bán qua catalog)

- **Chủ:** Antigravity · **Giao:** 11/12/2026 bởi Claude Code · **Bước:** B1 (luật 2a) trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. Không dịch vụ trả phí, không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- `research/en-01/ep04-sears-homes/brief.md` (đề, góc, câu hỏi cần nguồn). Mẫu cách làm: `research/en-01/ep03-brinkley/` (`sources.md`, `notes.md`, `refs.md`).
- Thư mục mới: `public/en-ep04-sears/raw/`, `public/en-ep04-sears/film/`. Không đụng thư mục tập khác.

## Việc

**Phần A (làm trước, quyết định tiêu đề): Sears có siết nhà của khách không?**
Tìm **nguồn gốc**, chép nguyên văn + ngày + trang + URL vào `notes.md`:
1. Báo cáo thường niên Sears 1931–1936: nợ nhà (11 triệu USD năm 1934?), nhà bị siết, bộ phận Modern Homes đóng/mở lại.
2. Số nhà bị siết: nguồn thứ cấp mâu thuẫn ("hàng chục nghìn" và "396 căn"). Mỗi con số từ đâu ra, thời gian và phạm vi nào? Ghi "chưa có nguồn gốc" nếu không thấy.
3. Ít nhất 1 vụ siết nhà cụ thể (thông báo đấu giá, hồ sơ đất, báo địa phương, án tòa), có tên, nơi, năm.
4. Cho vay: bắt đầu 1911?, dừng 1933 hay 1934?; đơn vay hỏi những gì (trang catalog có mẫu đơn); lãi suất, số năm.
5. Số nhà đã bán 70.000–75.000: ai ước tính, dựa vào đâu; Sears tự nêu số nào. Hồ sơ bán nhà có bị hủy không.

**Phần B. Hình và phim:**
6. ≥ 30 hình dùng được, ≥ 3 phim, ≥ 3 loại nguồn gốc. Catalog trên archive.org (mã ở brief): tải **trang chọn lọc** nét cao, không tải cả cuốn: bìa, 6–8 mẫu nhà đẹp có giá, mặt bằng, trang cho vay/trả góp, trang "toa tàu", thư khen của khách, hình nhà máy gỗ. `visittosearsroeb00sear` (1914): bên trong Sears.
7. Một mẫu nhà "nhân vật chính" có đủ: hình màu hoặc nét, mặt bằng, giá, ảnh nhà thật còn lại. Đề xuất 2 mẫu. Hình này dùng cả cho thumbnail.
8. Phim: tàu hàng, ga tỉnh lẻ, thợ dựng nhà, gia đình 1910–20s; Đại Suy thoái (phim chính phủ, NARA/LoC/Prelinger). Ghi "(illustrative)" nếu không đúng sự kiện.
9. **Kiểm quyền từng tệp.** Bản in Mỹ tới hết 1930 là PD; tài liệu 1931–1940 phải có lý do riêng (không gia hạn, chính phủ…). Ảnh Commons CC BY/BY-SA: ghi tác giả, giấy phép. Không dùng kho trả phí, watermark, ảnh từ blog. **Mở tận mắt từng ảnh, so năm và nơi với nhãn** (tập 3 dính ảnh 1948 ghi 1920s); nhà hãng khác (Aladdin, Montgomery Ward, Gordon-Van Tine) không được ghi là Sears.

**Phần C. Hiểu chuyện:**
10. `notes.md`: mốc thời gian, "Chi tiết đắt" 5–10 mục có nguồn gốc (thư khách, số mảnh gỗ, giá, câu quảng cáo lạ), nhân vật thật nào kể được cả vòng đời căn nhà không?
11. `refs.md`: 5–8 video/bài/sách (có 3 video trong brief): họ kể gì, **bỏ sót gì**, người xem hỏi gì trong bình luận. Không dùng hình/lời.

## Claude đã tra trước cho Phần A (11/12, đừng tra lại, chỉ lấp chỗ thiếu)

- Nguồn thứ cấp: Richmond Fed 2019 ghi Sears phải siết nhà của nhiều khách (không có số). "396 căn" chỉ ở một blog (sears-homes.com 2013), gộp cả siết nợ lẫn tự giao nhà, không dẫn nguồn. "11 triệu USD" năm 1934 là nợ **thanh lý** (liquidated), không phải "siết"; chưa thấy bản gốc báo cáo.
- Vụ cụ thể: thông báo siết nhà ở Massapequa Park, NY (trustee William C. Reed; kithousehunters.blogspot.com 2017). Tên trustee để tìm hồ sơ: Walker O. Lewis (1911–1929), E. Harrison Powell (1929–1933).
- **Còn thiếu:** bản gốc báo cáo Sears 1932–1934; một gia đình có tên; báo đăng thông báo đấu giá.

## Đầu ra (bắt buộc đủ)

- `public/en-ep04-sears/raw/`, `film/`, `contact-sheet-raw.jpg` (≤ 1600 px)
- `research/en-01/ep04-sears-homes/notes.md`, `sources.md`, `refs.md`
- Báo cáo `docs/reports/T-EN44-antigravity-report.md` (≤ 40 dòng): **dòng đầu trả lời Phần A** (tiêu đề "Took Back" đứng vững / không / yếu), đếm so mức tối thiểu, việc cần anh Tuấn tải tay (kèm URL).

## Tự soát

- [ ] Mỗi tệp có dòng `sources.md`: URL, năm, giấy phép, lý do PD.
- [ ] Đã mở xem contact sheet; không lọt ảnh hiện đại không ghi rõ, nhà hãng khác.
- [ ] Mọi con số trong `notes.md` ghi rõ gốc hay thứ cấp.

## Không làm

Không viết kịch bản, không chạy `fact-checker`, không vượt chặn bot. Chỗ không làm được ghi "Cần Claude quyết".

## Xong thì

Ghi "Xong T-EN44, chờ Claude" vào dòng Antigravity trong `docs/STATE.md`, commit + push (không media).
