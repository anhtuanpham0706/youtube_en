# Ngữ cảnh nén — kênh tiếng Anh "Sold to the Crowd" (tới 01/12/2026)

Session mới: đọc file này sau `handoff/WORKFLOW.md` và `handoff/STATE.md`, rồi làm tiếp.
Nhánh hiện tại: `task/T-VN04-concept-survey`. **Chưa commit gì** của phần dưới đây.

## 1. Đã chốt

- **Concept:** anh Tuấn chọn gộp A + B (`research/en-01/R1_bao_cao.md` §8–9):
  - A, khoảng 60%: cơn sốt tiền bạc, bong bóng, lừa đảo, MLM.
  - B, khoảng 40%: quảng cáo và tiêu dùng xưa.
  - Định dạng: tư liệu thật public domain + kịch bản gốc + giọng AI. Không ảnh/video AI.
  - Tên tạm: Sold to the Crowd. Handle @SoldToTheCrowd còn trống. Tránh tên "The Pitch".
- **Nghiên cứu:**
  - `research/en-01/`: file Gemini trong `gemini/`, `CHECKLOG.md`, `6-matrix.md`, `kenh-can-theo-doi.md`.
  - `research/en-01/edit-reference.md`: phân tích storyboard 8 kênh.
- **T-EN02** (`handoff/tasks/T-EN02-claude-code-pilot-tupperware.md`, tập thử Tupperware 8–10 phút): **chưa duyệt trần**. Anh Tuấn bảo "Để sau", nên chưa làm.

## 2. Video thử 2 phút (Kokoro, cơn sốt đất Florida 1925)

- **Kịch bản:** `research/en-01/pilot-kokoro/script-en.md`, gồm 19 câu S01–S19.
- **Fact-check:** `research/en-01/pilot-kokoro/fact-check.md`.
  - 0 câu sai; đã sửa cách nói ở S05, S11, S13.
  - Không dùng ảnh tàu Prinz Valdemar.
  - Bằng chứng bảng số trên bản đồ: `evidence-map-table-loc2010592715.jpg`.
- **Giọng:**
  - Kokoro `af_heart`, venv `~/.kokoro-venv`.
  - Lệnh: `video-studio/scripts/kokoro_narrate.py`. Xuất `public/en02/vo/{narration.wav,timing.json}`; `timing.json` có mốc từng chữ.
- **Tư liệu:** `video-studio/public/en02/raw/`, 16 ảnh.
  - Ảnh homesite là CC BY 2.0 của "Richard": `homesite_1` = flickr.com/photos/rich701/10280380246, `homesite_3` = …/10280314504.
  - Còn lại là public domain: LoC, NOAA, bưu thiếp.
- **Composition:**

  | Bản | Composition | File code | Ghi chú |
  |---|---|---|---|
  | v1/v2 | `EN02-Pilot-Kokoro` | `src/episodes/EN02Pilot.tsx` | Chứa các đồ họa riêng: binder, biểu đồ dân số, dòng thời gian, thẻ nguồn |
  | v3–v5 | `EN02-Pilot-Kokoro-v3` | `src/episodes/EN02PilotV3.tsx` | Dùng thư viện en-fx; đây là bản mẫu |

- **Bản mới nhất:** `video-studio/out/en02/en02-kokoro-v5.mp4`, bản nén `-v5-small.mp4`. Dài 131 s, −14,1 LUFS.
- **Review** (`handoff/reviews/EN02-kokoro-pilot-*-cut-review.md`): v5 có 0 P0, 0 P1, 10 P2. Đạt để xem nội bộ, chưa đăng được.
- **P2 còn lại:**
  - chưa có nhạc nền có giấy phép;
  - chưa có `.srt`, số trong phụ đề viết bằng chữ;
  - nhãn "Coral Gables sales office" chưa qua fact-checker;
  - S12 và S15 dùng hình minh họa chung;
  - S13 gần đứng 4,6 s;
  - "Sept. 18, 1926" sát mép phải;
  - chưa ai nghe soát phát âm.

## 3. Skill dựng cho Antigravity

- **Skill:** `.agents/skills/style-archival-crowd-doc/SKILL.md`, đã đăng ký trong `AGENTS.md`.
- **Thư viện:** `video-studio/src/en-fx/`. Các file: `theme`, `camera`, `marks`, `desk`, `type`, `film`, `episode`. Có `makeWordClock` để hiện hình theo đúng chữ được đọc.
- **Script phụ:**
  - `scripts/make_en_sfx.py` → `public/en-fx/sfx/*.wav` (âm thanh tự tổng hợp);
  - `scripts/en_grid.py` (lưới tọa độ ảnh).
- **Lưu ý kỹ thuật:**
  - ffmpeg của Remotion cần `DYLD_LIBRARY_PATH` trỏ tới thư mục `node_modules/@remotion/compositor-darwin-arm64`.
  - Bản ffmpeg này không có `ebur128`; đo âm lượng bằng `loudnorm print_format=summary`.
  - Gửi qua điện thoại thì file phải dưới 30 MB, dùng `-b:v 1650k`.

## 4. Việc tiếp theo có thể làm (chờ anh Tuấn chọn)

1. Commit skill, thư viện en-fx, script và tài liệu lên nhánh riêng, ví dụ `task/T-EN03-edit-skill`. Không commit media.
2. Sửa nốt P2 của v5: nhạc nền (anh Tuấn tải nhạc có giấy phép), xuất `.srt`, fact-check nhãn.
3. Duyệt trần cho T-EN02 (ElevenLabs ≤10.000 credit), rồi làm tập thử 8–10 phút theo skill mới.

## 5. 4 tập đầu (01/12/2026)

- Đề xuất: `research/en-01/ep-lineup-4.md` (bản 2). Tập 1 = 520% Miller (`research/en-01/ep01-miller/research-outline.md`); Ponzi thành tập 3. Chờ anh Tuấn chốt rồi mới gửi `fact-checker` và viết lời EN.
