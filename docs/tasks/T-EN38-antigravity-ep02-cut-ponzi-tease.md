# T-EN38: tập 2 bỏ câu hứa "Next time… Ponzi" (v6), **làm trước T-EN37**

- **Chủ:** Antigravity · **Giao:** 09/12/2026 bởi Claude Code · **Bước:** B8 sửa nhỏ
- **Trần chi phí:** 0đ. **Không đọc lại giọng** (không gọi nov.ai/ElevenLabs), chỉ cắt. Không đọc/sửa `.env`.

## Vì sao

Tập 3 đổi từ Ponzi sang Brinkley (anh Tuấn chốt 09/12). Tập 2 v5 (đăng 12–13/12) kết bằng S84: *"Next time, we go to Boston, nineteen twenty, and meet the man the world named Miller's trick after. Charles Ponzi."* Câu này sẽ thành lời hứa sai.

## Việc

1. Cắt trọn S84 khỏi hình và tiếng của v5 (mốc theo `timing.json` từng chữ). Câu trước ("It's the oldest formula in the business.") nối thẳng sang S85 ("Every era has its snake oil…"); giữ khoảng nghỉ tự nhiên ~0,4–0,6 s, không vấp tiếng/nhạc.
2. Bỏ mọi đồ họa/chữ trên màn hình nhắc Ponzi/Boston 1920 ở đoạn kết (nếu có), kể cả màn hình kết.
3. Cập nhật phụ đề `.srt` (`scripts/make_srt.py`), `script-en.md` (ghi "S84 bỏ, v6, 09/12"), `publish.md` trỏ v6 (mô tả không hứa tập sau là Ponzi).
4. Render `out/en-ep02/en-ep02-v6.mp4` + bản điện thoại như v5. Chạy `soat.mjs` cho v6 (`--ra out/en-ep02/soat-v6 --loai dai`).

## Đầu ra

- `out/en-ep02/en-ep02-v6.mp4`, bản phone, `.srt`, `soat-v6/soat.md`.
- Báo cáo `docs/reports/T-EN38-antigravity-report.md`: mốc cắt, độ dài mới, số chính của `soat.md`, đường dẫn 1 khung trước/sau chỗ nối.

## Tự soát

- [ ] Nghe lại 20 s quanh chỗ nối: không cụt chữ, không nhảy nhạc.
- [ ] Không còn chữ "Ponzi"/"Boston" ở 60 s cuối (lời, phụ đề, đồ họa).
- [ ] `npx tsc --noEmit -p .` 0 lỗi.

## Không làm

Không sửa đoạn khác, không đổi thumbnail. Chỗ không làm được ghi "Cần Claude quyết".

## Xong thì

Ghi "Xong T-EN38" vào dòng Antigravity trong `docs/STATE.md`, commit + push (không media), **rồi làm tiếp T-EN37**.
