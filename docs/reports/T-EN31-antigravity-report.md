# Báo cáo T-EN31 (Antigravity)

- **Kết quả:** Xong (chỉ rà soát & đề xuất; chưa sửa bản dựng, chưa gọi TTS, chi phí 0đ) · **Thời gian máy:** ~12 phút
- **Đầu ra:** `research/en-01/ep02-snake-oil/voice.txt` (6 đoạn, 1.700 từ); `out/en-ep02/soat-v3/soat.md`; `out/brand/Thumb-EP02-V1.png` (1280×720, 1,4 MB), `V2.png` (1280×720, 1,2 MB), `Thumb-EP02-V-compare.jpg` (1020×428, 146 KB); code `src/brand/Brand.tsx` (`ThumbEp02V1`, `ThumbEp02V2`), `src/Root.tsx` (không sửa N1–N3).

## Số đo bản v3 (`out/en-ep02/en-ep02-v3.mp4`)
- **`voice_lint --chi-30s`:** `30 giây đầu (75 từ, 9 câu): câu ≥15 từ: 2 | chào hỏi: 0 | câu hỏi: chưa` → **2 LỖI** (S02 câu 23 từ `"In front of a World's Fair crowd…"`; S06 câu 17 từ `"More than twenty years later…"`) + **1 NÊN XEM** (chưa có `?` trong 75 từ đầu; câu hỏi ở S08 lúc `0:35.56`).
- **`soat.mjs` (`out/en-ep02/soat-v3/soat.md`):** 10:39 (639,57 s), 1920×1080 30 fps, -14,5 LUFS, -1,4 dBFS, 965 MB · đứng yên ≥6 s: **0** · tiếng tắt ≥4 s: **0** · **khung đen: 4 (Đỏ)** tại `3:15–3:17` (S28), `9:18–9:20` (S75), `10:23–10:27` (S84), `10:31–10:33` (S85).
- **Nhịp cảnh thật (`ffmpeg` scene detect + `EnEp02SnakeOil.tsx`/`timing.json`):** 30 s đầu có **7 lần đổi cảnh** (`5.75, 11.28, 16.32, 18.86, 20.96, 22.87, 24.61 s`; `ffmpeg` 0,3 bắt 4; 0,18 bắt 6 — đạt ≥6 nhưng 16 s đầu chỉ đổi 2 lần); **1 cảnh > 20 s** (`7:45.14–8:13.78`, **28,63 s**, S61–S63 `LawTimeline`); **43/94 ảnh/trang tĩnh > 3,5 s** (19 ảnh, 24 `doc()`, chưa đánh `GIỮ`).
- **Đoạn kịch bản > 45 s ít lật/câu hỏi/tin mới:** `3:26–4:14` (48 s, S29–S36 đọc 7 câu quảng cáo nối tiếp); `6:58–8:14` (76 s, S56–S63 bối cảnh + 42 s luật 1906–1912 không câu hỏi, rời Stanley 2:37 từ `5:37`); `9:25–10:23` (58 s, S76–S83 đúc kết lặp ý Phần 2 sau cú phạt $20).

## Nhóm 1 — Sửa miễn phí (0đ, dựng lại không đọc lại lời)
| Mức | Mốc (v3) | Lỗi | Cách sửa bằng `src/en-fx/` (không đổi lời) |
|---|---|---|---|
| **P1** | `3:15`, `9:18`, `10:23`, `10:31` | 4 khung đen Đỏ trong `soat.mjs` (S28, S75, S84, S85 nền đen trơn) | Thêm `bgSrc` + `bgTag` cho `QuestionCard` & `EpEndCard` (+4 `ChapterCard`); tăng đẩy S84 `1.05` + sửa chú thích `"Miller's 520%, 1899"` (đóng luôn 2 P2 T-EN23) |
| **P1** | `7:45–8:14` (28,6 s) | Cảnh 58 (`LawTimeline` S61–S63) vượt trần 20 s; nối `PureFoodActCard` thành 41,1 s nền kem | Tách 3 cảnh ≤11 s: `7:45–7:54` `DualQuote` (contents vs cures); `7:54–8:02` cận mốc 1912; `8:02–8:14` `ExcerptPopout` trên `nj` nhá `"falsely and fraudulently"` |
| **P1** | `0:00–0:16`, `0:24–0:33` | 3 cảnh đầu dài 5,0–5,8 s; S06 `nj` 8,3 s (16 s đầu chỉ 2 lần cắt) | Tách S01 ở `0:02.6` (nhãn chai → cận mặt Stanley/phim đám đông 1,5 s); S06 thêm `ExcerptPopout` `nj_title` lúc `0:28` |
| **P1** | `4:20–5:11` (51 s) | 3 trang phẳng `gaf4/5/6` liên tiếp (S38 11,1 s; S41 14,3 s & S42 11,2 s chỉ 1 highlight) | S38–S42 dùng `ExcerptPopout` nhấc dòng đọc + `Clipping` trên `Desk` ở S41–S42 |
| **P2** | `5:55` (16,7 s), `8:49` (18,4 s) | Trang `doc()` sát trần 20 s (S48–S49 `gaf6`; S71–S72 `nj`) | S49 (`6:03`) chuyển `ExcerptPopout` hợp đồng chữ đỏ; S71b–S72 (`8:56`) dùng `DualQuote` (lời hứa nhãn vs `"in truth and in fact, it was not"` đỏ) |
| **P2** | `0:47` (7,1 s), `1:42` (9,5 s), `2:01` (8,2 s), `5:40` (7,5 s), `7:09` (12,1 s), `7:21` (10,2 s) | Ảnh tĩnh đơn > 7 s ít sự kiện (+30 cảnh > 3,5 s chưa gắn `GIỮ`) | `0:47` đổi sang `DossierCard` (Stanley); `7:09` (Skull) & `7:21` (Poison Squad) tách 2 góc cắt; `2:01` chèn `FramedFilm`; chỉ giữ ≤6 cảnh `GIỮ` có lý do |

