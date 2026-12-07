# Báo cáo T-EN33 (Antigravity)

- **Kết quả:** Xong (9/9 ảnh đạt soát chi tiết, đã cắt sạch logo về đúng tỉ lệ, chờ Claude soát)
- **Thời gian máy:** ~25 phút (tạo trên Flow qua trình duyệt theo yêu cầu anh Tuấn, 0đ, model Nano Banana 2.1, High thinking, tải 2K PNG)

## Đầu ra

- Bản gốc (`raw/`): `public/en-ep03/ai-clips/flow/raw/{C01,C02,C04,C05,C06,B01,B02,B03,B04}.png` (9 file, không sửa dấu ẩn/metadata)
- Bản sạch: `public/en-ep03/ai-clips/flow/{C01,C02,C04,C05,C06,B01,B02,B03,B04}.png` (9 file, cạnh dài 2432 px ≥ 1920 px, không phóng to giả)
- Contact sheet: `public/en-ep03/ai-clips/flow/contact-sheet.jpg` (1560×901 px, ≤ 1600 px)

## Bảng soát 9 ảnh

| Mã | Tỉ lệ | Gốc (px) | Bản sạch (px) | Prompt cuối | Soát | Lỗi còn lại |
|---|---|---|---|---|---|---|
| C01 | 9:16 | 1536×2752 | 1368×2432 | Nguyên mẫu `flow-prompts-dot1.md` | Đạt | Không; 5 ngón/tay tự nhiên, sạch logo |
| C02 | 9:16 | 1536×2752 | 1368×2432 | Nguyên mẫu `flow-prompts-dot1.md` | Đạt | Không; sạch logo, không chữ rác |
| C04 | 9:16 | 1536×2752 | 1368×2432 | Nguyên mẫu `flow-prompts-dot1.md` | Đạt | Không; crop `left=0` giữ nguyên đầu ngựa |
| C05 | 9:16 | 1536×2752 | 1368×2432 | Nguyên mẫu `flow-prompts-dot1.md` | Đạt | Không; đồng nhất phong cách `A12-first` |
| C06 | 9:16 | 1536×2752 | 1368×2432 | Nguyên mẫu `flow-prompts-dot1.md` | Đạt | Không; sạch logo, nền gỗ sắc nét |
| B01 | 16:9 | 2752×1536 | 2432×1368 | Nguyên mẫu `flow-prompts-dot1.md` | Đạt | Góc trên phải bìa sổ hơi sát mép sau cắt logo |
| B02 | 16:9 | 2752×1536 | 2432×1368 | Nguyên mẫu `flow-prompts-dot1.md` | Đạt | Không; đủ 5 ngón cầm bút tự nhiên |
| B03 | 16:9 | 2752×1536 | 2432×1368 | Nguyên mẫu `flow-prompts-dot1.md` | Đạt | Không; cắt sạch nhãn `AI` góc dưới phải |
| B04 | 16:9 | 2752×1536 | 2432×1368 | Nguyên mẫu `flow-prompts-dot1.md` | Đạt | Không; không mặt người thật, sạch logo |

## Tự soát chung

- Không chữ/số/chữ rác trên cả 9 ảnh; không viền; đúng kiểu khắc gỗ sepia như `public/en-ep03/ai-clips/A12-first.png`.
- Chi phí phát sinh: 0đ (không gọi Dreamina, không đọc `.env`).

## Cần Claude quyết

- Không có (nhờ Claude soát `contact-sheet.jpg` và các ảnh sạch trước khi dựng clip Dreamina; riêng `B01` nếu muốn lùi xa hơn để thấy hết góc trên phải bìa sổ có thể báo tạo lại).

## Lệch so với task

- Anh Tuấn yêu cầu Antigravity tự mở trình duyệt vào dự án Flow của anh (`flow.google.com/project/27277025-eb90-46d3-a6d5-0fa5eaeefba3`, đã tải sẵn `A12-first.png`) để tạo và tải trực tiếp thay vì anh thao tác tay; vẫn giữ 0đ, không gọi Dreamina.
