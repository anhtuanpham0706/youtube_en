# T-EN45: tập 4, bù tư liệu rồi dựng 60 giây đầu (B6a)

- **Chủ:** Antigravity · **Giao:** 11/12/2026 bởi Claude Code · **Bước:** B6a trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. Không `--go`, không đọc lại giọng, không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- `research/en-01/ep04-sears-homes/`: `shotlist.md` (62 cảnh), `script-en.md` (70 câu), `fact-check.md`, `sources.md`.
- Giọng: `public/en-ep04-sears/vo/` (8:21). Ảnh/phim: `public/en-ep04-sears/`.
- Code mẫu: `src/episodes/EnEp03Brinkley.tsx`, `src/en-fx/`, skill `.agents/skills/style-archival-crowd-doc/SKILL.md`.

## Phần A. Bù tư liệu (mọi chỗ **[MỚI]** trong shotlist)

1. archive.org, trang nét cao: `honorbiltmodernh00sear_5` (1930) trang "Stop Paying Rent / Ask Yourself the Question"; `honorbilt.modernhomes.sears.1918` trang "If you have got grit enough… / We Need Your Good Will" (có thể là hai trang).
2. Catalog **chung** của Sears trước 1931: áo, bếp lò, đàn, hạt giống, bia mộ (`SearsRoebuckAndCoCatalog1922`, `sears-roebuck-catalogue-111`, `CAT31288116`…).
3. Nông trại/gia đình Mỹ 1910–20s (phim hoặc ảnh); phố Wall/đám đông 1929; hàng người thất nghiệp 1930–33 (phim chính phủ); MetLife Tower trước 1931; hình về HOLC (chính phủ).
4. Mở trang gốc từng tệp: năm, nơi, quyền → thêm vào `sources.md` (`manifest.json` + `scripts/en_ep04_docs.py`, hoặc ghi tay; script đang ghi đè file nên **sửa script cho khớp**, nhớ bỏ dòng phim FDR không tải). Không rõ quyền thì không dùng. `humboldt` và `housing-in-our-time` chưa rõ quyền: kiểm, không rõ thì thay.
5. `refs.md`: 5 dòng là đủ.

### Đã có sau lượt 3 (11/12, hết hạn mức giữa chừng): làm tiếp từ đây, không tải lại

12 ảnh mới trong `public/en-ep04-sears/raw/`: `catalogs/` 1930-catalog-stop-paying-rent, 1918-catalog-good-will, 1922-general-{garden,shirts,stoves,violins}, 1919-seeds-catalog-cover, 1906-catalog-tombstones-monuments; `photos/` 1915-metlife-tower-madison-square, 1915-farm-family-georgia-hine; `people/` 1929-crowd-nyse, 1931-chicago-soup-kitchen-line. **Chưa kiểm** năm/nơi/quyền, chưa vào `sources.md`. Chưa có: hình HOLC, `refs.md`, sửa script, toàn bộ Phần B.

Tiết kiệm hạn mức: không đọc lại cả `src/en-fx/*`; chỉ mở component sẽ dùng.

## Phần B. Dựng 60 giây đầu

1. `src/episodes/EnEp04Sears.tsx` (id `EN-EP04-Sears`, 1920×1080, 30 fps); cảnh 1–13 (S01 → hết S13, ~68 s). Đăng ký trong `Root.tsx`.
2. Component mới: **HouseKey** (`src/en-fx/`). Tách nhà bìa 1928 bằng mask thật, mép sạch, không hình AI.
3. **Trước khi render:** xuất khung theo mục 2e (3 khung/câu), tự soát, sửa.
4. Render `out/en-ep04/en-ep04-hook-v1.mp4` + `-phone.mp4` (< 30 MB) + `sheet-hook-v1.jpg` (1 s/khung, ≤ 1600 px).
5. `node ~/Downloads/youtube-machine/tools/soat.mjs out/en-ep04/en-ep04-hook-v1.mp4 --ra out/en-ep04/soat-hook-v1 --loai dai`.

## Đầu ra

Các tệp trên + `docs/reports/T-EN45-antigravity-report.md` (≤ 40 dòng): bảng tư liệu mới (tệp, năm, quyền), số chính `soat.md`, số lần đổi cảnh 30 s đầu, chỗ khác shotlist.

## Tự soát

- [ ] `npx tsc --noEmit -p .` 0 lỗi; tập 1–3 không đổi hình.
- [ ] ≥ 10 lần đổi cảnh trong 30 s đầu; không khoảng > 4 s không có sự kiện hình; không khung đen.
- [ ] Số/chữ không hiện trước lời (so `timing.json`); nhãn "(illustrative)"/"Illustration" đọc được trên điện thoại.
- [ ] Bản quét báo cáo ProQuest không lên hình; bìa 1911 không gắn năm 1908.
- [ ] Đã xem tờ khung bằng mắt.

## Không làm

Không dựng cả tập (Claude soát hook đạt mới giao tiếp). Không sửa `script-en.md`, `fact-check.md`. Chỗ không làm được ghi "Cần Claude quyết".

## Xong thì

Ghi "Xong T-EN45, chờ Claude" vào dòng Antigravity trong `docs/STATE.md`, commit + push (không media).