## Nhóm 2 — Cần đọc lại lời (P1: trượt luật 30 s đầu, chờ anh Tuấn duyệt tiền)
- **Phương án 1 (thay `S02` + `S06`, giữ `S01, S03–S05, S07–S08`) — 260 ký tự (~650đ nov.ai) · `voice_lint --chi-30s`: 0 LỖI, 0 NÊN XEM:**
  - `S02`: *Chicago, eighteen ninety-three. A self-proclaimed Texas cowboy faced a World's Fair crowd. By his own account, he killed rattlesnakes and made medicine.*
  - `S06`: *Over twenty years later, federal chemists tested one bottle. What did they find inside? All sorts of things.*
  - Dời mốc: chỉ dịch ±1–2 s sau S06 (`t()`/`cue()` tự bám `timing.json`; chỉ sửa 2 từ khóa `cue()` trong S02/S06).
- **Phương án 2 (thay `S01–S06` + `S08`, giữ `S07`) — 524 ký tự (~1.310đ nov.ai) · `voice_lint --chi-30s`: 0 LỖI, 0 NÊN XEM:**
  - `S01`: *What was inside a bottle of real snake oil? One day, federal chemists finally looked.* · `S02`: *Clark Stanley called himself the Rattlesnake King. Fifty cents a bottle.* · `S03`: *Chicago, eighteen ninety-three. He claimed he killed hundreds of rattlesnakes before a World's Fair crowd.* · `S04`: *By his own account, he turned them into medicine right there.* · `S05–S06`: *Over twenty years later, the government ran a lab test. They found all sorts of things inside.* · `S08`: *How did he sell it to crowds who watched him cut the snake open? And what happened when the law caught up?*
  - Dời mốc: xếp lại cảnh 1–8; từ S09 tự dịch theo `timing.json` (ngắn hơn ~5–7 s). Khớp `fact-check.md`, không gán Stanley tạo cụm từ.

## Thumbnail (`out/brand/Thumb-EP02-V-compare.jpg`)
- **Đánh giá N2:** `NO SNAKE` to, tương phản tốt, nối được với tựa, nhưng (1) dấu X đỏ gạch lệch xuống `LINIMENT` thay vì `SNAKE OIL`; (2) mặt Stanley quá nhỏ, 2 cột chữ đỏ nhòe ở 320×180; (3) đáy nhãn sáng đè vùng mốc thời lượng góc phải dưới.
- **V1 (`0 SNAKES INSIDE!`):** Mặt Stanley cận cảnh đen trắng tương phản cao bên phải + mẩu nhãn cắt sạch `"SNAKE OIL"` góc dưới trái + 3 chữ lớn `0 SNAKES INSIDE!`. Góc phải dưới tối, trống.
- **V2 (`1916 / $20 FINE` + `FAKE`):** Nhãn cắt gọn `"CLARK STANLEY'S"` đóng dấu đỏ `FAKE` bên trái + badge đỏ `1916` (ngày tòa phạt 15/06/1916 theo `fact-check.md`, thay cho 1917 năm in NJ 4944) và `$20 FINE` cực lớn bên phải trên nền mờ NJ 4944. Góc phải dưới trống.

## Tự soát & Cần Claude quyết
- **Tự soát:** `npx tsc --noEmit -p .` 0 lỗi · `npx remotion compositions src/index.ts` có đủ `Thumb-EP02-V1`, `V2` · mọi mốc đo từ `en-ep02-v3.mp4` thật · cả 2 phương án mở đầu `voice_lint --chi-30s` **0 LỖI, 0 NÊN XEM**.
- **Cần Claude quyết:** (1) Chốt phạm vi sửa miễn phí nhóm 1 + chọn P1 (~650đ) hay P2 (~1.310đ) để xin anh Tuấn duyệt đọc lại; (2) Có cắt gọn đoạn kết `9:25–10:23` không; (3) Chọn thumbnail **N2 / V1 / V2** (`Thumb-EP02-V-compare.jpg`). **Lệch task:** Không (V2 dùng `1916` đúng ngày phạt trong `fact-check.md`).
