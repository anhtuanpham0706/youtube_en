# Kênh tiếng Anh "Sold to the Crowd": bàn giao (01/12/2026)

Project Remotion độc lập của kênh tiếng Anh, tách từ repo "Build Youtube Chanel".

- **Bản gốc vẫn nằm trong repo "Build Youtube Chanel".** Đây là bản sao, project cũ không bị ảnh hưởng.
- **Định dạng kênh:**
  - Tư liệu public domain thật (sách, báo, ảnh trước năm 1931).
  - Kịch bản tự viết, giọng AI Kokoro `af_heart`.
  - Không dùng ảnh hoặc video AI.
- **Từ nay:** việc render do Antigravity làm.

- **Mới chuyển project?** Làm theo `docs/MOVE-CHECKLIST.md`. Việc đang giao nằm trong `docs/STATE.md`.

## Trạng thái tập 1: "The Ponzi Scheme Before Ponzi" (520% Miller)

| Hạng mục | Trạng thái |
|---|---|
| Kịch bản VI và EN | Anh Tuấn đã duyệt |
| Fact-check | Xong (mục A–F) |
| Giọng | Kokoro, 111 câu, 14:20 |
| Bản dựng mới nhất đã render | `out/en-ep01/en-ep01-v3.mp4` (1080p, −14,2 LUFS, peak −1,4 dBTP). Bản điện thoại: `en-ep01-v3-phone.mp4` (27,9 MB) |
| Phụ đề | `out/en-ep01/en-ep01.srt` (235 dòng, tạo từ mốc thời gian từng chữ) |
| Cut-review v3 | **0 P0, 1 P1, 10 P2**: `docs/reviews/T-EN04-ep01-v3-cut-review.md` |
| P1 cuối | Màn kết có khoảng 5,84 s không sự kiện. **Đã sửa trong code** (gạch đỏ dưới "Snake Oil" ở chữ "snake"), nhưng **chưa render**: bản v4 bị dừng giữa chừng theo lệnh anh Tuấn |
| Cổng duyệt | Chưa tới. Cần render v4, cut-reviewer xác nhận 0 P1, rồi anh Tuấn xem |

### P2 còn lại (anh Tuấn quyết có sửa không)

1. Nhiều khoảng trống được lấp bằng cú đẩy khung tự động (push-in), không gắn với chữ đang đọc. Nếu thay bằng dấu thật thì cần thêm cụm từ vào `marks-spec.json` rồi chạy `ocr_rects.py`.
2. 67 % thời lượng là trang sách Train. Thiếu tranh khắc báo New York 1899 và chân dung Miller/Ammon: Chronicling America chặn bot, cần mở bằng trình duyệt.
3. Các lỗi nhỏ:
   - S57: chữ "mit" chưa được highlight.
   - S72: chữ được highlight không khớp lời đọc.
   - S28: chưa hiện "frugality and industry" (nằm ở p149).
   - Trang p131 và p134 được dùng lại với cùng cách xử lý.
   - Bản scan có sẵn nét bút đỏ.
   - Cold open chỉ có highlight vàng.

## Việc tiếp cho Antigravity: render v4

Chạy từ thư mục gốc project này. Lần đầu: `npm install`.

```bash
npx tsc --noEmit -p .
npx remotion render EN-EP01-Miller out/en-ep01/en-ep01-v4-raw.mp4 --concurrency=6
```

Chuẩn hóa âm lượng về −14 LUFS bằng ffmpeg đi kèm Remotion. Bản này không có bộ mã hóa aac, nên dùng `afconvert`:

```bash
FD=node_modules/@remotion/compositor-darwin-arm64; export DYLD_LIBRARY_PATH=$FD; O=out/en-ep01; V=en-ep01-v4
$FD/ffmpeg -y -i $O/$V-raw.mp4 -vn -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 $O/norm.wav
afconvert -f m4af -d aac -b 192000 $O/norm.wav $O/norm.m4a
afconvert -f m4af -d aac -b 64000 $O/norm.wav $O/norm64.m4a
$FD/ffmpeg -y -i $O/$V-raw.mp4 -i $O/norm.m4a -map 0:v -map 1:a -c copy $O/$V.mp4
$FD/ffmpeg -y -i $O/$V.mp4 -i $O/norm64.m4a -map 0:v -map 1:a -vf scale=1280:720 -c:v libx264 -preset slow -b:v 200k -maxrate 260k -bufsize 520k -pix_fmt yuv420p -c:a copy -movflags +faststart $O/$V-phone.mp4
```

- **Thời gian:** khoảng 25–30 phút trên máy anh Tuấn.
- **Soát trước khi render cả tập:**
  - `node scripts/en_stills.mjs EN-EP01-Miller out/en-ep01/stills 0.25 every:6`
  - `python3 scripts/en_sheet.py out/en-ep01/stills out/en-ep01/sheet`
- **Kiểm chữ mốc:** mọi `cue("Sxx", "word")` trong `EnEp01Miller.tsx` phải có trong `timing.json`. Nếu sai, Remotion báo lỗi `word ... not found`.

## Bản đồ thư mục

