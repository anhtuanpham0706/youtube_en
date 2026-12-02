# STATE: The Crowd Ledger (tên làm việc cũ: Sold to the Crowd)

Cập nhật: 02/12/2026. Đọc file này đầu tiên. Quy trình: `docs/WORKFLOW.md`. Giữ file ≤ 60 dòng; nhật ký ghi ở `docs/LOG.md`.

## Việc đang giao

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md."

| Agent | Việc tiếp theo | File | Trạng thái |
|---|---|---|---|
| **Antigravity** | **T-EN15: sửa tập 1 v5 → v5b** theo cut-review (1 P0 ảnh Broad St hiện đại, 5 P1: thẻ câu hỏi hiện sớm, trang chữ 66,6 % → ≤ 50 %, …). Không đọc lại giọng (trừ ≤ 500 credit nếu S22/S30/S87 bị xén) | `docs/tasks/T-EN15-antigravity-ep01-v5b-fixes.md` | Xong T-EN15, chờ Claude (cut-reviewer v5b) |
| **Claude Code** | 1) Khi T-EN15 xong: `cut-reviewer` v5b → bàn giao anh Tuấn 2) Tập 2: shotlist (B5), đọc giọng qua nov.ai.vn (`scripts/novai_narrate.py`) | `docs/reviews/T-EN08-ep01-v5-cut-review.md` | Chờ T-EN15 |
| **Anh Tuấn** | Không cần nâng gói ElevenLabs (từ tập 2 đọc qua nov.ai.vn, ~25–30 nghìn đ/tập; số dư 33.267đ); sao lưu phim lên Drive (`public/en-ep01/film/` 100 MB, `public/en-ep02/film/` 52 MB); (tùy) tải tay LoC/Chronicling America theo báo cáo T-EN07, T-EN09; dọn project cũ; nhạc nền | `docs/reports/T-EN07-antigravity-report.md`, `T-EN09-…` | Đang làm |

## Giọng của kênh (đã chốt 02/12/2026)

- **ElevenLabs George** `JBFqnCBsd6RMkjVDRZzb` (nam, giọng Anh), model `eleven_multilingual_v2`, speed 1.0. Mẫu: T-EN12. Chỉ chạy `--go` theo task đã giao.
- **Tập 1:** sửa lời xong (T-EN13) mới đọc lại cả tập bằng George (~12.100 credit), dựng lại theo `timing.json` mới, kiểm lại mọi `cue()`, chạy lại `cut-reviewer`.
- **Credit:** gói Starter 40.000/tháng, đã dùng khoảng 19.000. Tập 1 cần khoảng 12.100–13.000 → gói Starter còn đủ. Làm xong tập 1 trước. Từ tập 2: thử API nov.ai.vn (bán lại ElevenLabs, khoảng 4đ/lượt, không trả mốc thời gian từng chữ → căn chữ trên máy), xem T-EN14; nếu không dùng được mới nâng gói.
- **Lịch:** kênh đang nuôi tương tác, không gấp ra tập; ưu tiên làm lời cho tốt trước khi đọc giọng.

## Trạng thái tập

Bước theo `docs/WORKFLOW.md` (B0 brief … B10 đóng gói). Kênh YouTube chưa tạo. Lịch đăng: 1 tập/tuần. Bối cảnh kênh: `docs/CHANNEL.md`.

| Tập | Chủ đề | Thư mục | Bước | Ghi chú |
|---|---|---|---|---|
| 1 | 520% Miller, "The Ponzi Scheme Before Ponzi" | `research/en-01/ep01-miller/` | `script-en.md` v3 (109 câu, 2.140 từ ≈ 13,8 phút, đã soát độ giữ chân T-EN13); v5 dựng xong (George, 12:38), cut-review **không đạt** (1 P0/5 P1/10 P2) → T-EN15 sửa thành v5b | v4 đạt (0 P0/0 P1/11 P2, 02/12); v5: thêm hình, hiệu ứng, 3 câu hỏi mở (lời đã duyệt), bỏ tên kênh (`v5-plan.md`). Shotlist nằm trong `sources.md` và code |
| 2 | Snake oil (Clark Stanley), "The Real Snake Oil Salesman" | `research/en-01/ep02-snake-oil/` | B3 xong; `script-en.md` v3 (85 câu, 1.700 từ ≈ 11 phút, đã soát độ giữ chân T-EN11); chờ shotlist (B5) rồi đọc giọng George (B4) | Brief chốt 02/12; tư liệu + notes đạt 02/12 |
| 3 | Ponzi | `research/en-01/ep01-ponzi/` | Có hồ sơ | Thư mục mang tên cũ "ep01" |
| 4 | "Send a Dime" (chain letter) | — | Chưa B0 | |
| 5 | Florida land boom | `research/en-01/pilot-kokoro/` | Pilot 2 phút | Bản mẫu dựng |

## Nhật ký gần nhất

- **01/12/2026 (tối):** áp dụng quy trình mới (`docs/WORKFLOW.md`): Claude Code lên phương án, Antigravity thực thi. Chi tiết và nhật ký cũ: `docs/LOG.md`.
