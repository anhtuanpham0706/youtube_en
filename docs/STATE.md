# STATE: The Crowd Ledger (tên làm việc cũ: Sold to the Crowd)

Cập nhật: 02/12/2026. Đọc file này đầu tiên. Quy trình: `docs/WORKFLOW.md`. Giữ file ≤ 60 dòng; nhật ký ghi ở `docs/LOG.md`.

## Việc đang giao

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md."

| Agent | Việc tiếp theo | File | Trạng thái |
|---|---|---|---|
| **Antigravity** | T-EN12: tạo giọng đọc mẫu (6–8 ElevenLabs + 3 Kokoro, ≤ 6.000 credit) để anh Tuấn chọn | `docs/tasks/T-EN12-antigravity-voice-samples.md` | Xong T-EN12 (anh Tuấn chốt **George** `JBFqnCBsd6RMkjVDRZzb`), chờ Claude |
| **Claude Code** | 1) Shotlist tập 2 (B5) từ `script-en.md` + contact sheet `public/en-ep02/` 2) Shotlist v5 tập 1 + task T-EN08 3) Khi anh chốt giọng: task đọc giọng tập 2 (B4) | `research/en-01/ep02-snake-oil/script-en.md`, `research/en-01/ep01-miller/v5-plan.md` | Sẵn sàng |
| **Anh Tuấn** | **Chọn giọng kênh** khi T-EN12 xong: nghe `public/voice-samples/listen/`, xem bảng `docs/reviews/T-EN12-voice-samples.md`; sao lưu phim lên Drive (`public/en-ep01/film/` 100 MB, `public/en-ep02/film/` 52 MB); tạo kênh @TheCrowdLedger; (tùy) tải tay LoC/Chronicling America theo báo cáo T-EN07, T-EN09; dọn project cũ; nhạc nền | `docs/reports/T-EN07-antigravity-report.md`, `T-EN09-…` | Đang làm |

## Quyết định đang treo: giọng của kênh

- **Một giọng cho cả kênh.** Hiện là Kokoro `af_heart`. Anh Tuấn định chuyển sang ElevenLabs, chưa chọn giọng.
- **Đã sẵn sàng:** key ElevenLabs trong `.env` (gói Starter, đã dùng 16.509/40.000 credit ngày 01/12), script `scripts/elevenlabs_narrate.py` (xem README). Chỉ chạy `--go` khi anh Tuấn duyệt.
- **Ảnh hưởng tập 1:** v4 vẫn render bằng Kokoro để soát hình. Nếu chốt ElevenLabs, trước khi đăng phải đọc lại tập 1 (khoảng 12.100 credit), dựng lại theo `timing.json` mới, kiểm lại mọi `cue()` và chạy lại `cut-reviewer`. Nên chốt giọng trước khi làm tập 2.
- **Credit:** gói Starter 40.000/tháng. Lịch 1 tập/tuần cần khoảng 50.000/tháng (mỗi tập 11–13 nghìn) → nếu chọn ElevenLabs phải lên gói lớn hơn (Creator 100.000).

## Trạng thái tập

Bước theo `docs/WORKFLOW.md` (B0 brief … B10 đóng gói). Kênh YouTube chưa tạo. Lịch đăng: 1 tập/tuần. Bối cảnh kênh: `docs/CHANNEL.md`.

| Tập | Chủ đề | Thư mục | Bước | Ghi chú |
|---|---|---|---|---|
| 1 | 520% Miller, "The Ponzi Scheme Before Ponzi" | `research/en-01/ep01-miller/` | v5: B5 shotlist (Claude) | v4 đạt (0 P0/0 P1/11 P2, 02/12); v5: thêm hình, hiệu ứng, 3 câu hỏi mở (lời đã duyệt), bỏ tên kênh (`v5-plan.md`). Shotlist nằm trong `sources.md` và code |
| 2 | Snake oil (Clark Stanley), "The Real Snake Oil Salesman" | `research/en-01/ep02-snake-oil/` | B3 xong; `script-en.md` v3 (85 câu, 1.700 từ ≈ 11 phút, đã soát độ giữ chân T-EN11); chờ giọng (B4) + shotlist (B5) | Brief chốt 02/12; tư liệu + notes đạt 02/12 |
| 3 | Ponzi | `research/en-01/ep01-ponzi/` | Có hồ sơ | Thư mục mang tên cũ "ep01" |
| 4 | "Send a Dime" (chain letter) | — | Chưa B0 | |
| 5 | Florida land boom | `research/en-01/pilot-kokoro/` | Pilot 2 phút | Bản mẫu dựng |

## Nhật ký gần nhất

- **01/12/2026 (tối):** áp dụng quy trình mới (`docs/WORKFLOW.md`): Claude Code lên phương án, Antigravity thực thi. Chi tiết và nhật ký cũ: `docs/LOG.md`.
