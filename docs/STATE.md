# STATE: The Crowd Ledger (tên làm việc cũ: Sold to the Crowd)

Cập nhật: 11/12/2026. Đọc file này đầu tiên. Quy trình: `docs/WORKFLOW.md`. Giữ file ≤ 60 dòng; nhật ký ghi ở `docs/LOG.md`.

## Việc đang giao

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md."

| Agent | Việc tiếp theo | File | Trạng thái |
|---|---|---|---|
| **Antigravity** | Rảnh. T-EN45 Phần A xong (Claude kiểm quyền 11 ảnh + phim, ghi `sources.md` 12/12) | `docs/tasks/T-EN45-antigravity-ep04-hook.md` | Gemini có lại 13/12 10:30; Claude/GPT 9% tuần đến 18/12 |
| **Claude Code** | Tập 4: render nháp v1 (8:21, máy soát 0 lỗi), B7 đạt có điều kiện (0 P0, 2 P1 đứng hình). Đã sửa 2 P1 + phụ đề che nguồn ở S44, ghép thành **v2** (`out/en-ep04/en-ep04-v2.mp4`). Gói đăng nháp `publish.md`. Thumbnail chưa làm | `docs/reviews/T-EN48-v1-cut-review.md` | Chờ anh Tuấn xem v2 (B9). Ổ đĩa 17 GB; iCloud từng đẩy file lên mây làm render treo. Dọn ~30 GB bản đóng gói tạm: chờ anh Tuấn cho |
| **Anh Tuấn** | (Tùy) nghe giọng tập 4 `out/ep04-narration.mp3`. Duyệt tập 2 **v6** (T-EN38 bỏ câu hứa Ponzi) thay v5. **Tập 3 v3 đã duyệt 10/12**, đăng 18/12 theo `research/en-01/ep03-brinkley/publish.md` với thumbnail C2 (`out/brand/Thumb-EP03-C2.png`, đã duyệt). **Short 1, Short 2 (v3) đã đăng** (Short 2 21:47 11/12; số liệu 12 giờ trong `docs/learnings.md`). Gửi ảnh đường giữ chân Short 2 khoảng 14/12. **Thay thumbnail tập 1 sang V2 trong Studio** (`out/brand/Thumb-EP01-V2.png`), ghi lại giờ đổi. Gửi số liệu tập 1 sau khi đổi V2 vài ngày. Đăng tập 2 **v6** 13/12 theo `research/en-01/ep02-snake-oil/publish.md`, thumbnail **C3** (`out/brand/Thumb-EP02-C3.png`, duyệt 10/12). (Tùy) quay video 6 giây mở tính năng nâng cao (A/B thumbnail); sao lưu `out/en-ep01/en-ep01-v5c.mp4`, `out/en-ep02/en-ep02-v6.mp4` + phim `public/en-ep01/film/`, `public/en-ep02/film/` lên Drive; (tùy) tải tay LoC/Chronicling America (T-EN07, T-EN09); dọn project cũ; nhạc nền | `research/en-01/ep02-snake-oil/publish.md` | Đang làm |

## Giọng và chi phí (chốt 02–03/12/2026)

- **Giọng kênh:** ElevenLabs **George** `JBFqnCBsd6RMkjVDRZzb`, `eleven_multilingual_v2`, speed 1.0.
- **Từ tập 2 đọc qua nov.ai.vn** (`scripts/novai_narrate.py`, key `NOVAI_API_KEY` trong `.env`): khoảng 2,5đ/ký tự, khoảng 25–30 nghìn đ/tập. Mốc từng chữ căn offline bằng MMS_FA (lệch trung bình 20 ms, T-EN14). Số dư **2.100đ** (06/12, sau đọc lại mở đầu tập 2 chi 1.316đ; cần nạp trước tập 3). Không nâng gói ElevenLabs. `elevenlabs_narrate.py` là phương án dự phòng. **10/12/2026:** tập 3 đọc bằng ElevenLabs theo lời anh Tuấn (dùng credit có sẵn trước): 9.681 ký tự chỉ trừ 3.875 credit; còn **11.320 credit**; tập 4 (11/12) trừ 3.083, Studio báo đã dùng 31.833/40.000.
- Chạy `--go` chỉ theo task đã giao. Hỏi anh Tuấn trước nếu vượt trần ghi trong task.

## Bàn giao phiên (03/12/2026)

- **Bài học tập 1** (3 vòng cut-review): mở xem thu nhỏ **mọi ảnh** trước khi đưa vào shotlist (ảnh Broad St hiện đại lọt vào); trong task dựng bắt Anti tự soát khoảng trống ≤ 4 s và số/chữ không hiện trước lời **ngay từ vòng đầu**.
- **Phụ đề:** dùng `scripts/make_srt.py <timing.json> <out.srt>` (chữ có dấu câu, mốc theo `words`).
- **Gói đăng mỗi tập:** mẫu `research/en-01/ep01-miller/publish.md`. Mô tả kênh + từ khóa: `docs/BRAND.md` mục 8.
- **Không "nuôi kênh"** bằng tương tác giả. Nhịp 5 ngày/tập: làm B0–B2 tập sau trong lúc Anti dựng tập trước.

