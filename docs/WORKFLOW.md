# Quy trình kênh "Sold to the Crowd"

Áp dụng từ 01/12/2026. Mục tiêu: **Claude Code lên phương án và gác cổng, Antigravity thực thi.** Quota Claude Code có hạn, nên mọi việc tốn thời gian máy (tải, OCR, đọc giọng, dựng, render, đo) đều giao Antigravity.

## 1. Vai trò

| Ai | Làm | Không làm |
|---|---|---|
| **Anh Tuấn** | Chốt đề, duyệt kịch bản VI, duyệt trần chi phí (ElevenLabs), xem bản dựng cuối, đăng YouTube, tải nhạc có giấy phép | — |
| **Claude Code** (lên phương án) | Brief tập, kịch bản VI/EN, shotlist (phương án dựng), viết task cho Antigravity, gọi `fact-checker` và `cut-reviewer`, đọc báo cáo, ra danh sách sửa, tiêu đề/mô tả YouTube, commit tài liệu | Tải tư liệu hàng loạt, OCR, đọc giọng, dựng cả tập, render, chuẩn hóa âm lượng |
| **Antigravity** (thực thi) | Tải tư liệu và ghi sổ nguồn, OCR tọa độ, đọc giọng, dựng code theo shotlist + skill, still/contact sheet, render, âm lượng, `.srt`, bản điện thoại, tự soát, sửa theo danh sách, thumbnail | Tự đổi kịch bản, tự đổi giọng, gọi dịch vụ trả phí khi chưa duyệt, tự chấm "đạt" |

Người làm không tự chấm bài: bản dựng qua `cut-reviewer`, dữ kiện qua `fact-checker`.

## 2. Các bước của một tập

Mỗi tập một thư mục `research/en-01/epNN-<slug>/`. Mỗi bước sinh ra đúng một file đầu ra, bước sau chỉ đọc file đó.

| Bước | Ai | Đầu vào | Đầu ra | Cổng |
|---|---|---|---|---|
| **B0 Brief** | Claude | `ep-lineup`, radar (mục 2b), `docs/so-khac-biet.md`, `docs/learnings.md` | `brief.md` (mẫu `docs/templates/brief.md`): **2 tiêu đề + ý thumbnail + 3–5 video vượt trội cùng đề + khuôn khác tập trước** | ⛔ Anh chốt đề **và tiêu đề/ý thumbnail** |
| **B1 Tư liệu** | Anti | `brief.md` | `public/epNN/raw/`, `public/epNN/film/`, `sources.md`, `notes.md` (trích dẫn có trang), `ocr/`, `refs.md` (video/tài liệu tham khảo), `public/epNN/contact-sheet-raw.jpg` | Claude soát độ phủ (mục 2a) |
| **B2 Kịch bản** | Claude | `notes.md`, `brief.md` | `script-vi.md` + mục "Dữ kiện cần kiểm" + 2–3 câu hỏi mở (luật nội dung, `docs/CHANNEL.md`); mở đầu theo luật 30 giây (mục 2c); ghi dòng mới vào `docs/so-khac-biet.md` | ⛔ Anh duyệt VI |
| **B3 Kiểm + EN** | Claude (`fact-checker`) | `script-vi.md` | `fact-check.md`, `script-en.md`, `gaps.json`, `voice.txt` | Không còn mục Sai; `voice_lint --chi-30s` 0 LỖI (mục 2c) |
| **B4 Giọng** | Anti | `script-en.md` | `public/epNN/vo/` (`timing.json` có mốc từng chữ) | Giọng theo STATE |
| **B5 Shotlist** | Claude | `script-en.md`, `contact-sheet-raw.jpg`, `sources.md` | `shotlist.md` (mẫu `docs/templates/shotlist.md`) | 3 ngưỡng nhịp (mục 2c) |
| **B6a Dựng 60 s đầu** | Anti | `shotlist.md`, skill dựng | `out/epNN/epNN-hook-vK.mp4` (cold open + ~10 s vào phần 1), `soat/` của đoạn đó, báo cáo ngắn | Tự soát + `soat.mjs` |
| **B7a Soát hook** | Claude (`cut-reviewer`, nhẹ) | hook mp4 + `soat.md` + shotlist | `docs/reviews/<task>-hook-review.md` | 0 P0/P1 → mới dựng tiếp |
| **B6b Dựng code + ảnh khung** | Anti | `shotlist.md`, hook đã đạt | `src/episodes/EnEpNN*.tsx`, `out/epNN/khung-rK/` + tờ khung, bảng năm/quyền ảnh trong báo cáo. **Chưa render mp4** | Tự soát theo mục 2e |
| **B6c Soát khung** | Claude (`cut-reviewer`, chế độ khung) | tờ khung + code + `timing.json` | `docs/reviews/<task>-khung-rK-review.md` | ⛔ 0 P0/P1 → Claude ghi **"Được render"** vào task. Còn lỗi: Anti sửa code, xuất lại khung cảnh đã sửa |
| **B6 Render** | Anti | task có dòng "Được render" | `out/epNN/epNN-vK.mp4`, `-phone.mp4`, `.srt`, `sheet-vK-*.jpg`, `soat/soat.md`, báo cáo | `soat.mjs` |
| **B7 Soát** | Claude (`cut-reviewer`, nhẹ) | mp4 + `soat.md` + review khung | `docs/reviews/<task>-vK-cut-review.md`: chỉ soát thứ khung tĩnh không thấy (chuyển động, nhịp, tiếng, chỗ ghép) | 0 P0, 0 P1 |
| **B8 Sửa** | Anti | danh sách sửa của Claude | bản `vK+1` | Sửa cũng qua B6b–B6c trước khi render, chỉ render đoạn đổi rồi ghép |
| **B9 Duyệt** | Anh Tuấn | bản điện thoại | Đồng ý / sửa | ⛔ |
| **B10 Đóng gói** | Claude + Anti | `sources.md`, tiêu đề/ý thumbnail đã chốt ở B0 | Claude: `publish.md` (tiêu đề, mô tả có nguồn, tag). Anti: 2–3 thumbnail từ tư liệu thật + tờ so cỡ nhỏ (`lam-thumbnail.mjs so`) | Anh đăng |
| **B11 Học (48 giờ, 7 ngày)** | Anh Tuấn + Claude | CSV xuất từ Studio | Dòng mới trong `docs/learnings.md`: số, tầng nghẽn, 1–2 điều đổi cho tập sau | Đọc ở B0 tập sau |

