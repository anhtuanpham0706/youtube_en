# Checklist setup dự án mới: việc anh Tuấn còn phải làm

- **CŨ:** `~/Documents/Build Youtube Chanel/`
- **MỚI:** `~/Documents/EN-Sold-to-the-Crowd/` (repo [anhtuanpham0706/youtube_en](https://github.com/anhtuanpham0706/youtube_en))
- **Cập nhật:** 01/12/2026

**Đã xong (Claude Code kiểm 01/12):** mọi code, script, media, tài liệu EN đã có ở MỚI. `npm install`, `tsc`, `remotion compositions` chạy đúng. Đường dẫn trong tài liệu đã sửa. Ảnh review EN02 đã chép. Repo đã push.

## 1. Sao lưu media (✅ xong 01/12/2026)

Bản sao lưu: Google Drive, thư mục **`Youtube Chanel En`** (gồm `public/` và `out/`). Claude Code đã so dung lượng các file chính, khớp từng byte.

- [x] `public/en-ep01/vo/` (168 MB). Tạo lại sẽ lệch mốc chữ, nên đây là bản phải giữ.
- [x] `public/en02/vo/` (11 MB) và `public/en-fx/sfx/`
- [x] `out/`: bản trên Drive là `out` của CŨ (có thêm v1, v2, file raw, log)

Chép vào một thư mục khác trong project không tính là sao lưu.

## 2. Dọn project CŨ (việc còn lại)

Chuyển vào Thùng rác, chưa xóa vĩnh viễn.

**2a. Gỡ code EN** (làm một lượt, nếu không Remotion của CŨ báo lỗi). Có thể nhờ Claude Code mở ở CŨ làm:

- [ ] `video-studio/src/Root.tsx`: xóa 3 dòng import `EN02Pilot`, `EN02PilotV3`, `EnEp01Miller` và 2 khối `<Folder name="EN-EP01">`, `<Folder name="EN02">`
- [ ] Xóa `video-studio/src/en-fx/` và `video-studio/src/episodes/{EN02Pilot,EN02PilotV3,EnEp01Miller,EnEp01Parts}.tsx`
- [ ] Chạy `npx tsc --noEmit -p .` trong `video-studio`, không lỗi thì commit trên nhánh `task/cleanup-en-split`

**2b. Chuyển vào Thùng rác** (đều đã có ở MỚI):

- [ ] `video-studio/out/en-ep01/` (5,4 GB) và `video-studio/out/en02/` (625 MB)
- [ ] `video-studio/public/en-ep01/` và `video-studio/public/en02/`
- [ ] `research/en-01/` và `.agents/skills/style-archival-crowd-doc/`
- [ ] `handoff/context-en-channel.md`, `handoff/tasks/T-EN0*`, `handoff/reviews/EN02-*`, `handoff/reviews/T-EN04-*`, `handoff/reviews/img/EN02-kokoro*`, `handoff/reviews/img/T-EN04-*`, `handoff/reviews/contact-sheets/T-EN04-*`
- [ ] `video-studio/scripts/{kokoro_narrate.py,ocr_rects.py,make_en_sfx.py,en_grid.py}`. Riêng `en_stills.mjs`, `en_sheet.py`: kiểm kênh Pip có dùng không rồi mới xóa

**Giữ ở CŨ:** `research/vn-vs-en-channel-decision-*`, `research/investing-legends-*`, `research/packs/`, mọi thứ của kênh Pip Copper.

## Khi clone sang máy khác

1. `npm install`
2. Tải `public/en-ep01/vo/`, `public/en02/vo/`, `public/en-fx/sfx/` từ Drive `Youtube Chanel En` vào đúng chỗ (sfx tạo lại được bằng `python3 scripts/make_en_sfx.py`)
3. Nếu ffmpeg báo `permission denied`: `chmod +x node_modules/@remotion/compositor-darwin-arm64/{ffmpeg,ffprobe}`
4. Chỉ khi dùng ElevenLabs: chép `.env.example` thành `.env`, dán key (lấy từ trình quản lý mật khẩu, không lưu trên Drive chung)
5. Kiểm: `npx tsc --noEmit -p .` rồi `npx remotion compositions src/index.ts`, phải ra 3 composition (`EN-EP01-Miller` 25909 khung)

Việc kênh (nhạc nền, tạo kênh YouTube, duyệt tập 1 v4) nằm ở `docs/STATE.md`.
