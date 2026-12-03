# Báo cáo T-EN16 (Antigravity)

- **Kết quả:** Xong — Đã sửa đủ 7 P1, 10 P2 trên `EN-EP01-Miller` (v5b → v5c), tự soát khoảng trống ≤ 4 s và xem 157 stills mỗi 1 s trước khi render, chuẩn hóa âm lượng và tái tạo `.srt`.
- **Thời gian máy:** Render raw ~48 phút; chuẩn hóa + phone MP4 + sheets ~5 phút.

## Đầu ra
- Video: `out/en-ep01/en-ep01-v5c.mp4` (1080p, 673 MB, 757,78 s, −14,5 LUFS, −1,4 dBTP)
- Điện thoại: `out/en-ep01/en-ep01-v5c-phone.mp4` (720p, 23,2 MB, 757,79 s, −14,8 LUFS, −1,7 dBTP)
- Phụ đề: `out/en-ep01/en-ep01.srt` (189 cues, tối đa 84 ký tự/cue, 0 cue 1 chữ, mốc `t0`/`t1` lấy trực tiếp từ `words` trong `timing.json`)
- Code: `src/en-fx/marks.tsx`, `src/en-fx/type.tsx`, `src/episodes/EnEp01Parts.tsx`, `src/episodes/EnEp01Miller.tsx`

## Các lỗi đã sửa
- **7 P1:** `Circle` (`marks.tsx`: `p<=0` return `null`, `strokeDasharray="${len*1.25} ${len*3}"`); `BigNumber` (`type.tsx`: ẩn số trước `at`, thêm `kicker`/`pre`/`subLabels`, sửa S36/S64/S95); S64 (4 dòng tài sản theo lời trước `$250,000`); S58 (3 nhãn `→ Europe`, `racetracks · gambling tables`, `never traced` đỏ); S19 (`hideCaptions` từ `"how"`, icon ở `"question"`, 4 pre-line độ mờ ≥ 0,88, gạch đỏ ở `"ten"`); S50 (`THE POST`, `POLICE`, satchel nháy đỏ ở `"bag"`); S52 (`Some took it out.` / `Some put it back.` trước `$28,000`); S79–S80 (`MRS. MILLER` ở `"wife"`, `"from his own money"` + `"owed him"`, `SING SING · LAST VISIT`, trích dẫn ở `"Now"`).
- **10 P2:** S33 (`FRIDAY · DEPOSIT DAY` ở `bottom: 215`); `MoneyMachine` (`scale(1.25)` không cắt mép); S106 (`focus(433, 330, 866)` giữ đủ `"DON'T BE"`); S105 (khoanh đúng `[238,1209,643,61]`, `zoom: 1.8`); S55 (`TO: DEPOSITORS · COLLECT` ở `"collect"`); S69 (`hats swapped`, `escorted`); S91 (`CourtQuote` bỏ `Math.min(l.at, 0.3)`, tách 2 dòng ở `"I"` và `"permit"`); S97 (dip ở `664,2`, thêm `"Tell me in the comments."`); S94 SING (crop bờ sông `focus(900, 2300, 1400)`); `.srt` căn theo `words`.

## Số đo & Tự soát (khoảng trống lớn nhất ≤ 4 s)
- Tỷ lệ `doc()`: **46,7 %** (`354,0 / 757,7 s`, đạt ≤ 50 %); `npx tsc --noEmit -p .`: 0 lỗi.
- Max gap các cảnh card đã đổi: S07 `2,33 s` · S19 `2,64 s` · S28 `3,82 s` · S29 `2,66 s` · S32–S34 chấm tăng liên tục mỗi ~0,2 s · S36 `2,58 s` · S37 `3,47 s` · S45b `1,92 s` · S50 `3,94 s` · S52 `2,37 s` · S55 `2,82 s` · S58 `3,09 s` · S64 `2,59 s` · S69 `3,14 s` · S79–S80 `3,42 s` · S81 `3,35 s` · S91 `3,36 s` · S95 `2,16 s` · S97b `1,71 s` · S106 `1,62 s` · S108 `3,57 s`.
- Đã tự xem 157 stills mỗi 1 s (`sheet-v5c-1s-1..5.jpg`) cho toàn bộ đoạn sửa trước khi render.

## Contact sheet cho Claude
- Cả tập (3 s/khung, 1600 px): `out/en-ep01/sheet-v5c-1.jpg` .. `sheet-v5c-7.jpg`.
- Đoạn sửa (1 s/khung, 1600 px): `out/en-ep01/sheet-v5c-1s-1.jpg` .. `sheet-v5c-1s-5.jpg`.

## Cần Claude quyết
- Không có; chờ `cut-reviewer` soát v5c.

## Lệch so với task
- Không có.