## Trạng thái tập

Bước theo `docs/WORKFLOW.md` (B0 brief … B10 đóng gói). Kênh YouTube đã tạo (anh Tuấn đang setup). **Lịch đăng (chốt 11/12): 5 ngày/tập, 21:00:** tập 2 13/12, tập 3 18/12, tập 4 23/12, tập 5 28/12; chưa đạt thì lùi. Bối cảnh kênh: `docs/CHANNEL.md`.

| Tập | Chủ đề | Thư mục | Bước | Ghi chú |
|---|---|---|---|---|
| 1 | 520% Miller, "The Ponzi Scheme Before Ponzi" | `research/en-01/ep01-miller/` | ✅ Đã đăng 05–06/12. CTR 0,6 % với N3 → đổi thumbnail V2 (06/12) | Giọng George, 12:38. Cut-review v5c đạt (`docs/reviews/T-EN16-…`); P2 còn lại sửa trong T-EN17 |
| 2 | Snake oil (Clark Stanley), "The Real Snake Oil Salesman" | `research/en-01/ep02-snake-oil/` | B10: **v5 đạt cut-review** (07/12; mở đầu mới đạt luật 30 s, 10:24); thumbnail V1; `publish.md` trỏ v5 → anh Tuấn duyệt + đăng 13/12 | 2 P2 tùy chọn: S61 7:38 nền trống 2,7 s; S41 4:44 trang báo nhỏ |
| 3 | **Brinkley** (bác sĩ tuyến dê, KFKB), đổi từ Ponzi 09/12 | `research/en-01/ep03-brinkley/` | **Tiêu đề A chốt 09/12.** B3 xong 10/12: `fact-check.md`, `script-en.md` v1 (1.730 từ, ~11 phút, 30 s đầu 0 LỖI) → B4 xong 10/12: giọng ElevenLabs `public/en-ep03-brinkley/vo/` (10:33, 90 câu). B5 xong: `shotlist.md` (78 cảnh). T-EN39 xong, hook đạt có điều kiện. T-EN40 xong: v1 10:35, cut-review chưa đạt (2 P0, 13 P1) → v2 hết lỗi cũ, còn 1 P0 (ảnh 1948 ghi nhầm 1920s) + 2 P1 → T-EN42: v3 sửa hết, Claude xem 28 khung đạt, **anh Tuấn duyệt v3 10/12** → B10: `publish.md` xong, thumbnail **C2** đã duyệt; chờ đăng. P2 còn lại: khung mở đầu là bản đồ, hơi êm. Chờ anh Tuấn nghe 4:43 (Fishbein) xem có đọc lại S43.  Radar 09/12: tín hiệu mạnh nhất là đài biên giới (XERF 275 nghìn view), riêng Brinkley yếu. Ponzi dời lại, hồ sơ ở `research/en-01/ep01-ponzi/` (clip AI minh họa `public/en-ep03/ai-clips/` dùng được cho Short/ tập sau; hết hạn credit 24/12) |
| 4 | **Nhà Sears bán qua catalog**, "Why Sears Took Back Houses It Sold by Mail" (chốt 11/12, thay "Send a Dime") | `research/en-01/ep04-sears-homes/` | B4 giọng xong 11/12 (8:21, 3.083 credit), B5 shotlist xong → B6a/B7a hook v2 đạt 11/12 (T-EN46) → B6c khung cả tập đạt (T-EN47) | Đăng 23/12. Tiêu đề giữ: báo cáo Sears ghi 1.081 căn lấy lại |
| 5 | Florida land boom | `research/en-01/pilot-kokoro/` | Pilot 2 phút | Bản mẫu dựng |

## Nhật ký gần nhất

- **11/12/2026:** anh Tuấn chốt đề tập 4 (nhà Sears) và nhịp **5 ngày/tập**; giao T-EN44.
- **11/12/2026:** Short 2 dựng lại (v3, 36 s): mở bằng phim 1904 người chạy + chữ "HIS LAWYER SAID: RUN.", thêm đoạn án tù, kết bằng câu hỏi nối vòng. Mã `src/shorts/EnEp01Short2v3.tsx`. Chờ anh Tuấn duyệt.
- **10/12/2026:** lập sổ tay YouTube `docs/so-tay-youtube.md` (xử lý 0–1 view). Kết luận: để yên tập 1, dồn sức tập 2–3.
- **10/12/2026:** anh Tuấn duyệt xóa file thừa: bản dựng cũ (chỉ còn tập 1 v5c, tập 2 v6, tập 3 v3, Shorts v2), rác Remotion trong thư mục tạm, giọng thử. Ổ trống 17 → 40 GB.
- **10/12/2026:** anh Tuấn đề nghị soát khung trước khi render → thêm cổng B6b/B6c (`docs/WORKFLOW.md` mục 2e), `en_stills.mjs` xuất 3 khung/câu. Áp dụng từ lượt render sau T-EN42.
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
