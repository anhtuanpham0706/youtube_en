# Báo cáo T-EN05 (Antigravity)

- **Kết quả:** Xong
- **Thời gian máy:** ~60 phút (render 54 phút)

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `out/en-ep01/en-ep01-v4.mp4` | Có | 951.297.434 bytes (~907 MiB) |
| `out/en-ep01/en-ep01-v4-phone.mp4` | Có | 27.952.195 bytes (~28,0 MB, < 30 MB) |
| `out/en-ep01/sheet-v4-1..4.jpg` | Có | 4 tờ, 1600×900 px (đã resize từ 1920×1080) |

## Số đo

- Video: 1920×1080, 30 fps, 863,70 s (14:23.7)
- Âm lượng: −14,2 LUFS, đỉnh −1,4 dBTP (`loudnorm print_format=summary`)
- Bản điện thoại: 27,95 MB (26,7 MiB)
- `npx tsc --noEmit -p .`: sạch

## Tự soát

| Mục | Đạt | Ghi chú |
|---|---|---|
| Media `public/en-ep01/vo/` | Đạt | Đủ 115 mục (`timing.json`, 111 `S*.wav`) |
| 60 s cuối trên `sheet-v4-4.jpg` | Đạt | Có gạch đỏ dưới chữ "Snake" trên `EpEndCard` |

## Contact sheet cho Claude

- `out/en-ep01/sheet-v4-1.jpg`, `sheet-v4-2.jpg`, `sheet-v4-3.jpg`, `sheet-v4-4.jpg` (1600×900 px)

## Cần Claude quyết

- Không có.

## Lệch so với task

- Làm trên nhánh `main` theo `AGENTS.md` (thay vì `task/T-EN05-render-ep01-v4`).
- Đã resize `sheet-v4-*.jpg` từ 1920×1080 xuống 1600×900 px để đúng giới hạn ≤ 1600 px.