| Đường dẫn | Nội dung |
|---|---|
| `src/Root.tsx`, `src/index.ts` | Đăng ký composition: `EN-EP01-Miller`, `EN02-Pilot-Kokoro`, `EN02-Pilot-Kokoro-v3` |
| `.claude/agents/` | `cut-reviewer`, `fact-checker` (người làm không tự chấm bài) |
| `docs/STATE.md` | Việc đang giao cho từng agent, trạng thái các tập (đọc đầu tiên) |
| `docs/WORKFLOW.md` | Quy trình: vai trò, các bước B0–B10, luật tiết kiệm token |
| `docs/CHANNEL.md` | Bối cảnh kênh đã chốt: concept, định dạng, giọng, nguồn tư liệu |
| `docs/templates/` | Mẫu brief, shotlist, task, báo cáo |
| `docs/LOG.md` | Nhật ký quyết định |
| `docs/MOVE-CHECKLIST.md` | Việc còn lại để setup dự án mới, cách clone sang máy khác |
| `docs/tasks/`, `docs/reports/` | Task đang dùng (T-EN04, T-EN05) và báo cáo |
| `docs/archive/` | Tài liệu hết hiệu lực (khảo sát T-EN01, T-EN02, ngữ cảnh cũ) |
| `docs/reviews/` | Cut-review EN02 (v1–v5) và tập 1 (v1–v3), kèm ảnh soi lỗi |
| `research/background/` | Quyết định mở kênh EN, nghiên cứu nhân vật tiền bạc, gói Black Tuesday 1929 |
| `research/en-01/ep-lineup-4.md` | 4 tập đầu: 1 Miller, 2 Snake oil (Clark Stanley), 3 Ponzi, 4 "Send a Dime". Tập 5: Florida |
| `research/en-01/ep01-miller/` | Dàn ý, kịch bản VI và EN (`script-en.md`, nguồn từng câu), `fact-check.md`, `sources.md` (sổ nguồn để đưa vào mô tả YouTube), `gaps.json`, OCR sách Train |
| `research/en-01/ep01-ponzi/` | Hồ sơ Ponzi, dùng cho tập 3 |
| `research/en-01/edit-reference.md`, `kenh-can-theo-doi.md` | Tham khảo dựng, các kênh đối thủ |
| `.agents/skills/style-archival-crowd-doc/SKILL.md` | Luật dựng (nhịp hình, dấu theo chữ, nhãn nguồn…) |
| `src/en-fx/` | Thư viện hiệu ứng Remotion (ImageCamera, Highlight, ChapterCard…) |
| `src/episodes/EnEp01Miller.tsx`, `EnEp01Parts.tsx` | Tập 1: hàm `doc()` dựng cảnh trang sách theo tọa độ OCR, đồ họa tự dựng |
| `src/episodes/EN02Pilot*.tsx` | Bản pilot Florida (EN02) |
| `public/en-ep01/` | `raw/` (trang sách Train p125–154, báo PA, ảnh LoC/NYPL/Harper's), `vo/` (giọng và `timing.json`), `data/` (`marks-spec.json` → `marks.json`) |
| `public/en-fx/sfx/` | Hiệu ứng âm thanh tự tạo |
| `scripts/` | `kokoro_narrate.py`, `elevenlabs_narrate.py` (giọng; ElevenLabs dùng `elevenlabs_api.py`, `studio_env.py`), `ocr_rects.py` (tọa độ chữ từ djvu/ALTO), `en_stills.mjs` + `en_sheet.py` (still, contact sheet), `make_en_sfx.py`, `en_grid.py` |
| `out/en-ep01/` | Bản v3, bản điện thoại, `.srt`, contact sheet v1 |
| `out/en02/` (không vào git) | Các bản pilot EN02 |

## Lưu ý kỹ thuật

- **Kokoro:** venv `~/.kokoro-venv`.
  - Chạy: `python3 scripts/kokoro_narrate.py`, đọc `script-en.md` (các dòng `S### | ...`).
  - Script tự bỏ tag `[...]` và đọc `gaps.json`.
- **ElevenLabs** (sẵn sàng, chưa dùng; chỉ chạy `--go` khi anh Tuấn duyệt hạn mức credit):
  - Cài: chép `.env.example` thành `.env`, điền `ELEVENLABS_API_KEY` và `ELEVENLABS_VOICE_ID`. `.env` không vào git; agent không đọc file này.
  - Kiểm key: `python3 -I scripts/elevenlabs_narrate.py --check` (không tốn credit).
  - Đếm credit (không gọi mạng): `python3 -I scripts/elevenlabs_narrate.py <script-en.md> <thư mục mới>`. Tập 1 khoảng 12.100 ký tự.
  - Đọc thật: thêm `--go`. Xuất giống Kokoro: `Sxx.wav`, `narration.wav`, `timing.json` có mốc từng chữ. Câu đã đọc được lưu trong `.el-cache/`, chạy lại chỉ trả tiền câu đổi.
  - Script không cho ghi đè `timing.json` có sẵn (trừ `--force`): đổi giọng thì mọi `cue()` của tập phải kiểm lại.
- **Tọa độ OCR:**
  - Sách: archive.org `truestoriesofcri00trai`. Leaf = trang + 19; ảnh 1706×2813.
  - Báo: ALTO của Pennsylvania Newspaper Archive.
- **Nguồn tư liệu:**
  - Chronicling America và loc.gov chặn bot, không vượt.
  - Pennsylvania Newspaper Archive và Wikimedia Commons tải được (Commons cần header UA và giãn nhịp tải).
- **Tiền:** NOV AI 0đ, ElevenLabs 0. Chỉ dùng tư liệu public domain.
- **Nhạc nền:** chưa có. Cần nhạc có giấy phép do anh Tuấn tải.
- **Git:** chỉ commit source, kịch bản, tài liệu, dữ liệu OCR và ảnh tư liệu nhỏ. `.gitignore` chặn `out/`, `node_modules/`, `.env` và mọi file mp4/wav/mp3/m4a. Media (giọng, sfx, video) phải sao lưu riêng (ổ ngoài hoặc Drive), vì clone repo sẽ thiếu chúng.
