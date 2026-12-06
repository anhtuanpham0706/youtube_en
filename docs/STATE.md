# STATE: The Crowd Ledger (tên làm việc cũ: Sold to the Crowd)

Cập nhật: 04/12/2026. Đọc file này đầu tiên. Quy trình: `docs/WORKFLOW.md`. Giữ file ≤ 60 dòng; nhật ký ghi ở `docs/LOG.md`.

## Việc đang giao

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md."

| Agent | Việc tiếp theo | File | Trạng thái |
|---|---|---|---|
| **Antigravity** | **T-EN32c**: tập 2 v5: sửa 5 P1 (mark `nj_title` dời, nguồn S71b, S49, 2 khoảng trống hình) + 6 P2, render 1080p + phone, `soat.mjs` | `docs/tasks/T-EN32c-antigravity-ep02-v5-fixes.md` | Đang làm (giao qua `agy`) |
| **Claude Code** | 1) T-EN32a đạt (60 s đầu, chi 1.316đ, nov.ai còn 2.100đ); T-EN32b v4 cut-review **không đạt** (5 P1, 0 P0) → T-EN32c → soát hẹp v5 → anh Tuấn duyệt. Tập 3 Ponzi chỉ làm **sau khi tập 2 ổn** (anh Tuấn dặn 06/12); B0 theo mẫu mới (tiêu đề + ý thumbnail + video vượt trội + `docs/so-khac-biet.md`), luật nghiên cứu sâu 2a, luật đo 2c; 11 component đợt 1 dùng được (tránh 2 mốc PaperLineChart cách nhau < 25 ngày) 2) Từ 07/12: theo dõi CTR tập 1 với V2 (so 0,6 % của N3) → `docs/learnings.md` | `docs/reviews/T-EN29-fx-lab-v3-review.md` | Chờ anh Tuấn |
| **Anh Tuấn** | **Thay thumbnail tập 1 sang V2 trong Studio** (`out/brand/Thumb-EP01-V2.png`), ghi lại giờ đổi. **Sáng 06/12: đăng tập 1 theo `docs/UPLOAD-CHECKLIST.md`** (setup kênh → tải Private → kiểm → công khai → ghim câu hỏi → gửi link + số liệu 48 giờ cho Claude). **Duyệt tập 2 v3** (`out/en-ep02/en-ep02-v3-phone.mp4`) + gói đăng `research/en-01/ep02-snake-oil/publish.md`, thumbnail **V1** (`out/brand/Thumb-EP02-V1.png`) → đăng 12–13/12. **Setup kênh** (xác minh số điện thoại để mở thumbnail tự chọn, avatar A + banner `out/brand/`, mô tả + từ khóa ở `docs/BRAND.md` mục 8) → **đăng tập 1 cuối tuần này (05–06/12), thumbnail N3** (`out/brand/Thumb-EP01-N3.png`) theo `research/en-01/ep01-miller/publish.md`; sao lưu `out/en-ep01/en-ep01-v5c.mp4` + phim `public/en-ep01/film/`, `public/en-ep02/film/` lên Drive; (tùy) tải tay LoC/Chronicling America (T-EN07, T-EN09); dọn project cũ; nhạc nền | `research/en-01/ep01-miller/publish.md` | Đang làm |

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
| 1 | 520% Miller, "The Ponzi Scheme Before Ponzi" | `research/en-01/ep01-miller/` | ✅ anh Tuấn duyệt v5c (03/12); B10 gói đăng xong (`publish.md`, thumbnail T1, `.srt`) → anh đăng cuối tuần 05–06/12 | Giọng George, 12:38. Cut-review v5c đạt (`docs/reviews/T-EN16-…`); P2 còn lại sửa trong T-EN17 |
| 2 | Snake oil (Clark Stanley), "The Real Snake Oil Salesman" | `research/en-01/ep02-snake-oil/` | B10: v3 đạt cut-review; **`publish.md` xong** (04/12); thumbnail T-EN24 → anh Tuấn duyệt + đăng 12–13/12 | P2 ghi cho tập sau: chú thích thumb S84 ngắt dòng; `EpEndCard` đẩy chậm 1,05 |
| 3 | Ponzi | `research/en-01/ep01-ponzi/` | Có hồ sơ cũ; chờ anh Tuấn bảo bắt đầu. **Áp luật nghiên cứu sâu** (`docs/WORKFLOW.md` 2a): B1 tìm thêm báo nhiều tờ, phim Boston 1920, `refs.md` trước khi viết | Thư mục mang tên cũ "ep01" |
| 4 | "Send a Dime" (chain letter) | — | Chưa B0 | |
| 5 | Florida land boom | `research/en-01/pilot-kokoro/` | Pilot 2 phút | Bản mẫu dựng |

