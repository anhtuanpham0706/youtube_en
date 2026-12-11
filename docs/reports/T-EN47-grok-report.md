# T-EN47 · Grok

`npx tsc --noEmit -p .` = 0 lỗi. Không stills, không render, không sửa STATE. `LINES` hết S70. `LAST` = hết S70 + 3 s. Hook chỉ thêm "1918" ở "eighteen".

## Lượt A (cảnh 14–38)

Khác shotlist: cảnh 35 tô ba dòng Plan 2, không KeywordStack (đè chữ). Cảnh 42 tách áo–nhà vì SplitCompare không trượt. "40 cars" đếm trên ảnh ga. Thẻ SEARS là chữ vẽ. Good Will và phim xưởng gỗ không ghi năm. Bút chì viết "___".

Không tô "earn" (trang không hỏi). Không tô tên thư 1930.

Cần Claude quyết: Q1–Q5 chưa crop sát (Q7 đã zoom); nội thất Puritan chưa đo từng phòng; hộp clothing / "for ever afterward" / "75 per cent" có thể dính chữ cùng dòng; KitBuild là vùng trên trang Vallonia. $1.953 chỉ ở "two". Nhãn "our calculation".

## Lượt B (cảnh 39–62)

HouseGrid, PaperTrail, Flashlight. Từ S43 xám dần; S64 và S70 có màu lại.

Khác shotlist: cột 1930 $12.0M và 1932 $7.5M không có trong lời, lên cùng "thirteen" và "Three". Trục từ 0. Thanh "10 năm" không ghi số 10, chỉ "MORE THAN" và "15 MONTHS". Lưới rộng là họa tiết; cụm tối đúng 1.081 ô, diện tích 1.081/12.000. 219 đổi màu, 503 có gạch thuê. $11,000,000 ghi "liquidated". $29 triệu chỉ sau "twenty-nine"; $41 triệu ở "forty-one"; kèm "January 1933". Ước lượng ghi "70,000–75,000 (estimate)".

Không có ảnh HOLC: phim Better Housing 1935 rồi thẻ chữ, không tìm ảnh thay. Không đưa `raw/reports/` lên hình.

Cần Claude quyết: `1929-crowd-nyse` và `1931-chicago-soup-kitchen-line` không có trong sources.md — nhãn chỉ "(illustrative)", không ghi năm. MetLife cùng vậy. Nhãn vận đơn là CC BY-SA, không phải public domain. Phim 1935 sources ghi "Claude kiểm". Ảnh Magnolia / cột / gỗ đóng dấu là ảnh đời sau, không đóng năm. Hộp số 7883 trên nhãn ước theo lưới.

## Vòng 2

`npx tsc --noEmit -p .` = 0. Không đụng timing, giọng, cảnh 1–13. Không stills, không render.

Đã sửa hết P1 và P2 trong mã: tô/gạch, LoanClock, phiếu, ShirtHouse, biểu đồ, SpanBars, HouseGrid, PaperTrail (ra khỏi Drain, dây đỏ), CoverShut, Flashlight, phụ đề S68, CardDrift.

Phim đã xem khung: file tàu 60fps, `FilmClip` nhân 30, nên `from={24}` mới là giây 12 (tàu vào ga, sáng). `from={12}` ra khung đen ở giây 6. BETTER ~30fps: S61 `from={75}` nhà đang dựng; `lendAt` `from={246}` nhà mẫu, trước biển giá 255–262.

Chưa đóng đúng chữ review: nhãn vận đơn ghi "Rosethornil, CC BY-SA" — sổ nguồn không xác nhận Rosemary Thornton. Thẻ phòng 8px ảnh (khoảng 24px màn), không phải 45% thẻ cũ, vì 45% còn ~13px.
