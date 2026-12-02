# STATE: Sold to the Crowd

Cập nhật: 01/12/2026. Đọc file này đầu tiên. Quy trình: `docs/WORKFLOW.md`. Giữ file ≤ 60 dòng; nhật ký ghi ở `docs/LOG.md`.

## Việc đang giao

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md."

| Agent | Việc tiếp theo | File | Trạng thái |
|---|---|---|---|
| **Antigravity** | Bộ nhận diện kênh: avatar A/B/C, banner, watermark, 2 thumbnail tập 1 | `docs/tasks/T-EN06-antigravity-brand-kit.md` | **Giao 02/12, làm ngay** |
| **Claude Code** | Tập 1, B7: `cut-reviewer` đang soát v4 → còn P0/P1 thì viết task sửa T-EN07 cho Antigravity (làm trước T-EN06); hết thì báo anh Tuấn duyệt. Sau T-EN06: xem `brand-sheet.jpg` | `docs/reviews/T-EN05-ep01-v4-cut-review.md`, `docs/BRAND.md` | Đang soát |
| **Anh Tuấn** | Dọn project cũ (bước 2, `docs/MOVE-CHECKLIST.md`); chọn giọng kênh (Voice ID); tải nhạc nền có giấy phép; xem phương án `docs/BRAND.md` (tên, tagline, lịch đăng) | — | Đang làm |

## Quyết định đang treo: giọng của kênh

- **Một giọng cho cả kênh.** Hiện là Kokoro `af_heart`. Anh Tuấn định chuyển sang ElevenLabs, chưa chọn giọng.
- **Đã sẵn sàng:** key ElevenLabs trong `.env` (gói Starter, đã dùng 16.509/40.000 credit ngày 01/12), script `scripts/elevenlabs_narrate.py` (xem README). Chỉ chạy `--go` khi anh Tuấn duyệt.
- **Ảnh hưởng tập 1:** v4 vẫn render bằng Kokoro để soát hình. Nếu chốt ElevenLabs, trước khi đăng phải đọc lại tập 1 (khoảng 12.100 credit), dựng lại theo `timing.json` mới, kiểm lại mọi `cue()` và chạy lại `cut-reviewer`. Nên chốt giọng trước khi làm tập 2.

## Trạng thái tập

Bước theo `docs/WORKFLOW.md` (B0 brief … B10 đóng gói). Kênh YouTube chưa tạo. Bối cảnh kênh: `docs/CHANNEL.md`.

| Tập | Chủ đề | Thư mục | Bước | Ghi chú |
|---|---|---|---|---|
| 1 | 520% Miller, "The Ponzi Scheme Before Ponzi" | `research/en-01/ep01-miller/` | B7 (soát v4) | v3: 0 P0, 1 P1 (đã sửa trong code). Shotlist nằm trong `sources.md` và code |
| 2 | Snake oil (Clark Stanley) | — | Chưa B0 | |
| 3 | Ponzi | `research/en-01/ep01-ponzi/` | Có hồ sơ | Thư mục mang tên cũ "ep01" |
| 4 | "Send a Dime" (chain letter) | — | Chưa B0 | |
| 5 | Florida land boom | `research/en-01/pilot-kokoro/` | Pilot 2 phút | Bản mẫu dựng |

## Nhật ký gần nhất

- **01/12/2026 (tối):** áp dụng quy trình mới (`docs/WORKFLOW.md`): Claude Code lên phương án, Antigravity thực thi. Chi tiết và nhật ký cũ: `docs/LOG.md`.
