# STATE: The Crowd Ledger (tên làm việc cũ: Sold to the Crowd)

Cập nhật: 09/12/2026. Đọc file này đầu tiên. Quy trình: `docs/WORKFLOW.md`. Giữ file ≤ 60 dòng; nhật ký ghi ở `docs/LOG.md`.

## Việc đang giao

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md."

| Agent | Việc tiếp theo | File | Trạng thái |
|---|---|---|---|
| **Antigravity** | **T-EN35** thumbnail khuôn mới (tập 3 + làm lại tập 1–2 để so), ; **T-EN36 (B1 Ponzi) TẠM DỪNG, đừng làm** vì anh Tuấn muốn xét lại đề tập 3 (09/12) | `docs/tasks/T-EN35-antigravity-thumb-ep03-ep02.md`, `docs/tasks/T-EN36-antigravity-b1-ep03-ponzi.md` | Xong T-EN35, chờ Claude |
| **Claude Code** | 1) T-EN32a đạt (60 s đầu, chi 1.316đ, nov.ai còn 2.100đ); tập 2 **v5 đạt cut-review** (0 P0/P1, 2 P2 tùy chọn S61 7:38, S41 4:44) → chờ anh Tuấn duyệt. Tập 3 Ponzi chỉ làm **sau khi tập 2 ổn** (anh Tuấn dặn 06/12); B0 theo mẫu mới (tiêu đề + ý thumbnail + video vượt trội + `docs/so-khac-biet.md`), luật nghiên cứu sâu 2a, luật đo 2c; 11 component đợt 1 dùng được (tránh 2 mốc PaperLineChart cách nhau < 25 ngày) 2) Từ 07/12: theo dõi CTR tập 1 với V2 (so 0,6 % của N3) → `docs/learnings.md` | `docs/reviews/T-EN29-fx-lab-v3-review.md` | Chờ anh Tuấn |
| **Anh Tuấn** | (Tùy) `brew install yt-dlp` để em chạy radar bổ sung bằng chứng tập 3. **Đăng Short 1 đã xong; Short 2 sáng 11/12.** **Xem 2 Shorts** `out/shorts/ep01-s{1,2}-v2.mp4`, đăng theo `out/shorts/ep01-publish.md`. **Thay thumbnail tập 1 sang V2 trong Studio** (`out/brand/Thumb-EP01-V2.png`), ghi lại giờ đổi. Gửi số liệu tập 1 sau khi đổi V2 vài ngày. **Duyệt tập 2 v5** (`out/en-ep02/en-ep02-v5-phone.mp4`; nghe kỹ 0:27–0:40 chỗ nối giọng) + gói đăng `research/en-01/ep02-snake-oil/publish.md`, thumbnail **V1** (`out/brand/Thumb-EP02-V1.png`) → đăng 12–13/12. (Tùy) quay video 6 giây mở tính năng nâng cao (A/B thumbnail); sao lưu `out/en-ep01/en-ep01-v5c.mp4`, `out/en-ep02/en-ep02-v5.mp4` + phim `public/en-ep01/film/`, `public/en-ep02/film/` lên Drive; (tùy) tải tay LoC/Chronicling America (T-EN07, T-EN09); dọn project cũ; nhạc nền | `research/en-01/ep02-snake-oil/publish.md` | Đang làm |

## Giọng và chi phí (chốt 02–03/12/2026)

- **Giọng kênh:** ElevenLabs **George** `JBFqnCBsd6RMkjVDRZzb`, `eleven_multilingual_v2`, speed 1.0.
- **Từ tập 2 đọc qua nov.ai.vn** (`scripts/novai_narrate.py`, key `NOVAI_API_KEY` trong `.env`): khoảng 2,5đ/ký tự, khoảng 25–30 nghìn đ/tập. Mốc từng chữ căn offline bằng MMS_FA (lệch trung bình 20 ms, T-EN14). Số dư **2.100đ** (06/12, sau đọc lại mở đầu tập 2 chi 1.316đ; cần nạp trước tập 3). Không nâng gói ElevenLabs. `elevenlabs_narrate.py` là phương án dự phòng.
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
| 1 | 520% Miller, "The Ponzi Scheme Before Ponzi" | `research/en-01/ep01-miller/` | ✅ Đã đăng 05–06/12. CTR 0,6 % với N3 → đổi thumbnail V2 (06/12) | Giọng George, 12:38. Cut-review v5c đạt (`docs/reviews/T-EN16-…`); P2 còn lại sửa trong T-EN17 |
| 2 | Snake oil (Clark Stanley), "The Real Snake Oil Salesman" | `research/en-01/ep02-snake-oil/` | B10: **v5 đạt cut-review** (07/12; mở đầu mới đạt luật 30 s, 10:24); thumbnail V1; `publish.md` trỏ v5 → anh Tuấn duyệt + đăng 12–13/12 | 2 P2 tùy chọn: S61 7:38 nền trống 2,7 s; S41 4:44 trang báo nhỏ |
| 3 | Ponzi | `research/en-01/ep01-ponzi/` | **B0 chốt 09/12: tiêu đề A "The Real Reason Ponzi Collapsed in 19 Days"**; thiếu bằng chứng video vượt trội (máy chưa có `yt-dlp`). Anti: T-EN35 thumbnail, T-EN36 B1. Hồ sơ cũ có sẵn. **Áp luật nghiên cứu sâu** (`docs/WORKFLOW.md` 2a): B1 tìm thêm báo nhiều tờ, phim Boston 1920, `refs.md` trước khi viết | Thư mục mang tên cũ "ep01". Clip AI minh họa: `public/en-ep03/ai-clips/` (07/12, 2 clip; Dreamina CLI chính thức `~/.local/bin/dreamina-canvas`, còn 1.749 credit, **hết hạn 24/12**; chạy luôn kèm `--credit-ceiling`, hỏi trước); danh sách 30 shot `research/en-01/ep01-ponzi/ai-shots.md`, đợt thử + đợt 1 xong; còn 19 shot nhóm A chờ ảnh |
| 4 | "Send a Dime" (chain letter) | — | Chưa B0 | |
| 5 | Florida land boom | `research/en-01/pilot-kokoro/` | Pilot 2 phút | Bản mẫu dựng |