### 2a. Nghiên cứu sâu (anh Tuấn chốt 05/12/2026, áp dụng từ tập 3)

Nhịp 5 ngày/tập (từ 11/12/2026), nhưng vẫn ưu tiên kỹ hơn nhanh: chưa qua cổng soát thì lùi ngày đăng. Người xem hiểu rõ sự kiện thì ở lại lâu hơn.

- **B1 tìm rộng, không chỉ đủ dùng:**
  - Nguồn gốc: sách, **nhiều tờ báo** (ít nhất 3 tờ, nhiều ngày khác nhau), hồ sơ tòa / chính phủ, quảng cáo, thư từ.
  - **Phim về chính sự kiện:** newsreel, phim thời sự (LoC, NARA, Prelinger, Internet Archive). Không có thì tìm phim cùng nơi, cùng thời, ghi rõ "(illustrative)". Không dùng bản có watermark của hãng stock (Framepool, Getty, British Pathé…).
  - Ảnh nhân vật, nơi chốn, bản đồ, đồ vật (chai, vé, tiền, hợp đồng).
  - Nguồn thứ cấp để **hiểu** sự kiện: sách sử, bài học thuật, phim tài liệu, video YouTube khác về sự kiện. Mục đích là tìm góc kể, chi tiết bất ngờ, câu hỏi người xem hay thắc mắc. Ghi link vào `refs.md`, **không dùng hình hay lời của họ**.
- **Mức tối thiểu trước B2:** ≥ 30 tư liệu hình dùng được, ≥ 3 đoạn phim (ưu tiên đúng sự kiện), ≥ 3 loại nguồn gốc độc lập. Trong `notes.md` có mục "Chi tiết đắt": 5–10 chi tiết lạ, cụ thể, có nguồn, để dùng làm móc giữ chân.
- **Cổng mới:** trước khi viết kịch bản, Claude soát `notes.md` + `sources.md` + `refs.md`. Thiếu thì giao Anti tìm thêm (B1 lượt 2), không viết khi tư liệu còn mỏng.
- **Lịch:** bắt đầu B0 của tập sau ít nhất 10 ngày trước ngày đăng của chính nó.

### 2b. Chọn đề bằng radar (từ tập 4)

- Claude chạy (lệnh ngắn, đọc dữ liệu công khai): `cd ~/Downloads/youtube-machine && node tools/radar.mjs tuan --kenh crowd-ledger`. Từ hạt giống ở `channels/crowd-ledger/kenh/nghien-cuu/hat-giong.txt`.
- Lấy từ radar: video vượt trội ở kênh nhỏ, độ tràn, khuôn tiêu đề đang lên. Khuôn chỉ để học cấu trúc, không chép.
- Tiêu đề ứng viên đo bằng `node tools/so-lieu.mjs tieu-de "..."` (độ dài, trùng khuôn).

### 2c. Luật giữ chân đo bằng máy (anh Tuấn chốt 05/12/2026, từ tập 3)

