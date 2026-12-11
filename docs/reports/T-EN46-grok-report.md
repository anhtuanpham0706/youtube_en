# Báo cáo T-EN46 (Grok)

- **Kết quả:** Code hook xong (cảnh 1–13, S01–S13). Chưa xuất khung, chưa render, chưa `soat.mjs`. `npx tsc --noEmit -p .`: 0 lỗi. 0đ, không `--go`, không commit.
- **Đầu ra:** `src/en-fx/HouseKey.tsx`, `src/en-fx/index.ts`, `src/episodes/EnEp04Sears.tsx` (id `EN-EP04-Sears`), `src/Root.tsx`. Tập 1–3 không sửa hình.

## Lệnh bị chặn (không lách)

```
node scripts/en_stills.mjs EN-EP04-Sears out/en-ep04/khung-r1 0.4 "lines:public/en-ep04-sears/vo/timing.json"
```

`SystemError [ERR_SYSTEM_ERROR]: uv_interface_addresses returned Unknown system error 1` (sandbox, lúc Remotion mở cổng). Render `out/en-ep04/en-ep04-hook-v1.mp4` và `soat.mjs` không chạy: cùng cách mở cổng. Chưa xem tờ khung bằng mắt.

## Quyền (sources.md / manifest.json)

Đã có dòng: bìa 1930, 1928, 1925, 1911; Chicora 1918; Vallonia 1925; tòa nhà Sears 1914; gỗ đóng số (Thornton, PD, ảnh 2013); phim D.T.&I. 1923 (illustrative). **Chưa kiểm** (không có trong hai file, không đoán năm): `1930-catalog-stop-paying-rent`, `1915-farm-family-georgia-hine`, `1919-seeds-catalog-cover`, `1922-general-shirts`, `1922-general-stoves`, `1922-general-violins`, `1922-general-garden`, `1906-catalog-tombstones-monuments`. Nhãn trên hình không ghi năm. Không đưa bản quét ProQuest. Bìa 1911 có chip riêng "1911 catalog"; "1908" chỉ là năm lời đọc.

## Nhịp và chỗ khác shotlist

- 30 s đầu: 11 lần đổi cảnh (5,1 · 6,4 · 8,9 · 10,9 · 13,7 · 15,7 · 18,3 · 21,1 · 23,4 · 26,3 · 28,5). Cắt thêm ở "business" cho cảnh 4 không dài quá 4 s.
- Không có bìa catalog tổng hợp trong thư mục. S08 dùng bìa hạt giống, nhãn illustrative. S09 "seeds" dùng trang vườn, tránh lặp bìa.
- Tàu: khoảng giây 45 (toa hàng). Phim 60 fps, `FilmClip` nhân `from` với 30, nên truyền `from={90}`.
- HouseKey: polygon bám scan bìa 1928, không ảnh AI. Chưa xem mép trên bản dựng.

## Cần Claude quyết

1. Chạy lại xuất khung + render khi không bị sandbox (lệnh ở trên, rồi render hook và bản điện thoại).
2. Có thay bìa hạt giống bằng bìa catalog tổng hợp khi có file đã kiểm không.
3. Tám file "chưa kiểm" có được giữ trên hình không.

## Vòng 2

Sửa hết 4 P1 và 4 P2 cần sửa (P2-9 giữ nhãn không năm). `npx tsc --noEmit -p .`: 0 lỗi. Không xuất khung, không render.

- HouseKey: polygon vạch lại theo pixel bìa 1928 (mái, hai ống khói, hiên, đáy ngang), mask SVG mờ ~1 px. Cảnh 5: nhà thấp hơn, SOLD trên nền trống, TAKEN BACK sang phải, FOR RENT trên tường.
- Cảnh 7: bàn sáng, bìa vào từ 0,05 s, đẩy nhẹ ở "kitchen".
- Cảnh 8c: cả bìa hạt giống là `Print` trên bàn, đẩy ở "Sears". "Seeds" cận chính bìa đó (thấy chữ SEEDS), không dùng trang máy gieo. Bia mộ lùi ra thấy cả cây thập tự (`contain`).
- "Stop Paying Rent" chỉ còn dòng tít. Vòng $543 thu sát số, giá nằm trên phụ đề. Cảnh 13 máy gần đứng yên; LAND, FOUNDATION, LABOR, YOU còn trong khung đến hết câu.
