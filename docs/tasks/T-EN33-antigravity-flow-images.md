# T-EN33: ảnh Flow đợt 1 cùng anh Tuấn (minh họa AI)

- **Chủ:** Antigravity + anh Tuấn · **Giao:** 07/12/2026 bởi Claude Code · **Bước:** chuẩn bị hình, chưa phải B1 tập 3
- **Trần chi phí:** 0đ. Anh Tuấn tự tạo ảnh trên Flow (gói của anh). Anti **không** gọi Dreamina, không tự tạo ảnh/video. Không đọc/sửa `.env`.

## Đầu vào

- Prompt: `research/en-01/ep01-ponzi/flow-prompts-dot1.md` (9 ảnh: C01, C02, C04, C05, C06, B01, B02, B03, B04)
- Ảnh tham chiếu phong cách: `public/en-ep03/ai-clips/A12-first.png`
- Danh sách và bài học: `research/en-01/ep01-ponzi/ai-shots.md`

## Việc (làm từng ảnh, trong hội thoại với anh Tuấn)

1. Đưa prompt (khối copy được), tỉ lệ, đường dẫn ảnh tham chiếu. Có thể đưa 2–3 ảnh một lượt.
2. Anh Tuấn tạo trên Flow rồi gửi ảnh lên.
3. Soát, xem ảnh đủ lớn để thấy chi tiết:
   - không chữ, số, chữ rác;
   - tay/ngón (C01, B02), rắn, đồ vật không thừa hoặc dị dạng;
   - không mặt người thật nhận ra được, không giống ảnh chụp;
   - đúng kiểu khắc gỗ sepia như ảnh tham chiếu, đúng tỉ lệ, không viền;
   - đủ chỗ an toàn để cắt logo mà không mất chủ thể.
4. Không đạt: nói rõ lỗi, đưa prompt đã sửa để anh tạo lại.
5. Đạt: bỏ logo nhìn thấy ở góc bằng **cắt (crop)** rồi đưa về đúng tỉ lệ. Giữ nguyên bản gốc. Không can thiệp dấu ẩn/metadata nguồn gốc AI.

## Đầu ra (bắt buộc đủ)

- Bản gốc: `public/en-ep03/ai-clips/flow/raw/<mã>.png`
- Bản sạch: `public/en-ep03/ai-clips/flow/<mã>.png`, cạnh dài không dưới 1920 px, không phóng to giả
- Tờ xem nhanh `public/en-ep03/ai-clips/flow/contact-sheet.jpg`
- Báo cáo `docs/reports/T-EN33-antigravity-report.md` theo mẫu `docs/templates/report.md`: mỗi ảnh đạt/chưa, kích thước, prompt cuối đã dùng, lỗi còn lại.

## Không làm

- Không làm clip (Claude làm bằng Dreamina sau khi soát). Không đổi danh sách shot. Chỗ vướng ghi vào "Cần Claude quyết".

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong, chờ Claude", commit + push (không media, kể cả PNG/JPG trong `public/en-ep03/`).
