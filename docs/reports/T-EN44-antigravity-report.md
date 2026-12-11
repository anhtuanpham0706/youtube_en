# Báo cáo T-EN44 (Antigravity): Xong một phần (phiên hết ngữ cảnh)

**Phần A: tiêu đề "Took Back" ĐỨNG VỮNG, nhưng quy mô phải nói đúng: ~1.000 căn "reacquired" theo báo cáo gốc, không phải "hàng chục nghìn".**

- **Kết quả:** Phần A xong và có nguồn gốc; Phần B còn dở (đang tải); Phần C `notes.md` xong, `refs.md` chưa.
- **Số gốc (báo cáo cổ đông Sears, `archive.org/details/searsannualreports`):** 12.000 khoản vay còn lại, trung bình 3.782 USD (1/1933); lấy lại 420 (9/1931) + 661 (đến 1/1933) = 1.081 căn, bán lại 219 (83,66% giá sổ), còn 862; 934 căn (1/1934); "$11,000,000 liquidated" năm FY1934 là thanh lý, **không phải siết**; HOLC mua nhiều khoản nợ xấu (FY1935).
- **"396 căn"** chỉ ở một blog, không nguồn; **"hàng chục nghìn"** không có nguồn. Không dùng cả hai.
- **70.000–75.000:** ước tính (Sears Archives; cùng trang chronology ghi ">100.000", "gần 49.000 tới 1929"). Hãng không giữ sổ bán.

## Đã có
| File | Ghi chú |
|---|---|
| `research/en-01/ep04-sears-homes/notes.md` | Phần A + mốc thời gian + 10 chi tiết đắt + 2 mẫu chính (Magnolia, Vallonia) |
| `public/en-ep04-sears/raw/reports/` | 5 trang báo cáo 1933–36 (còn dòng chữ ProQuest, xem dưới) |
| `public/en-ep04-sears/raw/{catalogs,photos,people}/` | đang tải bằng `scripts/en_ep04_fetch.py` (32 trang catalog 1911–1930 + 10 ảnh Commons/NARA) |
| `public/en-ep04-sears/film/` | 5 phim đang tải: FHA 1935, FDR Library newsreel, DT&I 1923, xưởng gỗ Humboldt, Housing in Our Time |

## Còn phải làm (phiên sau)
1. Chạy lại `python3 scripts/en_ep04_fetch.py` (cần mạng; bỏ qua tệp đã có) rồi `python3 scripts/en_ep04_docs.py` (sinh `sources.md` và `contact-sheet-raw.jpg`).
2. Mở contact sheet kiểm từng ảnh: leaf 1918 n3 (Magnolia ngoại thất), ảnh "Sears & Roebuck Craftsman home" (Commons) có đúng Sears không.
3. Thêm 1–2 ảnh NARA (Breadlines 1932, Bordeaux Mill boxcar) cần tên tệp Commons chính xác.
4. Viết `refs.md`: IT'S HISTORY (RZDeZwdc5Xk, 961K view) chỉ nói 1 câu "liquidate mortgages", không nói siết nhà; bình luận top là "tôi đang ở nhà Sears". Hai video còn lại (Zs-wChl_HhE, nuwgRm6b7oQ) bị YouTube 429 khi lấy phụ đề.
5. Đếm so mức tối thiểu (≥30 hình, ≥3 phim, ≥3 loại nguồn), cập nhật STATE, commit + push.

## Cần Claude quyết
1. Ảnh báo cáo `reports/` có ghi chú ProQuest "Further reproduction prohibited": chỉ dùng trích số/chữ dựng lại, hay tra gia hạn bản quyền (Copyright Office)?
2. Vụ siết nhà có tên: George J. Schock (Glen Ellyn IL, vay 5.800 USD 4/1928) chỉ có nguồn blog; cần hồ sơ quận DuPage (anh Tuấn tải tay) để thành nguồn gốc.
3. Chưa có báo đăng thông báo đấu giá: Chronicling America bị Cloudflare chặn, không vượt. Anh Tuấn tải tay: https://www.loc.gov/collections/chronicling-america/ ("Sears, Roebuck" + foreclosure, 1932–1935).
4. Cảnh trong phim FDR newsreel có thể thuộc hãng tin: cần kiểm từng cảnh.

## Claude soát (11/12)
- Số trong báo cáo Sears: đã đọc lại bản chữ gốc, **khớp**. Riêng 420 là "reacquired **or in process**".
- Trả lời mục "Cần Claude quyết": (1) không đưa ảnh quét ProQuest lên hình, chỉ dựng lại chữ trích ngắn; (2) không dùng chuyện Schock; (3) bỏ qua báo đấu giá, không chặn kịch bản; (4) không tải phim FDR.
- Đã tạo `sources.md`, contact sheet (47 hình, 4 phim); đổi tên ảnh Magnolia gắn sai (thật ra là mẫu Carlton); loại `sears-craftsman-home`. `refs.md` chưa có, gộp vào lượt tư liệu sau khi duyệt kịch bản.
