# Báo cáo T-EN09 (Antigravity)

- **Kết quả:** Xong
- **Thời gian máy:** ~9 phút

## Đầu ra

| File | Có | Ghi chú |
|---|---|---|
| `public/en-ep02/raw/**` | Có | 29 ảnh sạch (8 nhóm: `book`, `notice`, `colliers`, `fair`, `shows`, `ads`, `objects`, `lab`) |
| `public/en-ep02/film/*` | Có | 2 phim hội chợ 1901/1903, tổng **52 MB** (không commit — **anh Tuấn sao lưu Drive**) |
| `research/en-01/ep02-snake-oil/sources.md`, `notes.md` | Có | Sổ nguồn đủ giấy phép + ghi chú ~3 trang A4 cho Claude viết B2 |
| `research/en-01/ep02-snake-oil/ocr/*` | Có | OCR `.txt` + `_djvu.xml` (sách Stanley, FDA Notice 4944) + 3 ALTO XML báo PA |
| `public/en-ep02/contact-sheet-raw-1..2.jpg` | Có | 1600×1196 px mỗi tờ |

## Bảng theo 10 dòng brief

| Dòng brief | Số ứng viên | Thiếu gì |
|---|---|---|
| 1. Sách Stanley 1897 (`book`) | 9 trang + OCR xml/txt | Đủ (bìa, chân dung, bio, 4 trang quảng cáo) |
| 2. FDA Notice 4944 (`notice`) | 2 trang (p592–593) + OCR xml/txt | Đủ |
| 3. Collier's 1905 (`colliers`) | 4 ảnh + OCR txt | Đủ (bìa Death's Laboratory, quảng cáo, hợp đồng Red Clause) |
| 4. Hội chợ Chicago 1893 (`fair`) | 3 ảnh | Đủ |
| 5. Phim tư liệu (`film`) | 2 phim (1901, 1903; 52 MB) | Không có phim Chicago 1893 / medicine show (dùng minh họa cùng thời) |
| 6. Medicine show / patent (`shows`) | 4 ảnh | Đủ (bìa *Puck* + Kickapoo + 3 trade card); áp phích LoC ghi mục tải tay |
| 7. Báo quảng cáo (`ads`) | 3 trang PA + 3 ALTO XML | Đủ (1899, 1901, 1919) |
| 8. AMA *Nostrums* 1912 | 1 file OCR txt | 0 mục Stanley (vụ án xảy ra 1916, sau bản 1912) |
| 9. Chai/hộp Stanley (`objects`) | 1 ảnh **CC0** (~1905) | Có thể tải thêm ảnh chai từ Smithsonian nếu cần |
| 10. Bureau of Chemistry / Wiley (`lab`) | 3 ảnh | Đủ (Wiley, Poison Squad, khẩu hiệu) |

## Bảng câu hỏi 1–8

| Câu | Có nguồn? | Nguồn chính |
|---|---|---|
| 1. Tiểu sử, Texas, Hopi | Có | Sách Stanley 1897 tr. 26 (mâu thuẫn Abilene lập năm 1881) |
| 2. Màn mổ rắn Chicago 1893 | Một phần | Sách Stanley tr. 26; báo *Boston Transcript* tr. 27–28 (Beverly, MA) |
| 3. Năm/nơi in sách, công ty | Có | Sách Stanley 1897 (giá 10 xu; xưởng Beverly → Providence, R.I.) |
| 4. Biên bản phạt 4944 | Có | FDA Notice 4944 (1917, tr. 592): dầu khoáng, 1% mỡ, ớt; *nolo contendere*; phạt $20 |
| 5. Từ nguyên "snake oil" | Một phần | OED (1830s nghĩa đen; 1920s nghĩa bóng) — cần `fact-checker` đối chiếu |
| 6. Dầu rắn nước Trung Quốc | Một phần | Nguồn hiện đại (Smithsonian/Pharm. Journal), chưa có tài liệu TK19 |
| 7. Doanh thu, quy mô | Không thấy | Chỉ thấy giá **50 cents/chai** (không phải $1 như brief nháp) |
| 8. Quảng cáo thuốc trên báo | Có | Adams *The Great American Fraud* (1906, tr. 3): 75 triệu USD/năm + "Red Clause" |

## Anh Tuấn tải tay (nếu muốn bổ sung từ LoC / Chronicling America)

- Áp phích *Kickapoo Indian Medicine* trên Library of Congress (`loc.gov` chặn bot).
- Tin báo Chicago 1893 hoặc báo Rhode Island 06/1916 đưa tin vụ phạt Clark Stanley trên Chronicling America.

## Cần Claude quyết

1. Giá bán thật trong sách 1897 là **50 cents/chai** (không phải $1 như câu hỏi mở 1 trong `brief.md`) → nên sửa thành *"fifty cents a bottle"* khi viết kịch bản B2.
