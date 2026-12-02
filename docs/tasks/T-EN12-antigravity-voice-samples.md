# T-EN12: Tạo giọng đọc mẫu để anh Tuấn chọn giọng kênh

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code (anh Tuấn yêu cầu) · **Bước:** trước B4 tập 2 (quyết định treo trong `docs/STATE.md`)
- **Trần chi phí:** ElevenLabs tối đa **6.000 credit** cho cả task (anh Tuấn đã đồng ý tạo giọng mẫu). Kokoro miễn phí. Không đọc/sửa `.env`. Không commit media.

## Bối cảnh

Kênh lịch sử tư liệu tiếng Anh, một giọng cho cả kênh, lời kể kiểu phim tài liệu (kể chuyện lừa đảo, quảng cáo xưa). Khán giả Mỹ/Anh 25–55. Giọng hiện tại: Kokoro `af_heart`. Credit còn khoảng 23.000/40.000 và phải giữ đủ cho việc đọc lại tập 1 (~12.100) nên **mỗi giọng chỉ đọc một đoạn ngắn**.

## Đoạn đọc mẫu

S01–S08 của `research/en-01/ep02-snake-oil/script-en.md` (đoạn mở đầu, khoảng 120 từ, ~700 ký tự). Chép đúng 8 dòng đó (giữ nguyên định dạng `Sxx | ...`) vào `research/en-01/voice-samples/sample.md`. Không sửa chữ.

## Việc

1. **Chọn 6–8 giọng ElevenLabs** trong Voice Library / giọng có sẵn. Tiêu chí:
   - Tiếng Anh giọng Mỹ (ưu tiên) hoặc Anh; trưởng thành, trầm ấm, rõ, nhịp kể chuyện; hợp phim tài liệu (không giọng quảng cáo, không giọng trẻ con, không giọng "kinh dị" quá đà).
   - Ít nhất 2 giọng nữ, ít nhất 4 giọng nam.
   - Không dùng giọng nhái người nổi tiếng. Ghi rõ giọng nào cần thêm vào "My Voices" mới dùng được qua API (nếu phải bấm thêm trên tài khoản thì làm, chỉ thêm giọng, không đổi cài đặt khác).
2. **Đếm trước:** `python3 -I scripts/elevenlabs_narrate.py research/en-01/voice-samples/sample.md <outdir>` (chạy thử, không tốn credit) để biết số ký tự; nhân số giọng phải ≤ 6.000. Nếu vượt thì bớt giọng.
3. **Đọc:** với mỗi giọng `python3 -I scripts/elevenlabs_narrate.py research/en-01/voice-samples/sample.md public/voice-samples/el-<tên>/ --voice <ID> --go` (model mặc định, tốc độ 1.0). Chạy `--check` đầu và cuối để ghi credit đã dùng.
4. **Kokoro (miễn phí):** đọc cùng đoạn bằng `~/.kokoro-venv/bin/python -I scripts/kokoro_narrate.py <sample.md> <outdir> <voice>` với `af_heart` (giọng hiện tại, làm mốc so sánh) và 2 giọng nam (gợi ý `am_michael`, `bm_george`) → `public/voice-samples/kokoro-<tên>/`.
5. **Gom để nghe:** chép mỗi `narration.wav` thành mp3 về một chỗ `public/voice-samples/listen/NN-<nguồn>-<tên>.mp3` (đánh số 01, 02… để anh nghe theo thứ tự). Không commit thư mục `public/voice-samples/`.
6. **Tự nghe và ghi nhận xét** từng giọng: đọc đúng "Abilene"/"Clark Stanley"/"eighteen ninety-three" không, câu "Everything except snake." có ngắt đủ không, có vấp/lạ chữ không.

## Đầu ra (bắt buộc đủ)

- `research/en-01/voice-samples/sample.md` (8 dòng mẫu).
- `docs/reviews/T-EN12-voice-samples.md`, bảng: `số | file nghe | nguồn | tên giọng | Voice ID | giới/giọng (US/UK) | thời lượng | credit | nhận xét | điểm 1–10 cho kênh`. Cuối bảng: top 3 đề xuất của Anti và lý do (1–2 câu mỗi giọng).
- Báo cáo `docs/reports/T-EN12-antigravity-report.md` theo `docs/templates/report.md` (≤ 40 dòng), ghi tổng credit đã dùng (đầu/cuối `--check`).

## Tự soát trước khi báo xong

- [ ] Tổng credit ≤ 6.000
- [ ] 6–8 giọng ElevenLabs (≥ 2 nữ, ≥ 4 nam) + 3 giọng Kokoro, cùng một đoạn mẫu
- [ ] Mọi file trong `public/voice-samples/listen/` mở nghe được
- [ ] Bảng có đủ Voice ID (để Claude điền vào task đọc giọng sau)
- [ ] Không commit media, không đọc/sửa `.env`

## Không làm

- Không đọc cả tập, không đổi `ELEVENLABS_VOICE_ID` trong `.env`, không nâng gói ElevenLabs. Chỗ không làm được ghi vào "Cần Claude quyết".

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN12, chờ anh Tuấn nghe chọn giọng", commit + push (không media).
