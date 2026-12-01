# Checklist chuyển sang dự án mới "Sold to the Crowd"

- **Repo:** [anhtuanpham0706/youtube_en](https://github.com/anhtuanpham0706/youtube_en), nhánh `main`.
- **Lập ngày:** 01/12/2026.
- Làm lần lượt từ trên xuống. Mỗi bước có cách kiểm ngay bên dưới.

## 1. Chuyển thư mục

1. Đóng mọi phiên Claude Code, Antigravity và Remotion Studio đang mở trong project cũ.
2. Kéo thư mục `Build Youtube Chanel/EN-Sold-to-the-Crowd` ra chỗ mới, ví dụ `~/Documents/Sold-to-the-Crowd`. Đổi tên thư mục không ảnh hưởng git.
3. Kiểm: mở Terminal ở thư mục mới, chạy `git status`. Kết quả phải là `nothing to commit`, nhánh `main` khớp `origin/main`.

## 2. Sao lưu media (git KHÔNG chứa phần này)

Chép các thư mục sau ra ổ ngoài hoặc Google Drive, giữ nguyên cấu trúc:

| Thư mục | Nội dung | Dung lượng | Mất thì sao |
|---|---|---|---|
| `public/en-ep01/vo/` | Giọng đọc tập 1: 111 câu wav và bản ghép | 168 MB | **Bắt buộc giữ.** Tạo lại bằng Kokoro sẽ lệch mốc chữ trong `timing.json` |
| `public/en02/vo/` | Giọng đọc pilot EN02 | 11 MB | Chỉ cần nếu còn dùng EN02 |
| `public/en-fx/sfx/` | 6 hiệu ứng âm thanh | 212 KB | Tạo lại được: `python3 scripts/make_en_sfx.py` |
| `out/` | Bản dựng v3, bản điện thoại, `.srt`, các bản EN02 | 1,5 GB | Render lại được, nhưng mất khoảng 30 phút mỗi tập |

Khi clone repo sang máy khác, chép các thư mục này vào đúng chỗ cũ.

## 3. Cài đặt (máy mới hoặc clone mới)

```bash
npm install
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
| `en_sheet.py`, `en_grid.py` | `pip install pillow` |
| `ocr_rects.py`, `make_en_sfx.py` | Thư viện chuẩn |
| `kokoro_narrate.py` | venv `~/.kokoro-venv` (đã có trên máy anh). Cách cài lại ghi ở đầu file script |

## 4. Mở bằng Claude Code và Antigravity

- **Claude Code:** mở thư mục mới làm project. File `CLAUDE.md` tự được đọc.
  - Bộ nhớ (memory) của Claude gắn theo đường dẫn project, nên **không đi theo** thư mục.
  - Nội dung quan trọng đã nằm trong `docs/en-channel-concept.md` và `docs/context-en-channel.md`.
  - Hai subagent `cut-reviewer` và `fact-checker` nằm trong `.claude/agents/`, dùng được ngay.
- **Antigravity:** mở thư mục mới. Luật làm việc nằm trong `AGENTS.md`, luật dựng trong `.agents/skills/style-archival-crowd-doc/SKILL.md`.
- **Câu giao việc** (giống cách cũ): "Làm việc tiếp theo của em trong docs/STATE.md." Mỗi agent mở đúng dòng tên mình trong bảng "Việc đang giao".

## 5. Dọn project cũ (sau khi bước 1–4 chạy ổn)

Xem `handoff/cleanup-plan-en-split.md` trong project cũ.

- Nhóm A giải phóng khoảng 6,3 GB.
- Riêng phần code EN trong `video-studio/src/Root.tsx` phải gỡ đúng thứ tự.
- Nhóm D đã dọn ngày 01/12/2026.

## 6. Việc của anh Tuấn còn treo

- Tải nhạc nền có giấy phép. Tập 1 hiện chưa có nhạc.
- Tạo kênh YouTube. Chưa đăng gì.
- Xem tập 1 bản v4, sau khi Antigravity render và `cut-reviewer` cho 0 P0/0 P1.
- Quyết các lỗi P2 còn lại của tập 1 (danh sách trong `README.md`).
