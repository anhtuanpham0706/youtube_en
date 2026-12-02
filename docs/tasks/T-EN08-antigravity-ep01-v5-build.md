# T-EN08: Đọc giọng George và dựng tập 1 bản v5

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code · **Bước:** B4 (đọc giọng) + B6 (dựng) trong `docs/WORKFLOW.md`
- **Nhánh:** `task/T-EN08-ep01-v5`. Không commit media.
- **Trần chi phí:**
  - ElevenLabs tối đa **14.000 credit**. Anh Tuấn đã duyệt đọc tập 1 bằng George (02/12/2026).
  - Không ảnh/video AI.
  - Không đọc/sửa `.env`.

## Đầu vào

- Lời: `research/en-01/ep01-miller/script-en.md` v3 (109 câu, đã duyệt), `gaps.json` (đã theo số câu mới).
- Bảng số câu cũ → mới: `research/en-01/ep01-miller/id-map-v3.json`.
- Shotlist: `research/en-01/ep01-miller/shotlist-v5.md` (chỉ ghi cảnh mới/đổi; còn lại giữ như code v4).
- Code v4: `src/episodes/EnEp01Miller.tsx`, `src/episodes/EnEp01Parts.tsx`, `src/en-fx/`.
- Tư liệu: `public/en-ep01/raw/`, `public/en-ep01/film/1901-what-happened-1901.mp4`.

## Việc

1. **Đọc giọng George:**
   - Chuyển `public/en-ep01/vo/` hiện tại (Kokoro v4) sang `public/en-ep01/vo-kokoro-v4/`.
   - Chạy thử (không `--go`): `python3 -I scripts/elevenlabs_narrate.py research/en-01/ep01-miller/script-en.md public/en-ep01/vo --voice JBFqnCBsd6RMkjVDRZzb`. Ghi số ký tự sẽ tính tiền. Nếu > 14.000 thì dừng, ghi vào "Cần Claude quyết".
   - Chạy `--check` để ghi credit trước.
   - Đọc thật: chạy lại đúng lệnh trên, thêm `--go`. Model mặc định `eleven_multilingual_v2`, speed 1.0.
   - Chạy `--check` để ghi credit sau.
2. **Nghe soát giọng** (bằng tai, cả 109 câu, có thể tua nhanh):
   - Phát âm đúng: Ammon (AM-un), Schlessinger (SHLESS-in-jer), Ponzi (PON-zee), Manitoba.
   - Số và năm đọc đúng.
   - Câu trích không giả giọng nhân vật.
   - Câu nào lỗi (vấp, lặp, đọc sai) thì đọc lại riêng câu đó. Cache chỉ tính tiền câu đổi; nếu cần đọc lại cùng chữ, dùng `--force` có cân nhắc. Ghi lại câu nào đã đọc lại.
3. **Sửa code theo số câu mới:**
   - Đổi mọi `t("Sxx")`, `cue("Sxx", …)` theo `id-map-v3.json`.
   - Câu đã bỏ (S01, S03, S05, S07, S08, S11, S23, S110, S111 cũ) thì bỏ hoặc chuyển mốc như shotlist.
   - Kiểm mọi chữ mốc có trong `timing.json` mới: `makeWordClock` báo lỗi nếu không có.
4. **Dựng theo `shotlist-v5.md`:**
   - Thêm `FilmClip`, `QuestionCard`, `MoneyFlow` vào `src/en-fx/` (hoặc `EnEp01Parts.tsx`).
   - Sửa `ThesisCard`, `EpEndCard`.
   - Dùng `Pin`, `PullQuote`, `Stamp`, `SplitCompare`, `KeywordStack` có sẵn.
   - Phim 1901 chép sang `public/en-ep01/film/`, đã có. Chỉ dùng đoạn phố đông người, tắt tiếng.
   - Sửa dòng `p6-racetrack-thoroughbred-1905.jpg` trong `sources.md` (đó là ảnh chân dung, không phải trường đua). Thêm nguồn ảnh mới dùng vào mục 1 "Sổ nguồn".
5. **Kiểm code:** `npx tsc --noEmit -p .` và `npx remotion compositions src/index.ts` (tổng số khung mới).
6. **Soát trước khi render cả tập:**
   - Xuất still mỗi 3 s.
   - Chạy `python3 scripts/en_sheet.py out/en-ep01/stills-v5 out/en-ep01/sheet-v5`.
   - Xem kỹ 0:00–1:30, 3 thẻ câu hỏi và màn kết.
7. **Render** và chuẩn hóa âm lượng như T-EN05 (lệnh trong `README.md`):
   - `out/en-ep01/en-ep01-v5.mp4`
   - `out/en-ep01/en-ep01-v5-phone.mp4` (< 30 MB)
   - `out/en-ep01/en-ep01.srt` (sinh lại theo lời v3)
8. **Đo tỷ lệ trang chữ:** tổng thời lượng cảnh `doc()` chia tổng thời lượng tập. Mục tiêu ≤ 50 %. Nếu vượt, ghi những cảnh trang chữ dài nhất vào báo cáo; không tự thêm ảnh ngoài danh sách.

## Đầu ra (bắt buộc đủ)

- `public/en-ep01/vo/` mới (`timing.json`, `narration.wav`; không commit).
- Code đã sửa, `npx tsc` sạch.
- `out/en-ep01/en-ep01-v5.mp4`, `en-ep01-v5-phone.mp4`, `en-ep01.srt`, `sheet-v5-*.jpg` (không commit).
- Báo cáo `docs/reports/T-EN08-antigravity-report.md` theo `docs/templates/report.md` (≤ 40 dòng), gồm:
  - credit trước/sau;
  - câu đã đọc lại;
  - tổng thời lượng;
  - tỷ lệ trang chữ;
  - tọa độ Floyd Street trên bản đồ;
  - đường dẫn contact sheet.

## Tự soát trước khi báo xong

- [ ] Credit ElevenLabs dùng ≤ 14.000
- [ ] Không còn tên kênh, không còn "Next week", không còn câu S110/S111 cũ trên hình hoặc tiếng
- [ ] 3 thẻ câu hỏi hiện đúng lúc đọc (S19, S97, S108)
- [ ] Mỗi phần có ≥ 2 hình không phải trang chữ
- [ ] Không màn đứng yên > 5 s (đặc biệt màn kết)
- [ ] `npx tsc --noEmit -p .` sạch

## Không làm

- Không đổi lời. Câu đọc lỗi thì đọc lại, không sửa chữ. Chỗ cần đổi chữ ghi vào "Cần Claude quyết".
- Không đọc tập 2, không đổi `.env`.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN08, chờ Claude (cut-reviewer)", commit + push nhánh (không media).
