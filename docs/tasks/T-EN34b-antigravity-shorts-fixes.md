# T-EN34b: sửa 2 Shorts tập 1 theo cut-review

- **Chủ:** Antigravity · **Giao:** 07/12/2026 bởi Claude Code
- **Trần chi phí:** 0đ. Không TTS/ảnh/video AI mới. Không đọc/sửa `.env`.

## Đầu vào

- `docs/reviews/T-EN34-shorts-review.md` (giá trị sửa cụ thể, ảnh ở `docs/reviews/img/T-EN34-v1/`)
- Mã nguồn `src/shorts/`, task gốc `docs/tasks/T-EN34-antigravity-shorts-ep01.md`

## Việc

1. Sửa **đủ 8 P1**. Sửa luôn các P2 không cần tư liệu/lời mới; P2 bỏ qua thì ghi lý do.
2. Chữ trên màn hình không được thêm ý ngoài lời và nguồn.
3. Không đổi lời, không đổi composition tập 1 và 2.

## Đầu ra

- `out/shorts/ep01-s1-v2.mp4`, `out/shorts/ep01-s2-v2.mp4`, `out/shorts/ep01-publish.md` (đã sửa)
- Báo cáo `docs/reports/T-EN34b-antigravity-report.md`: bảng từng lỗi → đã sửa thế nào, mốc để xem

## Tự soát

- [ ] `npx tsc --noEmit -p .` sạch
- [ ] Xem khung đơn tại **mọi** mốc P1, xác nhận hết lỗi
- [ ] -14 LUFS, không khung đen, không hình đứng quá 3 s

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong, chờ Claude", commit + push (không media).
