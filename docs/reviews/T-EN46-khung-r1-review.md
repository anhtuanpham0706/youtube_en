# Soát khung T-EN46 vòng 1 (hook tập 4, 39 khung) — 11/12/2026, Claude

Tờ khung: `out/en-ep04/sheet-khung-r1-1.jpg`, `-2.jpg`. Code `tsc` 0 lỗi, không có chữ/số sai. **0 P0, 4 P1, 5 P2: chưa được render.**

## P1
1. **HouseKey (cảnh 4, 5, 6): cắt nhà sai.** Dính cây và nền quanh ống khói, mất mép mái phải, đáy xéo, viền lởm chởm. Vạch lại theo pixel bìa 1495×2000: ống khói trái (437,960)→(437,838)→(455,826)→(480,824)→(493,838)→(493,905); nóc →(678,930); ống khói nhỏ (676,905)→(690,895)→(708,897)→(712,940); →(850,965); mép mái phải (1003,1083)→(975,1092)→(975,1345); đáy →(560,1355)→(280,1358); hiên trái →(280,1215)→(262,1212)→(275,1162)→(400,1128); mái trái →(357,1110)→(437,960). Đây là điểm ước lượng: phóng to bìa, chỉnh cho khít, thêm điểm ở mép mái. Mép mềm ~1 px (mask SVG blur nhẹ).
2. **Cảnh 5: "SOLD" đen đè ống khói và mái, không đọc được.** Đặt nhà thấp/nhỏ lại, chữ nằm trên nền trống phía trên; FOR RENT và TAKEN BACK không che chữ khác.
3. **Cảnh 7 (26,3–27,4): bàn trống, tối đen hơn 1 giây** ngay sau câu hỏi. Bìa trượt vào từ 0,05 s, nền bàn sáng hơn, đẩy nhẹ ở "kitchen".
4. **Cảnh 8c (33,4–37,5): chỉ thấy rau củ, không nhận ra catalog.** Đặt cả bìa hạt giống (thấy chữ Sears/Seeds) thành `Print` trên bàn, đẩy vào dần, có sự kiện hình ở "Sears".

## P2
5. Cảnh 3b: khung chữ lấy cả dòng "TABLE given below"; thu hộp chỉ còn "Stop Paying Rent".
6. Cảnh 9 "garden": trang máy gieo, không ra hạt giống; đổi sang cận bìa hạt giống. "tombstone" cắt quá sát, không nhận ra bia mộ: lùi ra thấy cả bia.
7. Cảnh 13: dấu LAND bị cắt trên mép và trôi khỏi khung. Máy quay đứng gần yên; ba dấu và YOU còn đủ khi hết câu.
8. Cảnh 11: vòng tròn rộng gấp đôi khung giá, thu sát "$543"; tránh phụ đề.
9. Nhãn năm: ảnh đã ghi năm ở tên tệp nhưng "chưa kiểm" thì giữ nhãn không năm (Grok làm đúng).

## Claude quyết
- Giữ tám ảnh "chưa kiểm" trong bản nháp hook; **phải kiểm xong trước bản cuối** (Antigravity, T-EN45 Phần A).
- Bìa hạt giống dùng được; không cần bìa tổng hợp.
- Claude xuất khung và render hộ, Grok chỉ sửa code.

## Kết quả vòng 2–3

Cả 4 P1 đã hết (`sheet-khung-r2`, `-r3`). Claude tự sửa nốt: vòng $543, SOLD/TAKEN BACK, hộp "Stop Paying Rent". **Được render hook.**
