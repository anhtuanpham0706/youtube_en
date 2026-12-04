# STATE: The Crowd Ledger (tên làm việc cũ: Sold to the Crowd)

Cập nhật: 04/12/2026. Đọc file này đầu tiên. Quy trình: `docs/WORKFLOW.md`. Giữ file ≤ 60 dòng; nhật ký ghi ở `docs/LOG.md`.

## Việc đang giao

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md."

| Agent | Việc tiếp theo | File | Trạng thái |
|---|---|---|---|
| **Antigravity** | **T-EN19: sửa tập 2 theo cut-review v1 → dựng v2** | `docs/tasks/T-EN19-antigravity-ep02-v2-fixes.md`, `docs/reports/T-EN19-antigravity-report.md` | Xong T-EN19, chờ Claude (cut-reviewer tập 2 v2). **Tiếp theo T-EN20**: tham khảo hiệu ứng dựng 6–8 kênh + gom 15–25 đoạn phim PD (`docs/tasks/T-EN20-antigravity-fx-research.md`) |
| **Claude Code** | 1) Khi T-EN19 xong: `cut-reviewer` tập 2 v2 (chỉ 14 cảnh đã sửa) → bàn giao anh Tuấn (mục tiêu đăng 12–13/12) 2) Khi T-EN20 xong: tổng hợp catalog hiệu ứng → ghi hiệu ứng nào dùng cho loại cảnh nào (vào skill style) → giao task cài 3) Tập 3 Ponzi B0–B2: chờ anh Tuấn bảo | `docs/reviews/T-EN18-ep02-v1-cut-review.md`, `research/en-01/ep01-ponzi/` | Chờ T-EN19; tập 3 chờ anh Tuấn bảo bắt đầu |
| **Anh Tuấn** | **Setup kênh** (xác minh số điện thoại để mở thumbnail tự chọn, avatar A + banner `out/brand/`, mô tả + từ khóa ở `docs/BRAND.md` mục 8) → **đăng tập 1 cuối tuần này (05–06/12)** theo `research/en-01/ep01-miller/publish.md`; sao lưu `out/en-ep01/en-ep01-v5c.mp4` + phim `public/en-ep01/film/`, `public/en-ep02/film/` lên Drive; (tùy) tải tay LoC/Chronicling America (T-EN07, T-EN09); dọn project cũ; nhạc nền | `research/en-01/ep01-miller/publish.md` | Đang làm |

## Giọng và chi phí (chốt 02–03/12/2026)

- **Giọng kênh:** ElevenLabs **George** `JBFqnCBsd6RMkjVDRZzb`, `eleven_multilingual_v2`, speed 1.0.
- **Từ tập 2 đọc qua nov.ai.vn** (`scripts/novai_narrate.py`, key `NOVAI_API_KEY` trong `.env`): khoảng 2,5đ/ký tự, khoảng 25–30 nghìn đ/tập. Mốc từng chữ căn offline bằng MMS_FA (lệch trung bình 20 ms, T-EN14). Số dư **3.416đ** (03/12, sau tập 2 chi 29.851đ; cần nạp trước tập 3). Không nâng gói ElevenLabs. `elevenlabs_narrate.py` là phương án dự phòng.
- Chạy `--go` chỉ theo task đã giao. Hỏi anh Tuấn trước nếu vượt trần ghi trong task.

## Bàn giao phiên (03/12/2026)

- **Bài học tập 1** (3 vòng cut-review): mở xem thu nhỏ **mọi ảnh** trước khi đưa vào shotlist (ảnh Broad St hiện đại lọt vào); trong task dựng bắt Anti tự soát khoảng trống ≤ 4 s và số/chữ không hiện trước lời **ngay từ vòng đầu**.
- **Phụ đề:** dùng `scripts/make_srt.py <timing.json> <out.srt>` (chữ có dấu câu, mốc theo `words`).
- **Gói đăng mỗi tập:** mẫu `research/en-01/ep01-miller/publish.md`. Mô tả kênh + từ khóa: `docs/BRAND.md` mục 8.
- **Không "nuôi kênh"** bằng tương tác giả. Giữ nhịp 1 tập/tuần → nên bắt đầu B0–B2 tập 3 (Ponzi, hồ sơ ở `research/en-01/ep01-ponzi/`) trong lúc Anti dựng tập 2.

## Trạng thái tập

Bước theo `docs/WORKFLOW.md` (B0 brief … B10 đóng gói). Kênh YouTube đã tạo (anh Tuấn đang setup). Lịch đăng: 1 tập/tuần. Bối cảnh kênh: `docs/CHANNEL.md`.

| Tập | Chủ đề | Thư mục | Bước | Ghi chú |
|---|---|---|---|---|
| 1 | 520% Miller, "The Ponzi Scheme Before Ponzi" | `research/en-01/ep01-miller/` | ✅ anh Tuấn duyệt v5c (03/12); B10 gói đăng xong (`publish.md`, thumbnail T1, `.srt`) → anh đăng cuối tuần 05–06/12 | Giọng George, 12:38. Cut-review v5c đạt (`docs/reviews/T-EN16-…`); P2 còn lại sửa trong T-EN17 |
| 2 | Snake oil (Clark Stanley), "The Real Snake Oil Salesman" | `research/en-01/ep02-snake-oil/` | B8: v2 dựng xong (T-EN19, 10:39, đã sửa 17/17 lỗi T-EN18) → chờ Claude `cut-reviewer` v2 | Kịch bản EN v3 (85 câu); fact-check `fact-check.md` |
| 3 | Ponzi | `research/en-01/ep01-ponzi/` | Có hồ sơ; **việc tiếp của Claude sau T-EN17**: brief + kịch bản (B0–B2) | Thư mục mang tên cũ "ep01" |
| 4 | "Send a Dime" (chain letter) | — | Chưa B0 | |
| 5 | Florida land boom | `research/en-01/pilot-kokoro/` | Pilot 2 phút | Bản mẫu dựng |

## Nhật ký gần nhất

- **04/12/2026:** T-EN19 xong (tập 2 v2 đã sửa đủ 17 lỗi T-EN18, render 1080p + phone 48 kHz + contact sheet); chờ Claude cut-review v2.
- **03/12/2026 (tối):** T-EN17 xong; cut-review tập 2 v1 chưa đạt → giao T-EN19.
- **03/12/2026:** tập 1 v5c duyệt + đóng gói; shotlist tập 2 + giao T-EN17; mô tả kênh. Chi tiết: `docs/LOG.md`.