- **30 giây đầu (B2, B3):** khoảng 75 từ đầu, mỗi câu < 15 từ, có ≥ 1 câu hỏi, không chào hỏi/giới thiệu kênh/xin đăng ký. Kiểm: `python3 scripts/script_to_voice.py <script-en.md>` rồi `node ~/Downloads/youtube-machine/.agents/skills/yt-07-script/scripts/voice_lint.mjs <voice.txt> --chi-30s`. Phải 0 LỖI.
- **Nhịp cảnh (B5):** 30 s đầu ≥ 6 lần đổi cảnh; ảnh tĩnh đứng > 3,5 s phải ghi `GIỮ` ở cột Ghi chú (có lý do: trang chữ cần đọc, khoảnh khắc lặng); tối đa 6 cảnh `GIỮ`; không cảnh nào > 20 s.
- **Soát máy (B6a, B6, B8):** Anti chạy `node ~/Downloads/youtube-machine/tools/soat.mjs <mp4> --ra out/epNN/soat-vK --loai dai`, đính số chính của `soat.md` vào báo cáo. cut-reviewer đọc `soat.md` thay vì tự đo lại; chỉ đo khi số đáng ngờ.
- **Chống lặp khuôn (B0, B2):** `docs/so-khac-biet.md` ghi khuôn mỗi tập (cách mở, cú lật, cách kết, đồ họa chủ lực). Tập mới phải khác tập liền trước ít nhất 2 cột.

### 2e. Soát khung trước khi render (anh Tuấn đề nghị 10/12/2026)

Render cả tập mất khoảng 45 phút, xuất khung tĩnh chỉ vài phút. Tập 3 phải render 3 lần vì lỗi mà khung tĩnh đã thấy được. Áp dụng cho **mọi** lượt render cả tập, kể cả bản sửa.

1. **Soát tư liệu, trước khi dựng code (Anti):** mở trang gốc của từng ảnh/phim sẽ dùng, so năm, địa điểm, quyền với nhãn. Mở tận mắt ảnh, bản đồ, khung đầu và cuối mỗi đoạn phim. Ghi bảng vào báo cáo; không mở được thì ghi "chưa kiểm".
2. **Xuất khung (Anti):** 3 khung mỗi câu đọc (vừa bắt đầu, giữa, sắp hết), cộng các mốc đánh dấu, số chạy, chuyển cảnh:
   ```bash
   node scripts/en_stills.mjs <compId> out/epNN/khung-r1 0.4 "lines:public/epNN/vo/timing.json+12.4,88.0"
   python3 scripts/en_sheet.py out/epNN/khung-r1 out/epNN/sheet-khung-r1 5 320
   ```
   Mỗi vòng một thư mục mới (`khung-r2`…), vòng sau chỉ xuất các cảnh đã sửa. Có phụ đề cháy trong khung.
3. **Anti tự soát tờ khung rồi Claude soát (B6c):** sự thật, nguồn, nhãn; chữ hiện trước lời (khung đầu câu); chữ sai nghĩa với ảnh; chữ đè mặt/phụ đề; tô lệch chữ; ảnh lặp, mờ, lọt thứ lạ; đọc được cỡ điện thoại. Khoảng không có sự kiện hình > 4 s thì tính từ `cue()` trong code và `timing.json`.
4. **Cảnh có chuyển động mới:** render riêng đoạn đó (`npx remotion render <id> <out>.mp4 --frames=a-b --scale=0.5`), không render cả tập.
5. **Cổng:** chưa có dòng "Được render" của Claude thì không render cả tập.

### 2d. Công cụ YouTube Machine

Bản mua dùng riêng, giấy phép cấm đăng lại → **không chép file của họ vào repo này**. Gọi thẳng từ `~/Downloads/youtube-machine/`; dữ liệu kênh của họ nằm ở `channels/crowd-ledger/` (không lên git). Lệnh dùng `channels/...` tương đối nên `radar`, `so-lieu`, `nhap-studio` phải chạy với `cd ~/Downloads/youtube-machine`.

Ghép bước để đỡ vòng qua lại: B4 và B5 chạy song song; B6a chỉ bắt đầu khi có cả hai; B6b chỉ sau khi hook đạt B7a; B6 chỉ sau khi khung đạt B6c (mục 2e).

## 3. Giao việc