## Nhật ký gần nhất

- **07/12/2026:** T-EN32c xong (~55 phút): v5 sửa 5 P1 + 6 P2, khóa mark `nj_title` (`locked` trong `marks-spec.json`). cut-reviewer soát hẹp: **Đạt**, 2 P2 tùy chọn. `publish.md` trỏ v5.
- **06/12/2026 (đêm):** T-EN32b xong (~49 phút): v4 10:24, `soat.mjs` 0 lỗi. cut-reviewer cả tập: không đạt, 5 P1 (mark `nj_title` bị `ocr_rects.py` ghi đè, nguồn S71b ghi như nguyên văn, S49 cắt chữ, 2 khoảng trống hình > 5 s) + 6 P2 → giao T-EN32c.
- **06/12/2026 (đêm):** T-EN32a xong (~18 phút): mở đầu PA2 đọc lại 1.316đ, `voice_lint` 0 lỗi, 12 cắt/30 s, nhóm 1 sửa đủ. cut-reviewer 60 s đầu: đạt có điều kiện (P1 nguồn S61, 5 P2). Claude khôi phục S81 (S82 "too" dựa vào nó) → giao T-EN32b.
- **06/12/2026 (tối):** anh Tuấn duyệt đọc lại mở đầu tập 2 (PA2, ~1.310đ, trần 1.500đ) và chọn thumbnail **V1** (0 SNAKES INSIDE!) → giao T-EN32a.
- **06/12/2026 (tối):** T-EN31 xong qua `agy` (~12 phút): v3 có 4 khung đen, 1 cảnh 28,6 s, 43 ảnh tĩnh > 3,5 s, trượt luật 30 s. Claude chốt: sửa đủ nhóm miễn phí, đề xuất mở đầu PA2 + thumbnail V1.
- **06/12/2026 (tối):** anh Tuấn muốn rà soát lại tập 2 (kịch bản, dựng, thumbnail) cho ổn rồi mới làm tập 3 → giao T-EN31 qua `agy`.
- **06/12/2026 (tối):** anh Tuấn chọn **V2** (10% A WEEK!) thay N3; sửa `publish.md`, `UPLOAD-CHECKLIST.md`, `BRAND.md` mục 6, `out/upload-ep01/`.
- **06/12/2026 (tối):** T-EN30 xong qua `agy` (~5 phút): V1 BEFORE PONZI, V2 10% A WEEK!, V3 kết hợp. Claude soát ảnh so cỡ nhỏ: cả 3 đọc rõ, không lỗi sự thật; V3 rối nhất. `agy` báo bị chặn lệnh ở bước push → Claude push hộ.
- **06/12/2026 (tối):** zip Studio tập 1: 166 hiển thị, CTR 0,6 %, 1 view. Anh Tuấn muốn đổi thumbnail cho dễ hiểu → giao T-EN30 qua `agy`.
- **06/12/2026:** anh Tuấn cài ffmpeg 9.1 → `soat.mjs` đo đủ. FX-Lab v3: 0 khung đen, 0 hình đứng, -27 LUFS (demo nhiều khoảng lặng, không phải lỗi). Tập 1 v5c và tập 2 v3 đo lại: -14,5 LUFS, LRA 2,5, đạt.
- **06/12/2026:** T-EN29 xong qua `agy` (~4 phút); soát nhanh FX-Lab v3 **Đạt**, đóng 7 P2. Thư viện hiệu ứng đợt 1 sẵn cho tập 3. Máy thiếu ffmpeg trong PATH → `soat.mjs` chưa đo đủ.
- **06/12/2026:** T-EN28 xong qua `agy` (~6 phút); cut-review FX-Lab v2 **Đạt** (0 P0/P1, 7 P2) → giao T-EN29. `--mode auto` không có với tài khoản, bỏ khỏi lệnh.
- **06/12/2026:** Claude giao việc thẳng cho Antigravity bằng CLI `agy` (WORKFLOW mục 3); giao T-EN28.
