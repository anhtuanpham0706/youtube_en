# T-EN16: Sửa tập 1 v5b → v5c (vòng cuối)

- **Chủ:** Antigravity · **Giao:** 03/12/2026 bởi Claude Code · **Bước:** B6 sau B7 vòng 2
- **Trần chi phí:** 0đ. Không đọc lại giọng, không đổi lời, không đổi `timing.json`. Không ảnh/video AI. Không đọc/sửa `.env`. Không commit media.

## Đầu vào

- Review vòng 2: `docs/reviews/T-EN15-ep01-v5b-cut-review.md` (0 P0, 7 P1, 10 P2). Bảng có **mốc giờ, chữ mốc và cách sửa cụ thể** cho từng lỗi; làm đúng theo bảng.
- Ảnh minh họa lỗi: `docs/reviews/img/T-EN15-v5b/`.
- Code: `src/en-fx/marks.tsx`, `src/episodes/EnEp01Parts.tsx`, `src/episodes/EnEp01Miller.tsx`.

## Việc

1. **7 P1 (bắt buộc):**
   - **`Circle`** (`marks.tsx`): sửa nét lạc. Dùng `strokeDasharray` dài hơn polyline (gợi ý `${len*1.2} ${len*3}`) và chỉnh offset theo. Kiểm lại ở S02, S48–S49, S105.
   - **`BigNumber`:** con số opacity 0 trước `at`. Sửa luôn chỗ hiện "$0" ở S36, S64, S95.
   - **S64:** hiện lần lượt 4 dòng "cash" · "bank certificates" · "government bonds" · "railroad bonds" theo lời, rồi mới tới $250,000.
   - **S58:** nhãn hiện làm 3 lần ("→ Europe", "racetracks · gambling tables", "never traced" màu đỏ).
   - **S19:** bỏ màn đen đầu thẻ. `hideCaptions` S19 bắt đầu từ cue "how". Thêm icon bong bóng và dòng "a friend" theo review. Ba dòng nhỏ phải đọc rõ (độ mờ ≥ 0,85).
   - **S50:** thêm nhãn "THE POST", "POLICE", và satchel nháy đỏ theo cue.
   - **S52:** "some took it out" / "some put it back" trước $28,000.
   - **S79–S80:** mũi tên "from his own money", nhãn "Sing Sing · last visit", câu trích hiện từ cue "Now".
2. **10 P2:** làm hết theo bảng. Gồm:
   - S33: chữ "FRIDAY" bị phụ đề che, đẩy chữ lên;
   - MoneyMachine: thu lại để không cắt mép;
   - S106: không cắt tít "DON'T BE";
   - S105: crop chặt (`zoom: 1.8`);
   - S55: điện tín hiện theo từng cụm;
   - S69: thêm sự kiện hình trong 4,9 s trống;
   - S91: câu trích hiện đúng cue;
   - S97: dip không rơi giữa "asking │ you";
   - SING S82/S94: crop khác hẳn nhau;
   - `.srt`: cue tách đôi lấy mốc theo `words` trong `timing.json` thay vì chia tỷ lệ, không để cue chỉ 1 chữ.
3. **Tự soát trước khi render (bắt buộc, để không phải sửa vòng 4):**
   - Với **mọi cảnh đã đổi ở v5b và v5c**, liệt kê mốc các sự kiện hình (chữ hiện, dấu vẽ, máy đổi đích, cắt cảnh).
   - Không được có khoảng > 4 s không có sự kiện. Ghi bảng ngắn vào báo cáo.
   - Xuất still mỗi 1 s cho các đoạn S02, S19, S33, S48–S52, S55, S58, S64, S69, S79–S80, S91, S97, S105–S106 và tự xem.
4. `npx tsc --noEmit -p .`. Render, chuẩn hóa như T-EN15:
   - `out/en-ep01/en-ep01-v5c.mp4`
   - `en-ep01-v5c-phone.mp4`
   - `en-ep01.srt`
   - `sheet-v5c-*.jpg`

## Đầu ra

- Code sửa, render v5c (không commit media).
- Báo cáo `docs/reports/T-EN16-antigravity-report.md` (≤ 40 dòng): từng P1/P2 đã sửa, bảng khoảng trống lớn nhất của các cảnh đã đổi, tỷ lệ trang chữ (phải vẫn ≤ 50 %).

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN16, chờ Claude (cut-reviewer v5c)", commit + push.
