# Sold to the Crowd: luật làm việc (mọi agent)

Đọc `docs/STATE.md` trước (việc đang giao cho từng agent), rồi `README.md` (trạng thái tập, lệnh render, bản đồ thư mục) và `docs/context-en-channel.md`.

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md." Mở dòng tên mình trong bảng "Việc đang giao", làm theo file task, xong thì cập nhật STATE.

## Vai trò

| Ai | Làm gì |
|---|---|
| Anh Tuấn | Chốt chủ đề, duyệt kịch bản, xem bản dựng ở cổng duyệt, tải nhạc có giấy phép |
| Antigravity | **Render** (Remotion, chuẩn hóa âm lượng, bản điện thoại), chụp still và contact sheet |
| Claude Code | Kịch bản, nghiên cứu, viết/sửa code dựng, gọi `cut-reviewer` và `fact-checker` |

## Định dạng kênh (không đổi nếu anh Tuấn chưa duyệt)

- Chỉ tư liệu public domain thật (trước 1931), ghi nguồn vào `research/.../sources.md`.
- **Không ảnh/video AI.** Giọng Kokoro `af_heart`.
- Luật dựng: `.agents/skills/style-archival-crowd-doc/SKILL.md`. Không độn, không mượn shot sau, không tự lặp, không giữ khung tĩnh >1 s, mỗi ≤5 s có một sự kiện.

## Soát độc lập

Người làm không tự chấm bài. Bản dựng qua `cut-reviewer`, dữ kiện qua `fact-checker` (`.claude/agents/`). Chỉ đưa đường dẫn file và tiêu chí, không đưa ý định người làm. Cổng duyệt cuối là anh Tuấn, sau khi `cut-reviewer` cho 0 P0/0 P1.

## File và git

- Không đọc, in, chép hay sửa `.env`. Không tạo tài khoản, không nạp tiền.
- Không commit media: `out/`, mp4, wav, mp3, m4a (đã chặn trong `.gitignore`). Ảnh tư liệu trong `public/*/raw/` được commit.
- Làm trên nhánh `task/<mã>-<tên>`; báo cáo ở `docs/reports/<mã>-<agent>-report.md`.
- Trả lời anh Tuấn bằng tiếng Việt. Xem ảnh tốn hạn mức: ưu tiên contact sheet thu nhỏ.