- **Câu giao việc:** "Làm việc tiếp theo của em trong docs/STATE.md."
- **Claude giao thẳng cho Antigravity** (từ 06/12/2026) bằng CLI, chạy nền, log vào `out/agy-logs/` (không commit):
  ```bash
  ~/.gemini/bin/agy -p "Làm việc tiếp theo của em trong docs/STATE.md. Trần chi phí theo task; không chạy lệnh trả phí (--go), không đọc/sửa .env, không commit media." > out/agy-logs/T-ENxx.log 2>&1
  ```
  Xong thì Claude đọc báo cáo + log, soát, giao vòng sau. Anh Tuấn không phải chuyển lời. Không thêm `--mode auto` (tài khoản không có, CLI tự về chế độ mặc định và vẫn chạy đủ, T-EN28 thử 06/12). Không dùng `--dangerously-skip-permissions`. Xem lại lượt chạy: `agy conversations list`, `agy -r <id>` (không hiện trong app Antigravity). Hạn mức: `agy usage`.
- Anh Tuấn vẫn có thể tự mở app Antigravity và nói câu giao việc như cũ; không giao cùng một task hai đường một lúc.
- **Claude** kết thúc mỗi lượt bằng: viết task cho Antigravity (mẫu `docs/templates/task.md`, tối đa 1 trang), cập nhật dòng của Antigravity trong STATE, commit + push.
- **Antigravity** kết thúc mỗi task bằng: báo cáo (mẫu `docs/templates/report.md`, tối đa 40 dòng), cập nhật STATE, commit + push (không media).
- Mã task tăng dần: `T-EN06`, `T-EN07`… Tên file `docs/tasks/T-ENxx-<agent>-<việc>.md`, báo cáo `docs/reports/T-ENxx-<agent>-report.md`.
- Làm thẳng trên `main`, mỗi task ít commit, tiêu đề commit có mã task. Không commit media (`.gitignore` đã chặn).

## 4. Luật tiết kiệm context và token

**Claude Code**
1. Mỗi phiên chỉ đọc `docs/STATE.md`, rồi đúng file task/báo cáo mà STATE trỏ tới. README, skill dựng, review cũ chỉ đọc khi việc cần.
2. Không đọc nguồn gốc dài (sách, báo, OCR). Antigravity rút ra `notes.md`; Claude viết kịch bản từ đó.
3. Ảnh: chỉ xem contact sheet thu nhỏ (rộng ≤ 1600 px). Khung đơn chỉ khi soi lỗi P0/P1.
4. Không chạy lệnh dài (render, npm install). Chỉ chạy `npx tsc --noEmit -p .` khi chính Claude sửa code.
5. Subagent cũng tốn quota: gọi `fact-checker` một lần mỗi kịch bản, `cut-reviewer` một lần cho khung (B6c, soát kỹ) và một lần cho mp4 (B7, nhẹ). Đưa đường dẫn và tiêu chí, không đưa ý định người làm.
6. Gộp sửa: một danh sách sửa cho mỗi bản, Antigravity sửa hết trong một lượt. P2 gom lại báo anh Tuấn một lần.
7. Báo cáo cho anh Tuấn ngắn: kết quả, việc của anh, một câu hỏi nếu cần.

**Antigravity**
1. Báo cáo theo mẫu, có số đo, không dán log. Log để trong `out/` (không commit).
2. Contact sheet cho Claude: `node scripts/en_stills.mjs` + `python3 scripts/en_sheet.py`, mỗi tờ ≤ 1600 px.
3. Gặp chỗ kịch bản/shotlist không làm được: ghi vào báo cáo mục "Cần Claude quyết", không tự đổi.

**Chung**
- STATE ngắn (≤ 60 dòng): bảng việc đang giao, trạng thái tập, quyết định đang treo. Nhật ký dài chuyển sang `docs/LOG.md`.
- Tài liệu hết hiệu lực chuyển vào `docs/archive/`, không xóa.
- Bối cảnh kênh (concept, định dạng, giọng) nằm một chỗ: `docs/CHANNEL.md`.

## 5. Chi phí

- Mặc định 0đ: tư liệu public domain, giọng Kokoro, không ảnh/video AI.
- ElevenLabs: chỉ chạy `scripts/elevenlabs_narrate.py --go` khi anh Tuấn duyệt hạn mức trong task. Luôn chạy bản đếm (không `--go`) trước và ghi số ký tự vào báo cáo.

## 6. Tài liệu chuẩn

| File | Dùng khi |
|---|---|
| `docs/STATE.md` | Mọi phiên, đọc đầu tiên |
| `docs/CHANNEL.md` | Viết brief, kịch bản, tiêu đề |
| `.agents/skills/style-archival-crowd-doc/SKILL.md` | Antigravity dựng; Claude viết shotlist |
| `README.md` | Lệnh render, lưu ý kỹ thuật |
| `docs/templates/` | Mẫu brief, shotlist, task, báo cáo |
| `docs/learnings.md` | B0 mỗi tập, sau mỗi lần có số liệu |
| `docs/so-khac-biet.md` | B0, B2 |
| `docs/so-tay-youtube.md` | B0, B10, khi video ít view |
