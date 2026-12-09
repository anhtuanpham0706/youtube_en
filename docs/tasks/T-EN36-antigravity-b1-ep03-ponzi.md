# T-EN36: B1 tư liệu tập 3 "The Real Reason Ponzi Collapsed in 19 Days"

- **Chủ:** Antigravity · **Giao:** 09/12/2026 bởi Claude Code · **Bước:** B1 trong `docs/WORKFLOW.md` (áp mục 2a nghiên cứu sâu)
- **Trần chi phí:** 0đ. Không dịch vụ trả phí, không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- `research/en-01/ep01-ponzi/brief.md` (bảng "Tư liệu Antigravity cần tìm", 8 dòng), `research-outline.md` (mốc thời gian, bảng số lệch nguồn, mục 5 dữ kiện cần kiểm).
- Thư mục làm việc: `public/en-ep03/raw/`, `public/en-ep03/film/` (clip AI ở `public/en-ep03/ai-clips/` **không đụng**). Hồ sơ chữ ở `research/en-01/ep01-ponzi/`.
- Mẫu làm theo tập 1/2: `research/en-01/ep01-miller/` (`sources.md`, `notes.md`) và cách đặt tên ảnh trong `public/en-ep01/raw/`.

## Việc

1. Tìm và tải **≥ 30 hình dùng được**, **≥ 3 đoạn phim**, **≥ 3 loại nguồn gốc độc lập** (báo, hồ sơ tòa/chính phủ, sách/thư/quảng cáo). Báo: ≥ 3 tờ, nhiều ngày khác nhau trong 24/7–13/8/1920. Phim: ưu tiên đúng sự kiện; không có thì phim Boston/đám đông cùng thời, ghi "(illustrative)". Không dùng bản có watermark hãng stock.
2. Ưu tiên theo bảng trong brief. Chronicling America bị chặn với agent: thử `loc.gov` API/ảnh trực tiếp, nếu không được thì **ghi "cần anh Tuấn tải tay" kèm URL cụ thể**, không bỏ qua im lặng.
3. Tránh: ảnh Leslie Jones (BPL, CC BY-NC-ND), ảnh mug shot Bettmann chưa có nguồn PD rõ, scan Boston Post từ kho trả phí. Mỗi tệp ghi giấy phép/nguồn trong `sources.md`.
4. `notes.md`: trích dẫn **có trang/ngày báo**, mục **"Chi tiết đắt"** 5–10 chi tiết lạ, cụ thể, có nguồn (làm móc giữ chân). Đặc biệt gom: bài ngày 24/7 là bài khen hay phanh phui; tổng tiền thu/số người góp; ngày Post đăng tiền án Montreal; chủ nợ lấy lại bao nhiêu xu/USD; án 5 hay 2 năm; số tội danh.
5. `refs.md`: 5–8 video/bài/sách tham khảo để **hiểu** vụ này (góc kể, câu hỏi người xem hay thắc mắc). Ghi link, không dùng hình hay lời của họ.
6. `public/en-ep03/contact-sheet-raw.jpg`: contact sheet thu nhỏ toàn bộ ảnh (mở xem để loại ảnh hiện đại/ảnh sai sự kiện **trước khi** báo xong).
7. Ảnh Ponzi chất lượng cao nhất (Bain 1915 và ảnh 1920 trên báo) cho T-EN35 nếu đã làm xong.

## Đầu ra (bắt buộc đủ)

- `public/en-ep03/raw/`, `public/en-ep03/film/`, `public/en-ep03/contact-sheet-raw.jpg`
- `research/en-01/ep01-ponzi/sources.md`, `notes.md`, `refs.md`
- Báo cáo `docs/reports/T-EN36-antigravity-report.md`: đếm hình/phim/nguồn so với mức tối thiểu, danh sách tư liệu còn thiếu, việc cần anh Tuấn tải tay.

## Tự soát trước khi báo xong

- [ ] ≥ 30 hình, ≥ 3 phim, ≥ 3 loại nguồn; mỗi tệp có dòng trong `sources.md` (URL, giấy phép).
- [ ] Đã mở contact sheet, đã loại ảnh hiện đại/sai sự kiện.
- [ ] Mỗi trích dẫn trong `notes.md` có nguồn và trang/ngày; không bịa số, chỗ lệch nguồn ghi rõ cả hai.

## Không làm

- Không viết kịch bản, không chạy `fact-checker`, không tạo ảnh AI. Chỗ không làm được ghi vào "Cần Claude quyết".

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN36, chờ Claude", commit + push (không media).
