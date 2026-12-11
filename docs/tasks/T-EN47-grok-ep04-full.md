# T-EN47: tập 4, dựng code cảnh 14–62 (B6b)

- **Chủ:** Grok (`cursor-agent`) · **Giao:** 11/12/2026 bởi Claude Code, anh Tuấn duyệt
- **Trần chi phí:** 0đ. Không `--go`, không ảnh/video AI, không tải thêm. Không đọc/sửa `.env`. Không git commit/push, không xóa file, không sửa `docs/STATE.md`, không chạy `en_stills`/render (Claude làm). Lệnh bị chặn: không lách, ghi vào báo cáo.

## Đầu vào

`research/en-01/ep04-sears-homes/shotlist.md` (cảnh 14–62 + bảng đồ họa; luật đầu file), `script-en.md`, `fact-check.md`; giờ từng chữ `public/en-ep04-sears/vo/timing.json`. Code hook đã đạt: `src/episodes/EnEp04Sears.tsx`, `src/en-fx/HouseKey.tsx`. Bài học: `docs/reviews/T-EN46-*.md`.

**Các chỗ [MỚI] đã có tệp:** "Stop Paying Rent" = `cat/1930-catalog-stop-paying-rent`; trang 1918 "Good Will"/"trust you for the money" = `cat/1918-catalog-good-will`; phố Wall = `pe/1929-crowd-nyse`; hàng người = `pe/1931-chicago-soup-kitchen-line`; MetLife = `ph/1915-metlife-tower-madison-square`. **HOLC chưa có:** cảnh 54 dùng BETTER + thẻ chữ, không tìm thay.

## Chia hai lượt

- **Lượt A:** cảnh 14–38 (S14–S42), component KitBuild, LoanClock, RentReceipts. **Lượt B:** cảnh 39–62 (S43–S70), HouseGrid, PaperTrail, Flashlight; bỏ lọc `LINES` ở S13, kéo `LAST` hết S70 + ~3 s.
- Trong hook (cảnh 1–13) chỉ sửa: cảnh 11 thêm "1918" ở "eighteen". Không đổi gì khác.

## Luật dễ sai

1. Mở ảnh xem tọa độ thật trước khi tô/khoanh; hộp tô khớp chữ, không lấy lẹm dòng dưới. Chữ cần tô không tìm thấy trên ảnh: **không tô**, ghi vào báo cáo.
2. Chữ/số không hiện trước `cue()` của lời. Không khoảng > 4 s không có sự kiện hình. Không nền trống chờ ảnh vào (`at` âm cho `Print`).
3. Không đè phụ đề (đáy ~y > 930), không đè chữ khác. Phim: xem khung thật, tránh đoạn tối; `from` tính bằng giây.
4. **Số liệu:** "1,081 reacquired or in process" trên khoảng 12.000; 219 nhà bán lại, "84¢ on the dollar"; 503 nhà cho thuê; "$29M of $41M", "January 1933"; $11,000,000 ghi **"liquidated"**, cấm "foreclosed". Phép tính ($1,953; ≈ $21 a month) ghi "our calculation". Tỉ lệ nhà trong HouseGrid vẽ đúng thật.
5. Không đưa `raw/reports/` (bản quét ProQuest) lên hình: gõ lại câu ngắn kèm nguồn. Đồ họa ghi "Illustration", hình không đúng sự kiện ghi "(illustrative)". Ảnh chưa kiểm: nhãn không ghi năm, **trừ** cảnh 39 thì ghi "(illustrative)".
6. Màu: phần 1–3 tươi; từ cảnh 39 rút dần; cảnh 57 và 62 màu trở lại. KitBuild cắt từ trang Vallonia thật, không vẽ lại.

## Đầu ra

Code, `npx tsc --noEmit -p .` 0 lỗi; báo cáo `docs/reports/T-EN47-grok-report.md` (≤ 40 dòng): chỗ khác shotlist, chữ không tìm thấy trên ảnh, "Cần Claude quyết". Lượt B viết nối vào báo cáo.

**Được render** (bản nháp v1, Claude, 11/12): `docs/reviews/T-EN47-khung-r1-review.md`.
