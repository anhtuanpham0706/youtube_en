# T-EN14: Thử đọc giọng George qua API nov.ai.vn (thay nâng gói ElevenLabs)

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code (anh Tuấn gợi ý dịch vụ) · **Làm sau T-EN13**
- **Trần chi phí:** nov.ai.vn tối đa **2.000đ** cho cả task (bảng giá đọc ngày 02/12: gói `elevenlabs` khoảng 4đ/lượt). Không gọi ElevenLabs trực tiếp. Không đọc/sửa `.env`. Không commit media.

## Bối cảnh

Kênh dùng giọng ElevenLabs **George** `JBFqnCBsd6RMkjVDRZzb`, model `eleven_multilingual_v2`, speed 1.0. Pipeline hiện tại (`scripts/elevenlabs_narrate.py`) đọc từng câu và lấy **mốc thời gian từng chữ** từ ElevenLabs. Code dựng phim cần các mốc này (`timing.json`, hàm `cue()` trong `src/episodes/EnEp01Miller.tsx`). nov.ai.vn bán lại ElevenLabs rẻ hơn nhiều, nhưng API của họ **không trả mốc thời gian từng chữ** (chỉ có file mp3; gói `elevenlabs-v4` có tùy chọn SRT). Task này kiểm xem dùng được thay cho việc nâng gói ElevenLabs hay không. Tập 1 vẫn đọc bằng ElevenLabs trực tiếp như kế hoạch.

Tài liệu: https://nov.ai.vn/api-docs và trang model `.../api-docs/models/elevenlabs`. Tóm tắt đã đọc:
- POST `https://nov.ai.vn/api/v1/generations`, header `X-API-Key`. Việc chạy bất đồng bộ: hỏi lại `GET /v1/generations/{id}` mỗi 5–10 s, file ở `output.files[].url`.
- `POST /v1/generations/estimate` báo giá mà không tính tiền.
- Gói `elevenlabs` (server `sv21`) nhận các tham số `prompt` (≤ 40.000 ký tự), `p_voice_id`, `p_model_id` (có `eleven_multilingual_v2`), `p_stability`, `p_similarity_boost`, `p_style`, `p_speed`, `p_language_code`.

## Điều kiện

Anh Tuấn tự tạo API key ở nov.ai.vn và tự thêm dòng `NOVAI_API_KEY=` vào `.env`; Anti không đọc `.env`. Thêm dòng mẫu `NOVAI_API_KEY=` vào `.env.example`. Đọc key qua `scripts/studio_env.py` như script ElevenLabs. Không bao giờ in key.

## Việc

1. **Điều khoản:** đọc https://nov.ai.vn/p/dieu-khoan và `/p/chinh-sach-noi-dung-ai`. Kết luận: có được dùng âm thanh tạo ra cho kênh YouTube bật kiếm tiền không? Có giữ hoặc dùng lại văn bản mình gửi không? Trích ≤ 40 chữ.
2. **Kiểm George, không tốn tiền:** gọi `estimate` với `p_voice_id=JBFqnCBsd6RMkjVDRZzb`, `p_model_id=eleven_multilingual_v2`, `p_language_code=en`, stability 50, similarity 75, style 0, speed 1. Ghi giá báo về, và ghi giá có phụ thuộc độ dài văn bản không (thử 1 câu và 8 câu).
3. **Đọc mẫu:** đọc `research/en-01/voice-samples/sample.md` (S01–S08) theo 2 cách:
   - a) mỗi câu một lượt;
   - b) cả 8 câu trong một lượt.

   So với `public/voice-samples/listen/07-el-george.mp3` (T-EN12). Có cùng giọng không, có khác âm lượng hoặc chất lượng không, có vấp chữ không.
4. **Mốc thời gian từng chữ:** viết `scripts/novai_narrate.py`, cùng cách dùng và cùng đầu ra với `elevenlabs_narrate.py`:
   - chạy thử đếm ký tự, chỉ gọi API khi có `--go`;
   - lưu cache từng câu;
   - đọc khoảng nghỉ từ `gaps.json`;
   - ghi `narration.wav` và `timing.json` có `words[{w,t0,t1}]`.

   Mốc thời gian từng chữ tính trên máy bằng **forced alignment** (căn văn bản đã biết vào âm thanh), ví dụ `torchaudio` MMS_FA trong `~/.kokoro-venv`, hoặc cách khác chạy offline, miễn phí. Ghi rõ thư viện đã cài.
5. **Đo độ khớp:** chạy script mới cho S01–S08. So mốc thời gian từng chữ với mốc ElevenLabs thật: đọc 8 câu đó bằng `elevenlabs_narrate.py` thì tốn khoảng 650 credit. **Chỉ làm bước này nếu anh Tuấn ghi đồng ý trong STATE.** Nếu không, kiểm bằng tai, mở 10 chữ ngẫu nhiên xem có khớp không. Báo sai lệch trung bình và lớn nhất, đơn vị mili giây.

## Đầu ra

- `scripts/novai_narrate.py` (có docstring cách dùng như script ElevenLabs), dòng `NOVAI_API_KEY=` trong `.env.example`.
- `docs/reviews/T-EN14-novai-trial.md` gồm:
  - điều khoản;
  - giá thật đã trả;
  - so sánh giọng;
  - độ khớp mốc thời gian;
  - kết luận: dùng được cho tập 2 trở đi không, và còn rủi ro gì.
- Báo cáo `docs/reports/T-EN14-antigravity-report.md` theo `docs/templates/report.md` (≤ 40 dòng).

## Tự soát

- [ ] Tổng tiền nov.ai.vn ≤ 2.000đ, ghi số dư đầu/cuối (`GET /account/credits`)
- [ ] `timing.json` cùng định dạng với `elevenlabs_narrate.py` (cùng khóa `id,text,start,dur,words`)
- [ ] Không in hoặc commit key, không đọc `.env`, không commit media

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN14, chờ Claude", commit + push (không media).
