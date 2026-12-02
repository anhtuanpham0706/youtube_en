# Báo cáo T-EN12 (Antigravity)

- **Kết quả:** Xong
- **Thời gian máy:** ~4 phút

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `research/en-01/voice-samples/sample.md` | Có | Đúng 8 dòng S01–S08 tập 2 v3 (654 ký tự), không sửa chữ |
| `public/voice-samples/listen/01..11-*.mp3` | Có | 11 file MP3 (3 Kokoro + 8 ElevenLabs), đã chuẩn hóa −14 LUFS (không commit) |
| `docs/reviews/T-EN12-voice-samples.md` | Có | Bảng đánh giá 11 giọng đủ Voice ID + Top 3 đề xuất |

## Số đo

- ElevenLabs `--check` đầu: `16.509 / 40.000` credit (Starter)
- ElevenLabs `--check` cuối: `18.605 / 40.000` credit
- **Tổng credit đã dùng:** **2.096 credit** (`262 × 8` giọng, rất thấp dưới trần `6.000`; còn dư `21.395` credit)
- Số giọng mẫu: **8 ElevenLabs** (5 nam, 3 nữ; 5 US, 3 UK; đều `premade` dùng thẳng qua API) + **3 Kokoro** (`af_heart`, `am_michael`, `bm_george`)

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| Tổng credit ≤ 6.000 | Đạt | Thực dùng 2.096 credit |
| 6–8 giọng ElevenLabs (≥ 2 nữ, ≥ 4 nam) + 3 Kokoro | Đạt | 5 nam + 3 nữ ElevenLabs; 1 nữ + 2 nam Kokoro |
| Đã tự nghe cả 11 file MP3 trong `listen/` | Đạt | Tất cả mở nghe rõ, không vấp chữ |
| Đủ Voice ID, không commit media, không đọc/sửa `.env` | Đạt | Đã kiểm `git status` |

## Quyết định của anh Tuấn (02/12/2026)

- **Đã chốt giọng chung của kênh:** **George** — ElevenLabs `premade`, Voice ID `JBFqnCBsd6RMkjVDRZzb` (`07-el-george.mp3`, UK nam, `eleven_multilingual_v2`, speed `1.0`).
- **Lý do anh Tuấn chọn:** trung hòa tốt hơn cho mọi đề tài của kênh (cả lừa đảo/tài chính lẫn quảng cáo xưa); Brian hơi già, nhiều khi không hợp toàn bộ khán giả.
- **Đề xuất bước tiếp cho Claude:** cập nhật `docs/CHANNEL.md` & `docs/STATE.md`, giao task B4 đọc giọng tập 2 bằng George (credit còn `21.395 / 40.000`, đủ đọc tập 2 ~5.000–12.000 credit).

## Lệch so với task

- Đoạn mẫu S01–S08 bản v3 không có chữ "Abilene" (nằm ở S11) nên chỉ kiểm trực tiếp "Clark Stanley", "eighteen ninety-three", "Everything except snake." và S08.
