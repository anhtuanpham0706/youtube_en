# T-EN17: Tập 2: đọc giọng George qua nov.ai.vn và dựng bản v1

- **Chủ:** Antigravity · **Giao:** 03/12/2026 bởi Claude Code · **Bước:** B4 + B6 trong `docs/WORKFLOW.md`
- **Trần chi phí:** nov.ai.vn tối đa **28.000đ**. Ước tính khoảng 9.500 ký tự × 2,5đ ≈ 24.000đ; số dư 33.267đ. Anh Tuấn đã chọn đọc từ tập 2 qua nov.ai.vn.
  - Không gọi ElevenLabs trực tiếp.
  - Không ảnh/video AI.
  - Không đọc/sửa `.env`.
  - Không commit media, nhưng **phải commit** `public/en-ep02/vo/timing.json`.

## Đầu vào

- Lời: `research/en-01/ep02-snake-oil/script-en.md` v3 (85 câu, đã duyệt) và `gaps.json` (Claude đã viết).
- Shotlist: `research/en-01/ep02-snake-oil/shotlist.md` (76 cảnh, kèm bảng tư liệu dùng/không dùng/cần tải).
- Tư liệu: `public/en-ep02/raw/`, `public/en-ep02/film/`. Hai callback lấy từ `public/en-ep01/raw/`.
- Mẫu code: `src/episodes/EnEp01Miller.tsx`, `EnEp01Parts.tsx`, `src/en-fx/`.
- Bài học tập 1: `docs/reviews/T-EN15-ep01-v5b-cut-review.md` và `T-EN16-ep01-v5c-cut-review.md`.

## Việc

1. **Đọc giọng:**
   - Thêm `--workers N` vào `scripts/novai_narrate.py` (gửi song song, mặc định 6; API cho phép 100). Vẫn giữ cache từng câu.
   - Chạy thử để biết số ký tự và giá. Nếu giá vượt 28.000đ thì dừng, ghi vào "Cần Claude quyết".
   - Chạy thật: `~/.kokoro-venv/bin/python -I scripts/novai_narrate.py research/en-01/ep02-snake-oil/script-en.md public/en-ep02/vo --go --workers 6`. Giọng George, `eleven_multilingual_v2`, tốc độ 1.0.
   - Nghe soát cả 85 câu. Kiểm cách đọc Hopi, Moki, Abilene, Peruna, Oshkosh, nolo contendere, Sherley và các năm. Câu lỗi thì đọc lại riêng câu đó.
2. **Tải tư liệu còn thiếu** (archive.org, ghi vào `sources.md`):
   - Sách Stanley `F596S822CowboyImages`: leaf 66, 67, 71.
   - Sách Adams `greatamericanfra00adam`: trang in 3, 4, 5–6, 12.
   - Sửa trong `sources.md` mô tả `gaf-1906-p3-75m.jpg`: đó là trang có hợp đồng "Red Clause", không phải trang 3.
3. **Chuyển thẻ dùng chung** `ThesisCard`, `QuestionCard`, `PullQuote`, `EpEndCard`, `TextCard` sang `src/en-fx/` (tập 1 vẫn build được). Sửa 2 lỗi còn lại của tập 1:
   - `Circle`: `padX = w*0.06+12`, `padY = h*0.35`;
   - thẻ trích dẫn: dòng đầu hiện ở chữ mốc, đầu thẻ không trống.
4. **Dựng** `src/episodes/EnEp02SnakeOil.tsx`, composition `EN-EP02-SnakeOil`, theo đủ 76 cảnh của shotlist. Dấu trên trang chữ đặt theo tọa độ OCR (`scripts/ocr_rects.py`) như tập 1.
5. **Tự soát trước khi render (bắt buộc):**
   - Bảng sự kiện hình của **mọi cảnh**: không khoảng nào > 4 s.
   - Số hoặc chữ trên thẻ không hiện trước chữ mốc.
   - Still mỗi 1 s cho 90 giây đầu, 3 thẻ câu hỏi và mọi đồ họa tự dựng; tự xem hết.
   - Tỷ lệ trang chữ ≤ 50 %, mỗi phần ≥ 2 hình không phải trang chữ.
6. `npx tsc --noEmit -p .` và `npx remotion compositions src/index.ts`. Render, chuẩn hóa như tập 1:
   - `out/en-ep02/en-ep02-v1.mp4` và `en-ep02-v1-phone.mp4` (< 30 MB);
   - phụ đề: `python3 -I scripts/make_srt.py public/en-ep02/vo/timing.json out/en-ep02/en-ep02.srt`;
   - contact sheet `sheet-v1-*.jpg`.

## Đầu ra

- `public/en-ep02/vo/timing.json` (commit), code, `sources.md` cập nhật.
- Video, `.srt`, contact sheet trong `out/en-ep02/` (không commit).
- Báo cáo `docs/reports/T-EN17-antigravity-report.md` (≤ 40 dòng), gồm:
  - số dư nov.ai.vn trước/sau;
  - câu đã đọc lại;
  - thời lượng;
  - tỷ lệ trang chữ;
  - khoảng trống lớn nhất mỗi phần;
  - chỗ lệch so với shotlist.

## Tự soát

- [ ] Tiền nov.ai.vn ≤ 28.000đ
- [ ] `timing.json` đã commit
- [ ] Không khoảng > 4 s không có sự kiện hình; không số nào hiện trước lời
- [ ] Không tên kênh, không "next week"; 3 thẻ câu hỏi S28, S75, S85
- [ ] Mọi đồ họa tự dựng có nhãn "Illustration"; ảnh minh họa có nhãn "(illustrative)"
- [ ] Tập 1 vẫn build (`EN-EP01-Miller` còn trong `remotion compositions`)

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN17, chờ Claude (cut-reviewer tập 2 v1)", commit + push.
