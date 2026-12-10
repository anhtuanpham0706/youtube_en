# Checklist đăng video (bản đầu: tập 1, sáng 06/12/2026)

Người làm: anh Tuấn. Đánh dấu từng ô theo thứ tự. Chữ tiếng Anh cần chép nằm trong các file được trỏ tới, không gõ lại tay.

## A. Chuẩn bị file (5 phút, làm trên máy)

**Đã gom sẵn (05/12):** `out/upload-ep01/` gồm `1-kenh/` (avatar, banner, watermark, `mo-ta-kenh.txt`, `tu-khoa-kenh.txt`) và `2-video/` (mp4, srt, thumbnail V2 (đổi 06/12), `1-tieu-de.txt`, `2-mo-ta.txt`, `3-tag.txt`, `4-binh-luan-ghim.txt`). Mở file .txt → Cmd+A → Cmd+C → dán vào Studio.

- [ ] Video tập 1: `out/en-ep01/en-ep01-v5c.mp4` (706 MB, 1080p, 12:38)
- [ ] Phụ đề: `out/en-ep01/en-ep01.srt`
- [ ] Thumbnail: `out/brand/Thumb-EP01-V2.png`
- [ ] Gói chữ: `research/en-01/ep01-miller/publish.md` (tiêu đề, mô tả, bình luận ghim, tag)
- [ ] Sao lưu lên Drive **trước khi đăng**: `en-ep01-v5c.mp4`, `public/en-ep01/film/`, `public/en-ep02/film/`, `out/en-ep02/en-ep02-v3.mp4`

## B. Setup kênh (làm một lần, trước khi tải video)

- [ ] **Xác minh số điện thoại**: studio.youtube.com → Cài đặt → Kênh → Điều kiện sử dụng tính năng. Phải xác minh thì mới tải thumbnail tự chọn được (có thể phải chờ tới 24 giờ, nên làm việc này đầu tiên).
- [ ] Handle `@TheCrowdLedger`, tên kênh **The Crowd Ledger**
- [ ] Ảnh đại diện: `out/brand/Brand-Avatar-A.png`
- [ ] Banner: `out/brand/Brand-Banner.png` (xem trước trên cả máy tính và điện thoại)
- [ ] Watermark (Tùy chỉnh → Thương hiệu): `out/brand/Brand-Watermark.png`, hiện **ở cuối video**
- [ ] Mô tả kênh: chép khối tiếng Anh ở `docs/BRAND.md` mục 8
- [ ] Từ khóa kênh: dòng "Từ khóa kênh" ở `docs/BRAND.md` mục 8
- [ ] Mặc định tải lên (Cài đặt → Mặc định tải lên): danh mục **Education**, ngôn ngữ **English**, giấy phép **Standard YouTube License**. Làm một lần, các tập sau đỡ phải chọn lại.
- [ ] Quốc gia kênh: chọn nước anh muốn (ảnh hưởng chuyện kiếm tiền sau này, không ảnh hưởng người xem)

## C. Tải video lên (khoảng 20–30 phút, chủ yếu chờ xử lý)

Tải lên ở chế độ **Riêng tư (Private)** trước. Kiểm xong mới công khai.

- [ ] Kéo `en-ep01-v5c.mp4` vào Studio → Tạo → Tải video lên
- [ ] **Tiêu đề:** *The Ponzi Scheme Before Ponzi*
- [ ] **Mô tả:** chép nguyên khối trong `publish.md` (có sẵn chương 0:00…11:20)
- [ ] **Thumbnail:** tải `Thumb-EP01-V2.png`. Nếu chưa xác minh xong số điện thoại thì để mặc định, đổi sau.
- [ ] **Danh sách phát:** tạo playlist mới (ví dụ "Swindles & Manias") và thêm video vào
- [ ] **Dành cho trẻ em:** Không
- [ ] **Hiện thêm → Nội dung đã chỉnh sửa / tổng hợp (Altered content):** **Không** (lý do ghi trong `publish.md`)
- [ ] **Tag:** chép dòng tag trong `publish.md`
- [ ] **Ngôn ngữ video:** English · **Danh mục:** Education
- [ ] **Phụ đề:** Thêm → Tải tệp lên → "Có thời gian" → `en-ep01.srt`, ngôn ngữ English
- [ ] **Màn hình kết thúc:** 20 giây cuối → thêm nút **Đăng ký** + 1 ô "Video phù hợp nhất với người xem" (tập 2 chưa có nên dùng ô tự chọn)
- [ ] **Thẻ (Cards):** bỏ qua ở tập 1
- [ ] **Bước "Kiểm tra" (Checks):** chờ YouTube quét bản quyền. **Không có cảnh báo** thì đi tiếp. Có claim thì chụp màn hình gửi Claude, **chưa công khai**.

## D. Kiểm khi video còn Riêng tư (10 phút)

- [ ] Chờ xử lý xong **HD 1080p** (lúc đầu chỉ có 360p, chờ 10–30 phút)
- [ ] Xem lướt trên điện thoại: hình, tiếng, phụ đề bật được
- [ ] Thanh thời gian chia **chương** đúng (0:00 Twenty years before Ponzi …)
- [ ] Thumbnail hiện đúng V2

## E. Công khai

- [ ] Chọn **Lên lịch** hoặc **Công khai**. Gợi ý: **21:00 giờ VN**, tức 9:00 sáng giờ New York, lúc khán giả Mỹ bắt đầu xem.
- [ ] Ngay sau khi công khai: **ghim bình luận** câu hỏi trong `publish.md` (đăng bình luận bằng tài khoản kênh → ⋮ → Ghim)
- [ ] Gửi link video cho Claude để ghi vào `publish.md` tập 2 (thay `[EP1 LINK]`)

## F. Sau khi đăng

- [ ] 48 giờ sau: YouTube Studio → Analytics → **Chế độ nâng cao → Xuất → CSV** (file zip), lưu vào `~/Downloads/youtube-machine/channels/crowd-ledger/kenh/so-lieu/`, kèm ảnh chụp đồ thị giữ chân → báo Claude. Claude ghi vào `docs/learnings.md`. Lặp lại ở mốc 7 ngày.
- [ ] Trả lời vài bình luận đầu tiên bằng tài khoản kênh. Không dùng tương tác giả, không nhờ người bấm hàng loạt.
- [ ] Khi tập 2 lên (12–13/12): sửa màn hình kết thúc tập 1, trỏ sang tập 2.

## Nếu gặp sự cố

| Sự cố | Làm gì |
|---|---|
| Video 0–1 view | Theo `docs/so-tay-youtube.md` mục 1–2, không xóa đăng lại |
| Không có nút tải thumbnail | Chưa xác minh số điện thoại → làm mục B đầu tiên, tạm để thumbnail mặc định |
| Claim bản quyền ở bước Kiểm tra | Giữ Riêng tư, chụp màn hình (đoạn nào, ai claim) gửi Claude. Tư liệu đều PD nên thường khiếu nại được, nhưng cần xem đoạn nào trước |
| Chương không hiện | Mô tả phải có dòng `0:00` đầu tiên và ít nhất 3 chương, mỗi chương ≥ 10 s (gói đã đúng, kiểm lại có chép thiếu không) |
| Phụ đề lệch | Xóa và tải lại `.srt`, chọn đúng loại "Có thời gian" (With timing) |
