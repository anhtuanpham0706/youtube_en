# Checklist chuyển dự án "Sold to the Crowd"

- **Project cũ:** `~/Documents/Build Youtube Chanel/` (gọi tắt **CŨ**).
- **Project mới:** `~/Documents/EN-Sold-to-the-Crowd/` (gọi tắt **MỚI**), repo [anhtuanpham0706/youtube_en](https://github.com/anhtuanpham0706/youtube_en), nhánh `main`.
- **Kiểm lần cuối:** 01/12/2026, so từng file giữa hai thư mục.

Ký hiệu: ✅ đã có ở MỚI, giống hệt CŨ · ➡️ đã **chuyển hẳn**, CŨ không còn · ❌ chưa chép · ⛔ không chép.

## 1. Bảng chuyển: thư mục CŨ → thư mục MỚI

### Code và script

| Ở CŨ | Dán vào MỚI | Trạng thái |
|---|---|---|
| `video-studio/src/en-fx/` | `src/en-fx/` | ✅ |
| `video-studio/src/episodes/EnEp01Miller.tsx`, `EnEp01Parts.tsx` | `src/episodes/` | ✅ |
| `video-studio/src/episodes/EN02Pilot.tsx`, `EN02PilotV3.tsx` | `src/episodes/` | ✅ |
| Phần EN trong `video-studio/src/Root.tsx` (folder `EN-EP01`, `EN02`) | `src/Root.tsx` (viết riêng, chỉ có 3 composition EN) | ✅ |
| `video-studio/scripts/` gồm `kokoro_narrate.py`, `ocr_rects.py`, `en_stills.mjs`, `en_sheet.py`, `make_en_sfx.py`, `en_grid.py` | `scripts/` | ✅ |

### Media (không vào git)

| Ở CŨ | Dán vào MỚI | Trạng thái |
|---|---|---|
| `video-studio/public/en-ep01/raw/`, `data/`, `contact-sheet-raw.jpg` | `public/en-ep01/` | ✅ |
| `video-studio/public/en-ep01/vo/` (giọng tập 1, 168 MB) | `public/en-ep01/vo/` | ➡️ **Chỉ còn ở MỚI** |
| `video-studio/public/en02/raw/`, `derived/` | `public/en02/` | ✅ |
| `video-studio/public/en02/vo/` (giọng pilot, 11 MB) | `public/en02/vo/` | ➡️ **Chỉ còn ở MỚI** |
| `video-studio/public/en-fx/sfx/` (6 hiệu ứng âm thanh) | `public/en-fx/sfx/` | ➡️ Chỉ còn ở MỚI (tạo lại được) |
| `video-studio/out/en-ep01/en-ep01-v3.mp4`, `en-ep01-v3-phone.mp4`, `en-ep01.srt`, `sheet-v1-*.jpg` | `out/en-ep01/` | ✅ |
| `video-studio/out/en02/` | `out/en02/` | ✅ |
| `video-studio/out/en-ep01/` phần còn lại: bản v1, v2, mọi file `-raw.mp4`, `render-v*.log`, `stills*/`, `sheet-v2fix`, `sheet-v3fix` (khoảng 5,4 GB) | — | ⛔ Bản cũ đã thay bằng v3, không cần |

### Tài liệu, nghiên cứu, agent

| Ở CŨ | Dán vào MỚI | Trạng thái |
|---|---|---|
| `research/en-01/` | `research/en-01/` | ✅ (MỚI đã sửa thêm `sources.md`) |
| `research/vn-vs-en-channel-decision-2026-11-29.md`, `research/investing-legends-*.md` (3 file), `research/packs/M01-black-tuesday-1929.md` | `research/background/` | ✅ (CŨ vẫn giữ bản gốc) |
| `handoff/context-en-channel.md` | `docs/context-en-channel.md` | ✅ (MỚI đã sửa đường dẫn) |
| `handoff/tasks/T-EN01-*`, `T-EN02-*`, `T-EN04-*` | `docs/tasks/` | ✅ |
| `handoff/reviews/EN02-kokoro-pilot-*.md`, `T-EN04-ep01-v*-cut-review.md` | `docs/reviews/` | ✅ |
| `handoff/reviews/img/T-EN04-v1/`, `v2/`, `v3/` | `docs/reviews/img/` | ✅ |
| `handoff/reviews/contact-sheets/T-EN04-v1/`, `v2/`, `v3/` | `docs/reviews/contact-sheets/` | ✅ |
| `handoff/reviews/img/EN02-kokoro/`, `EN02-kokoro-v3/`, `-v4/`, `-v5/` (6,8 MB) | `docs/reviews/img/` | ✅ (chép 01/12/2026) |
| `.agents/skills/style-archival-crowd-doc/` | `.agents/skills/style-archival-crowd-doc/` | ✅ (MỚI đã sửa đường dẫn) |
| `.claude/agents/cut-reviewer.md`, `fact-checker.md` | `.claude/agents/` | ✅ (`cut-reviewer` ở MỚI đã sửa đường dẫn mẫu báo cáo) |

## 2. Chép phần còn thiếu (✅ đã xong 01/12/2026)

Đã chép 4 thư mục ảnh soi lỗi của pilot EN02. Các review EN02 trong `docs/reviews/` trỏ tới chúng.

```bash
cp -R ~/Documents/"Build Youtube Chanel"/handoff/reviews/img/EN02-kokoro* ~/Documents/EN-Sold-to-the-Crowd/docs/reviews/img/
```

Kiểm: `ls ~/Documents/EN-Sold-to-the-Crowd/docs/reviews/img` phải có `EN02-kokoro`, `EN02-kokoro-v3`, `EN02-kokoro-v4`, `EN02-kokoro-v5`, `T-EN04-v1`, `T-EN04-v2`, `T-EN04-v3`.

## 3. Sao lưu media (GẤP)

Git không chứa media. Giọng đọc đã **chuyển hẳn** khỏi CŨ, nên bản ở MỚI là bản duy nhất.

Chép sang ổ ngoài hoặc Google Drive, giữ nguyên cấu trúc thư mục:

| Thư mục ở MỚI | Dung lượng | Mất thì sao |
|---|---|---|
| `public/en-ep01/vo/` | 168 MB | **Bắt buộc.** Tạo lại bằng Kokoro sẽ lệch mốc chữ trong `timing.json` |
| `public/en02/vo/` | 11 MB | Chỉ cần nếu còn dùng EN02 |
| `public/en-fx/sfx/` | 212 KB | Tạo lại được: `python3 scripts/make_en_sfx.py` |
| `out/` | 1,5 GB | Render lại được, khoảng 30 phút mỗi tập |

Clone repo sang máy khác thì chép các thư mục này vào đúng chỗ cũ.

## 4. Cài đặt và kiểm ở MỚI

Đã kiểm 01/12/2026: cả 4 lệnh dưới đây chạy đúng.

```bash
npm install
```

Nếu thư mục được chép bằng Finder, `ffmpeg`/`ffprobe` có thể mất quyền chạy. Cấp lại:

```bash
chmod +x node_modules/@remotion/compositor-darwin-arm64/ffmpeg node_modules/@remotion/compositor-darwin-arm64/ffprobe
```

```bash
npx tsc --noEmit -p .
```

```bash
npx remotion compositions src/index.ts
```

Lệnh cuối phải liệt kê 3 composition: `EN-EP01-Miller` (25909 khung), `EN02-Pilot-Kokoro` và `EN02-Pilot-Kokoro-v3`.

**Python** (cho script dựng, không bắt buộc khi chỉ render):

| Script | Cần |
|---|---|
| `en_sheet.py`, `en_grid.py` | `pip install pillow` (đã có, bản 11.3.0) |
| `ocr_rects.py`, `make_en_sfx.py` | Thư viện chuẩn |
| `kokoro_narrate.py` | venv `~/.kokoro-venv` (đã có, Kokoro 0.9.4) |

**Agent:**

- **Claude Code:** mở MỚI làm project, `CLAUDE.md` tự được đọc. Bộ nhớ của Claude gắn theo đường dẫn nên không đi theo. Nội dung cần nhớ đã nằm trong `docs/`.
- **Antigravity:** mở MỚI. Luật làm việc trong `AGENTS.md`, luật dựng trong `.agents/skills/style-archival-crowd-doc/SKILL.md`.
- **Câu giao việc:** "Làm việc tiếp theo của em trong docs/STATE.md."

## 5. Dọn CŨ (chỉ làm sau khi bước 2 và 3 xong)

Chuyển vào Thùng rác, chưa xóa vĩnh viễn. Chi tiết gốc: `handoff/cleanup-plan-en-split.md` ở CŨ.

**Bước 5a: gỡ code EN khỏi CŨ.** Làm một lượt, nếu không Remotion của kênh cũ sẽ báo lỗi:

1. Trong `video-studio/src/Root.tsx`: xóa 3 dòng import (`EN02Pilot`, `EN02PilotV3`, `EnEp01Miller`) và 2 khối `<Folder name="EN-EP01">`, `<Folder name="EN02">`.
2. Xóa `video-studio/src/en-fx/` và 4 file `video-studio/src/episodes/EN02Pilot.tsx`, `EN02PilotV3.tsx`, `EnEp01Miller.tsx`, `EnEp01Parts.tsx`.
3. Chạy `npx tsc --noEmit -p .` trong `video-studio`. Không được báo lỗi.
4. Commit ở CŨ trên nhánh `task/cleanup-en-split`.

**Bước 5b: chuyển vào Thùng rác.**

| Ở CŨ | Dung lượng | Ghi chú |
|---|---|---|
| `video-studio/out/en-ep01/` | 5,4 GB | Gồm cả v1, v2 (đã bỏ) |
| `video-studio/out/en02/` | 625 MB | |
| `video-studio/public/en-ep01/`, `video-studio/public/en02/` | 107 MB | Chỉ còn ảnh tư liệu, đã có ở MỚI |
| `research/en-01/` | 6,5 MB | |
| `.agents/skills/style-archival-crowd-doc/` | nhỏ | |
| `handoff/context-en-channel.md`, `handoff/tasks/T-EN0*`, `handoff/reviews/EN02-*`, `handoff/reviews/T-EN04-*` | nhỏ | |
| `handoff/reviews/img/EN02-kokoro*`, `img/T-EN04-*`, `contact-sheets/T-EN04-*` | 16 MB | Đã có ở MỚI |
| `video-studio/scripts/` gồm `kokoro_narrate.py`, `ocr_rects.py`, `make_en_sfx.py`, `en_grid.py` | nhỏ | Riêng `en_stills.mjs`, `en_sheet.py`: kiểm trước xem kênh Pip có dùng không |

**Giữ ở CŨ:** `research/vn-vs-en-channel-decision-*`, `research/investing-legends-*`, `research/packs/` (STATE cũ trỏ tới), mọi thứ của kênh Pip Copper.

## 6. Việc của anh Tuấn còn treo

- [x] Bước 2: chép ảnh review EN02.
- [ ] Bước 3: sao lưu `public/*/vo/` và `out/`.
- [ ] Bước 5: dọn CŨ.
- [ ] Tải nhạc nền có giấy phép. Tập 1 hiện chưa có nhạc.
- [ ] Tạo kênh YouTube.
- [ ] Xem tập 1 bản v4, sau khi Antigravity render và `cut-reviewer` cho 0 P0/0 P1.
- [ ] Quyết các lỗi P2 còn lại của tập 1 (danh sách trong `README.md`).
