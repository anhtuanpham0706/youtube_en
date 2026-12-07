# T-EN34: dựng 2 Shorts tập 1

- **Chủ:** Antigravity · **Giao:** 07/12/2026 bởi Claude Code (anh Tuấn đã duyệt kịch bản)
- **Trần chi phí:** 0đ. Không TTS mới, không tạo ảnh/video AI mới, không Dreamina. Không đọc/sửa `.env`.

## Đầu vào

- Kịch bản: `research/en-01/ep01-miller/shorts.md`
- Giọng: cắt từ `out/en-ep01/en-ep01-v5c.mp4` hoặc `public/en-ep01/vo/` (nếu bản v5c có nhạc/SFX làm chỗ cắt lộ thì dùng vo); mốc từng chữ theo timing của tập
- Hình tư liệu: của tập 1 (`src/episodes/EnEp01*.tsx`, `public/en-ep01/`)
- Clip AI: `public/en-ep03/ai-clips/{C01,C02,C05,B04}.mp4` (tắt tiếng của clip)

## Việc

1. Composition dọc 1080×1920, 30 fps, 2 Short đúng bảng trong kịch bản. Không đổi lời.
2. Cắt giọng đúng ranh giới từ, không cụt đầu/đuôi; nối đoạn không bị bụp.
3. Phụ đề to, trong vùng an toàn (tránh 15% đáy, mép phải); chữ/số không hiện trước lời.
4. Tư liệu ngang: cắt khung dọc theo chủ thể, không cắt mất đầu người hay chữ đang nhắc. C02 chỉ dùng 0–2,5 s. Clip AI có chữ nhỏ "AI illustration".
5. Âm lượng khoảng -14 LUFS.

## Đầu ra

- `out/shorts/ep01-s1.mp4`, `out/shorts/ep01-s2.mp4` (mỗi cái dưới 60 s)
- `out/shorts/ep01-publish.md`: tiêu đề, mô tả (có câu "Some illustrations are AI-generated.")
- Báo cáo `docs/reports/T-EN34-antigravity-report.md` theo mẫu `docs/templates/report.md`

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` sạch
- [ ] Xem tờ khung mỗi Short: không khung đen, không hình đứng quá 3 s, chữ đọc được cỡ điện thoại
- [ ] Nghe/đo chỗ nối giọng
- [ ] Không đổi composition của tập 1 và 2

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong, chờ Claude", commit + push (không media).
