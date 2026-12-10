# Sold to the Crowd: luật làm việc (mọi agent)

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md." Mở `docs/STATE.md`, tìm dòng tên mình trong bảng "Việc đang giao", làm theo file task. Không cần đọc file khác nếu task không bảo.

Quy trình đầy đủ: `docs/WORKFLOW.md`. Bối cảnh kênh: `docs/CHANNEL.md`.

## Vai trò

| Ai | Làm gì |
|---|---|
| Anh Tuấn | Chốt đề, duyệt kịch bản VI, duyệt chi phí, xem bản dựng cuối, đăng, tải nhạc có giấy phép |
| Claude Code | Lên phương án: brief, kịch bản, shotlist, task, gọi `cut-reviewer`/`fact-checker`, danh sách sửa |
| Antigravity | Thực thi: tải tư liệu, OCR, đọc giọng, dựng theo shotlist, render, âm lượng, tự soát, sửa |

## Định dạng kênh (không đổi nếu anh Tuấn chưa duyệt)

- Chỉ tư liệu public domain thật (trước 1931), ghi nguồn vào `research/en-01/<tập>/sources.md`.
- **Không ảnh/video AI.** Giọng theo STATE (hiện Kokoro `af_heart`).
- Luật dựng: `.agents/skills/style-archival-crowd-doc/SKILL.md`. Không độn, không mượn shot sau, không tự lặp, không giữ khung tĩnh > 1 s, mỗi ≤ 5 s có một sự kiện hình.

## Antigravity

- Làm đúng task, không đổi kịch bản/shotlist. Không làm được thì ghi vào báo cáo mục "Cần Claude quyết".
- Báo cáo theo `docs/templates/report.md`, tối đa 40 dòng, có số đo, không dán log.
- Contact sheet cho Claude: mỗi tờ rộng ≤ 1600 px.
- **Không render cả tập khi task chưa ghi "Được render: RỒI"**: xuất khung cho Claude soát trước (`docs/WORKFLOW.md` mục 2e).
- Không tự chấm "đạt": cổng soát là `cut-reviewer` (Claude Code) rồi anh Tuấn.
- Xong task: cập nhật STATE, commit + push (không media).

## File và git

- Không đọc, in, chép hay sửa `.env`. Không tạo tài khoản, không nạp tiền, không chạy `elevenlabs_narrate.py --go` khi task chưa ghi đã duyệt.
- Không commit media: `out/`, mp4, wav, mp3, m4a (đã chặn trong `.gitignore`). Ảnh tư liệu trong `public/*/raw/` được commit.
- Làm trên `main`, tiêu đề commit có mã task. Báo cáo ở `docs/reports/<mã>-<agent>-report.md`.
- Trả lời anh Tuấn bằng tiếng Việt.
