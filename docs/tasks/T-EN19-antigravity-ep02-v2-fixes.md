# T-EN19: sửa tập 2 theo cut-review v1, dựng v2 (tập 02)

- **Chủ:** Antigravity · **Giao:** 03/12/2026 bởi Claude Code · **Bước:** B8 trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. Không đọc lại giọng (không gọi nov.ai.vn/ElevenLabs), không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- Danh sách lỗi: `docs/reviews/T-EN18-ep02-v1-cut-review.md` (bảng "Lỗi", 1 P0 + 4 P1 + 11 P2) và ảnh `docs/reviews/img/T-EN18-ep02-v1/`.
- Code: `src/episodes/EnEp02SnakeOil.tsx`, `src/episodes/EnEp02Parts.tsx`, `src/en-fx/`.
- Mốc chữ: `public/en-ep02/vo/timing.json` (giữ nguyên, không đọc lại).

## Việc

Sửa **mọi dòng** trong bảng "Lỗi" của T-EN18 theo cột "Đề xuất sửa", trong một lượt. Ưu tiên:

1. **P0 S24 + S81 (watermark FRAMEPOOL):** bỏ hẳn file Coney Island từ archive.org (xóa khỏi `public/`, không che/crop). Thay bằng phim Edison Coney Island sạch từ loc.gov (public domain, ghi rõ URL item LoC) hoặc đoạn có đám đông trong `pan-american-expo-1901.mp4`. Mở xem thu nhỏ cả đoạn trước khi dùng: không watermark, không logo. Sửa dòng nguồn trong `research/en-01/ep02-snake-oil/sources.md`.
2. **P1 S45:** crop lại mẩu báo theo khối ALTO chứa "Snake Oil Liniment". Không tìm được thì dùng phương án dự phòng (leaf 75 trên `Desk`). Mở xem ảnh crop trước khi dùng.
3. **P1 S43, S15, S39, S28:** không để đầu cảnh trống > 2 s (mốc cụ thể ở bảng).
4. **P1 S83 + P2 S75:** `PullQuote`/`QuestionCard` đẩy chậm (scale 1,00 → 1,04), sửa chung trong `src/en-fx` (kiểm lại tập 1 không vỡ: `EN-EP01-Miller` vẫn có trong `remotion compositions`).
5. Các P2 còn lại, kể cả bản phone `-ar 48000`.

Rồi render v2 (1080p + phone + `.srt` bằng `scripts/make_srt.py`) và contact sheet.

## Đầu ra (bắt buộc đủ)

- `out/en-ep02/en-ep02-v2.mp4`, `out/en-ep02/en-ep02-v2-phone.mp4`, `out/en-ep02/en-ep02.srt` (sinh lại).
- Contact sheet 1 s/khung **chỉ cho 14 cảnh đã sửa**: `out/en-ep02/sheet-v2-fix-*.jpg` (ghi mã cảnh + mốc trên mỗi khung). Cộng sheet cả tập 3 s/khung `sheet-v2-1..6.jpg`.
- Báo cáo `docs/reports/T-EN19-antigravity-report.md` theo mẫu `docs/templates/report.md`: từng dòng lỗi T-EN18 → đã sửa thế nào / không sửa được vì sao.

## Tự soát trước khi báo xong

- [ ] Xem thu nhỏ mọi khung phim/ảnh mới: không watermark, không logo, không ảnh hiện đại.
- [ ] Không còn khoảng trống hình > 4 s trong cả tập; không đầu thẻ nào trống > 2 s.
- [ ] Số/chữ trên màn hình không hiện trước lời.
- [ ] Đo lại: LUFS bản chính −14 ± 1, đỉnh ≤ −1 dBTP; bản phone 48 kHz.
- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` có cả `EN-EP01-Miller` và `EN-EP02-SnakeOil`.

## Không làm

- Không đổi kịch bản, không đọc lại giọng. Chỗ không làm được ghi vào "Cần Claude quyết".

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN19, chờ Claude (cut-reviewer tập 2 v2)", commit + push (không media).