## Nhật ký gần nhất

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
- **05/12/2026 (đêm):** anh Tuấn duyệt áp cả 5 điều học từ YouTube Machine: WORKFLOW thêm B6a/B7a (dựng 60 s đầu trước), B11 (học số liệu), mục 2b radar, 2c luật đo (30 s đầu, nhịp cảnh, `soat.mjs`, chống lặp), 2d công cụ; mẫu brief/shotlist/task/report cập nhật; tạo `docs/learnings.md`, `docs/so-khac-biet.md`, `scripts/script_to_voice.py`. Tập 1–2 đều trượt luật 30 s (ghi trong learnings).
- **05/12/2026 (đêm):** đọc YouTube Machine 1.4.0 (README, CHANGELOG, đầu các tool) → đề xuất 5 thay đổi quy trình `docs/reports/2026-12-05-hoc-tu-youtube-machine.md`; chờ anh Tuấn chọn áp mục nào.
- **05/12/2026:** T-EN26 xong (khảo sát 54 video/9 kênh + 6 mẫu thumbnail mới N1–N3 tập 1–2) & T-EN25 xong (6 FX mới + `FX-Lab` + zero-diff); chờ Claude chọn thumbnail & soát `FX-Lab`.
- **05/12/2026 (khuya):** checklist đăng video `docs/UPLOAD-CHECKLIST.md` cho buổi đăng tập 1.
- **05/12/2026 (tối):** anh Tuấn chốt thumbnail tập 1 N3, tập 2 N2; `docs/BRAND.md` mục 6 đổi sang hệ mới.
- **05/12/2026 (chiều):** soát T-EN26 (6 thumbnail mới, tốt hơn hẳn; số liệu khảo sát chấm theo kênh) và FX-Lab T-EN27 (đạt có điều kiện, 3 P1) → giao T-EN28.
- **05/12/2026:** luật mới "nghiên cứu sâu" từ tập 3 (`docs/WORKFLOW.md` 2a, `docs/CHANNEL.md`).
- **05/12/2026:** anh Tuấn thấy thumbnail tập 1–2 chưa đủ nổi → giao T-EN26 khảo sát + làm lại (ưu tiên trước T-EN25).
- **05/12/2026:** soát T-EN24: 2 thumbnail tập 2 đạt, đề xuất T1.
- **04/12/2026 (khuya):** tổng hợp T-EN20 → bảng "loại cảnh → hiệu ứng" (skill style 2b); giao T-EN25.
- **04/12/2026 (tối):** T-EN22 xong (tập 2 v3) và T-EN20 xong (`fx-catalog.md` 8 kênh + 20 phim PD `public/stock-pd/`); chờ Claude soát nhanh v3 & tổng hợp hiệu ứng.
- **04/12/2026 (tối):** gói đăng tập 2 (`publish.md`); giao T-EN24 thumbnail.
- **04/12/2026 (chiều):** T-EN22 xong → cut-review v3 đạt; chờ anh Tuấn duyệt.
- **04/12/2026:** T-EN19 xong → cut-review v2 đạt có điều kiện; giao T-EN22 (v3). Giao T-EN20 (hiệu ứng + phim PD).
- **03/12/2026 (tối):** T-EN17 xong; cut-review tập 2 v1 chưa đạt → giao T-EN19.
- **03/12/2026:** tập 1 v5c duyệt + đóng gói; shotlist tập 2 + giao T-EN17; mô tả kênh. Chi tiết: `docs/LOG.md`.
