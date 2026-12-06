# Báo cáo T-EN32a (Antigravity)

- **Kết quả:** Xong — Đọc lại mở đầu PA2 (1.316đ), sửa đủ 6 dòng nhóm 1, cắt gọn kết, tăng tương phản Thumbnail V1, dựng 60 s đầu v4 (chưa render cả tập).
- **Thời gian máy:** ~18 phút (render 60 s đầu: 4 phút 49 s/lượt; TTS + căn chữ: 45 s).

## Chi phí, kịch bản & đoạn kết
- **nov.ai:** số dư **3.416đ → 2.100đ**, trừ **1.316đ** (≤ 1.500đ; 6 câu mới / 524 ký tự; chạy `--go` 1 lần). S05–S06 gộp vào mã `S06` (bỏ mã `S05`) để giữ nguyên `S07–S85` và `gaps.json`; diff `timing.json` mới xác nhận 0 câu từ S09 trở đi đổi lời (dịch `-7,14 s`).
- **`voice_lint --chi-30s`:** **0 LỖI, 0 NÊN XEM** (75 từ, 11 câu; câu ≥15 từ: 0; chào hỏi: 0; có câu hỏi: có).
- **Cắt gọn đoạn kết (`[CẮT v4]` trong `script-en.md`):** bỏ nguyên câu **`S77`** (8,22 s, nhắc lại mốc 1893–1915) và **`S81`** (7,43 s, lặp ý Phần 2); giữ S84 (`NEXT TIME`) và S85 (câu hỏi cuối). Đoạn kết giảm từ 58,1 s xuống **41,5 s**; **độ dài cả tập ước tính: 10:16** (615,80 s / 18.474 khung; đã cập nhật mốc chương `publish.md`).

## Bảng 6 dòng Nhóm 1 (đã sửa trong `EnEp02SnakeOil.tsx`, `EnEp02Parts.tsx`, `cards.tsx`, `shotlist.md`)
| # | Hạng mục T-EN31 | Đã sửa |
|---|---|---|
| 1 | 4 khung đen (S28, S75, S84, S85) + 2 P2 T-EN23 | Thêm `bgSrc`+`bgTag` cho 3 `QuestionCard`, `EpEndCard` và 4 `ChapterCard`; thêm prop tùy chọn `driftTo` (`EpEndCard` ep2 `1.05`, giữ mặc định `1.03` cho ep1); đổi chú thích S84 thành `"Miller's 520%, 1899"` |
| 2 | Cảnh 58 (`LawTimeline` 28,6 s) | Tách 4 cảnh ≤ 9 s: S61 `DualQuote` (1906 contents vs 1911 cures), S62 `SherleyCard` (cận mốc 1912), S63a `ExcerptPopout` `nj_false`, S63b `doc()` `nj_title` |
| 3 | Mở đầu 30 s (`0:00–0:30`) | Dựng lại 13 nhịp theo PA2: **12 lần đổi cảnh** trong code (`0..16 s` max **3,46 s**); `S01b` `Clipping` NJ 4944; `S06a` `ExcerptPopout` `nj_title` |
| 4 | 3 trang phẳng `gaf4/5/6` (S38–S42) | Đổi sang `ExcerptPopout` (`gaf4_test`, `gaf4_osh`, `gaf5_good`, `gaf6_prom`) xen `Clipping` trên `Desk` + `Print` báo thời kỳ (`pa99` illustrative) |
| 5 | Trang `doc()` sát 20 s (S48–S49, S71–S72) | S48 tách `Clipping` + `doc()` Box/Stamp, S49 `ExcerptPopout` `gaf6_void`; S71a `doc()` khởi tố + S71b–S72 `DualQuote` (lời hứa nhãn vs `"when, in truth and in fact, it was not."`) |
| 6 | Ảnh tĩnh > 7 s & trần `GIỮ` | S09b–S10 đổi sang `DossierCard` (Stanley); S18b chèn `FramedFilm` đám đông; S16/S46b/S57/S58 tách nhiều góc cắt ≤ 3,5 s. Toàn tập còn đúng **5/6 cảnh tĩnh `GIỮ`** (ghi lý do trong `shotlist.md`), 0 cảnh > 20 s (max 15,18 s) |

## Số đo & Tự soát
- **Video 60 s đầu (`out/en-ep02/en-ep02-v4-first60.mp4`):** 1920×1080, 30 fps, 1:00, 118 MB · **-14,8 LUFS**, đỉnh **-1,4 dBTP**, LRA 2,7 LU · 0 mẫu clip, RMS từng câu S01–S12 đều (-16,5 đến -18,6 dB), 0 khoảng lặng > 1,5 s.
- **Nhịp cảnh 30 s đầu (`ffmpeg` scene detect):** **8 lần cắt** ở ngưỡng `0,30` (`3.47, 6.30, 7.93, 13.70, 17.93, 19.83, 25.43, 28.53 s`); **11 lần cắt** ở ngưỡng `0,18`.
- **`soat.mjs` (`out/en-ep02/soat-v4-first60/soat.md`):** đứng yên ≥6 s: **0** · khung đen: **0** · tiếng tắt ≥4 s: **0** · "Máy không thấy lỗi nào."
- **Thumbnail V1 (`out/brand/Thumb-EP02-V1.png`, `Thumb-EP02-V-compare.jpg`):** khử hạt halftone + tăng sáng/tương phản vùng mặt Clark Stanley; rõ mắt, ria, mũ cao bồi ở cả 320×180 và 168×94.
- **`npx tsc --noEmit -p .`:** sạch (0 lỗi) · **`npx remotion compositions src/index.ts`:** đủ 25 mục (`EN-EP02-SnakeOil` 18.474 khung).
- **Zero-diff Tập 1 (`en-ep01-v5c.mp4`, 5 khung 1200/4800/10500/18000/22400):** MAE **0,34%–1,42%** (khớp T-EN28, không đổi tập 1).

## Contact sheet cho Claude
- `out/en-ep02/sheet-v4-first60.jpg` (1588×1504 px, 1 s/khung 0:00–0:59); `out/brand/Thumb-EP02-V-compare.jpg` (1024×464 px); `out/en-ep02/spot-v4/sheet-spot.jpg` (1532×586 px, 5 khung điểm nhóm 1).

## Cần Claude quyết
1. Soát 60 s đầu v4 + Thumbnail V1 mới + 2 câu cắt đoạn kết (`S77`, `S81`) để giao **T-EN32b** render cả tập v4.

## Lệch so với task
- Không có.
