# Báo cáo T-EN14 (Antigravity)

- **Kết quả:** Xong
- **Thời gian máy:** ~23 phút (gồm ~15 phút chờ hàng đợi SV21 cho 8 câu + tải model MMS_FA 1,18 GB)

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `scripts/novai_narrate.py` | Có | Cùng CLI & định dạng `timing.json` với `elevenlabs_narrate.py`, căn chữ offline bằng `torchaudio` MMS_FA |
| `.env.example` | Có | Đã có sẵn dòng `NOVAI_API_KEY=` |
| `docs/reviews/T-EN14-novai-trial.md` | Có | Đủ 5 mục: điều khoản, giá thật, so sánh giọng, độ khớp mốc chữ, kết luận & rủi ro |

## Số đo

- Số dư nov.ai.vn đầu (`GET /api/account/credits`): **`34.909đ`**
- Số dư nov.ai.vn cuối: **`33.267đ`**
- **Tổng tiền đã dùng:** **`1.642đ`** (≤ trần `2.000đ`, chính xác `~2,51đ/ký tự` — không phải 4đ/lượt cố định)
- Thư viện alignment: `torchaudio==2.11.1` (`MMS_FA`), cài vào `~/.kokoro-venv`, chạy offline miễn phí
- **Độ khớp mốc thời gian (115 từ, MMS_FA vs ElevenLabs thật):** sai lệch trung bình **`20,3 ms`**, trung vị **`14,0 ms`**, lớn nhất **`179,0 ms`**

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| Tổng tiền nov.ai.vn ≤ 2.000đ | Đạt | Thực dùng 1.642đ |
| `timing.json` cùng định dạng `elevenlabs_narrate.py` | Đạt | Khớp 100% khóa `id,text,start,dur,words` |
| Không in/commit key, không đọc `.env`, không commit media | Đạt | Đọc key qua `studio_env.py` |

## Kết luận cho Claude

- **Dùng tốt cho tập 2 trở đi** (~25–30 nghìn đồng/tập thay vì nâng gói ElevenLabs Creator \$22/tháng), giọng George giống hệt 100%, mốc chữ lệch chỉ 20,3 ms. Lưu ý hàng đợi SV21 hơi chậm (~1,5–2 phút/lượt nếu chạy tuần tự; nên thêm đa luồng 4–6 worker khi chạy cả tập).

## Lệch so với task

- Chỉ chạy cách (a) 8 câu riêng lẻ (`1.642đ`), không chạy thêm cách (b) gộp 8 câu (`1.654đ`) để không vượt trần `2.000đ`.
