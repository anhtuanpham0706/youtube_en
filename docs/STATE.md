# STATE: Sold to the Crowd

Cập nhật: 01/12/2026. Mỗi agent làm xong việc thì cập nhật file này.

## Việc đang giao

Câu giao việc: "Làm việc tiếp theo của em trong docs/STATE.md."

| Agent | Việc tiếp theo | File task | Trạng thái |
|---|---|---|---|
| **Antigravity** | Render tập 1 bản v4 | `docs/tasks/T-EN05-antigravity-render-ep01-v4.md` | **Giao 01/12, làm ngay** |
| **Claude Code** | Sau khi có v4: gửi `cut-reviewer`, sửa đến khi còn 0 P0/0 P1, viết báo cáo T-EN04, gửi anh Tuấn duyệt | `docs/tasks/T-EN04-claude-code-ep01-miller.md` | Chờ T-EN05 |
| **Anh Tuấn** | Dọn project cũ (bước 2 trong `docs/MOVE-CHECKLIST.md`); chọn giọng ElevenLabs cho kênh (Voice ID); tải nhạc nền có giấy phép | — | Đang làm |

## Quyết định đang treo: giọng của kênh

- **Một giọng cho cả kênh.** Hiện là Kokoro `af_heart`. Anh Tuấn định chuyển sang ElevenLabs, chưa chọn giọng.
- **Đã sẵn sàng:** key ElevenLabs trong `.env` (gói Starter, đã dùng 16.509/40.000 credit ngày 01/12), script `scripts/elevenlabs_narrate.py` (xem README). Chỉ chạy `--go` khi anh Tuấn duyệt.
- **Ảnh hưởng tập 1:** v4 vẫn render bằng Kokoro để soát hình. Nếu chốt ElevenLabs, trước khi đăng phải đọc lại tập 1 (khoảng 12.100 credit), dựng lại theo `timing.json` mới, kiểm lại mọi `cue()` và chạy lại `cut-reviewer`.

## Trạng thái kênh

- **Concept:** đám đông bị cuốn theo: cơn sốt tiền bạc, lừa đảo, MLM (khoảng 60%) và quảng cáo xưa (khoảng 40%). Chỉ dùng tư liệu public domain thật, giọng Kokoro `af_heart`. Xem `docs/en-channel-concept.md`.
- **Kênh YouTube:** chưa tạo, chưa đăng gì.
- **Lịch tập:** xem `research/en-01/ep-lineup-4.md`.

| Tập | Chủ đề | Trạng thái |
|---|---|---|
| 1 | 520% Miller, "The Ponzi Scheme Before Ponzi" | Đã dựng v3. v4 đã sửa trong code, chờ render |
| 2 | Snake oil (Clark Stanley) | Chưa làm kịch bản |
| 3 | Ponzi | Có hồ sơ: `research/en-01/ep01-ponzi/` |
| 4 | "Send a Dime" (chain letter) | Chưa làm |
| 5 | Florida land boom (pilot EN02) | Có bản pilot |

## Nhật ký

- **01/12/2026 (tối):** chuyển project xong, media đã sao lưu lên Drive `Youtube Chanel En`. Sửa đường dẫn cũ trong tài liệu. Thêm sẵn ElevenLabs (script, `.env.example`), key đã kiểm. Giao T-EN05 cho Antigravity.
- **01/12/2026:** tách khỏi repo "Build Youtube Chanel" sang repo riêng. Dừng ở v3 của tập 1 do hết hạn mức tuần của Claude Code. Từ nay render giao Antigravity.
