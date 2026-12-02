# Nhận diện kênh "Sold to the Crowd"

- **Người viết:** Claude Code, 02/12/2026 · **Trạng thái:** phương án, chờ anh Tuấn chọn mẫu
- **Người dựng:** Antigravity (task `docs/tasks/T-EN06-antigravity-brand-kit.md`)
- **Luật chung:** như video: chỉ tư liệu public domain thật, **không ảnh AI**, đồ họa tự dựng bằng Remotion.

## 1. Tên và handle

| Mục | Chọn | Ghi chú |
|---|---|---|
| Tên kênh | **Sold to the Crowd** | Nói được cả nhóm A (bán giấc mơ làm giàu) lẫn B (quảng cáo). Khảo sát 30/11: không kênh trùng tên (`research/en-01/R1_bao_cao.md` §9b) |
| Handle | **@SoldToTheCrowd** | 30/11 chưa có kênh. Dự phòng: `@SoldToTheCrowdTV`, `@SoldToTheCrowdHistory` |
| Chưa kiểm | Nhãn hiệu, tên miền | Kiểm khi tạo kênh, không chặn việc dựng |

## 2. Câu định vị

- **Tagline** (banner, ≤ 8 chữ): *Manias, swindles and the ads that sold them.*
- **Một câu** (mô tả ngắn): *True stories of crowds that were sold — money manias, frauds and old advertising — told from the original documents.*

## 3. Màu và chữ

Lấy từ `src/en-fx/theme.ts` để kênh và video cùng một bộ.

| Vai | Màu | Mã |
|---|---|---|
| Nền giấy | Giấy ngà | `#efe6d2` |
| Chữ, nền tối | Mực | `#16120d` |
| Nhấn (con dấu, khoanh) | Đỏ | `#c23b2e` |
| Bút dạ (thumbnail) | Vàng | `rgba(255,214,10,0.55)` |
| Phụ | Nâu xám | `#8c7b5c` |

| Dùng cho | Font (giấy phép OFL, Google Fonts) |
|---|---|
| Logo, tiêu đề banner | **Playfair Display** (Black / Black Italic) |
| Chữ to trên thumbnail | **Oswald** (Bold), viết hoa |
| Chữ phụ | **Old Standard TT** (Regular / Italic) |

Cài bằng `@remotion/google-fonts` cùng phiên bản Remotion (`4.0.242`).

## 4. Avatar (800×800, hiện ở 48–98 px)

Ý chính: **con dấu đỏ "SOLD"**, đúng con dấu dùng trong video (dấu `Stamp`). Ở cỡ 48 px vẫn đọc được, không phụ thuộc ảnh.

| Mẫu | Mô tả | Em đề xuất |
|---|---|---|
| **A** | Dấu tròn đỏ "SOLD", vành chữ nhỏ "TO THE CROWD", nền giấy ngà có vân giấy, mực hơi loang như dấu thật | ✅ Chọn A: rõ nhất ở cỡ nhỏ |
| B | Như A nhưng nền là một đám đông khắc gỗ (tư liệu thật) phủ màu mực, dấu đỏ đè lên | Đẹp ở cỡ lớn, rối ở 48 px |
| C | Chữ "STC" lồng nhau kiểu monogram, đỏ trên giấy | Gọn nhưng ít nghĩa |

## 5. Banner (2560×1440; vùng an toàn giữa 1546×423)

- Nền: **tranh khắc đám đông thật** trước 1931, phủ hai tông (mực + giấy). Ứng viên, Antigravity tìm trên Wikimedia Commons và ghi giấy phép:
  1. Phòng giao dịch vàng ngày "Black Friday" 1869 (Harper's Weekly hoặc Frank Leslie's).
  2. Cảnh rút tiền ồ ạt ở ngân hàng, hoảng loạn 1873 hoặc 1907.
  3. Đám đông ở sàn chứng khoán / Wall Street thế kỷ 19.
- Trong vùng an toàn: logo chữ "Sold to the Crowd" (Playfair Display, màu giấy), dấu đỏ "SOLD" nghiêng đè một góc chữ, tagline (Old Standard TT Italic) bên dưới.
- Ngoài vùng an toàn chỉ có tranh nền (TV hiện cả, điện thoại chỉ hiện giữa).

## 6. Thumbnail (1280×720) — hệ thống

- **Một ảnh tư liệu** chiếm cả khung, tăng tương phản, ngả mực.
- **Tối đa 4 chữ** Oswald viết hoa, màu giấy, có nền vệt bút dạ vàng hoặc dải mực.
- **Một dấu đỏ**: khoanh, gạch hoặc con dấu "SOLD", đặt lên chi tiết đắt giá (con số, khuôn mặt, dòng báo).
- **Con số lớn** khi tập có số (ví dụ "520%").
- Chừa góc phải dưới (đồng hồ thời lượng của YouTube).
- Thumbnail tập 1, hai mẫu để chọn:
  - T1: trang sách Train có tên "520 Per Cent Miller" (`public/en-ep01/raw/train/p127.jpg`), khoanh đỏ quanh "520", chữ "10% A WEEK".
  - T2: trang nhất báo 28/11/1899 (`public/en-ep01/raw/news/pa-sn84026355-1899-11-28-p1.jpg`), bút dạ vàng trên dòng tít về Miller, chữ "BEFORE PONZI", dấu "SOLD".
  - Chưa có ảnh đám đông trước nhà Miller (Chronicling America chặn bot); nếu anh Tuấn tải tay được thì thêm mẫu T3.
- Dựng bằng Remotion (composition `Thumb-EP01`), xuất bằng `npx remotion still`, để mỗi tập sau chỉ đổi ảnh và chữ.

## 7. Phần khác

| Mục | Quy cách |
|---|---|
| Watermark (nút đăng ký) | 150×150, dấu "SOLD" đơn giản, nền trong |
| Màn kết | Dùng `EpEndCard` đã có trong video (20 s, chừa chỗ 2 video gợi ý + nút đăng ký). **Không có tên kênh** trong video (`docs/CHANNEL.md`, luật nội dung) |
| Mô tả kênh (About) | Mục 8 |
| Lịch đăng | Đề xuất 1 tập / 2 tuần lúc đầu, chờ anh Tuấn chốt |

## 8. Mô tả kênh (About, tiếng Anh)

> Sold to the Crowd tells the true stories of crowds that were sold something: get-rich-quick schemes, money manias, swindles, and the advertising that made people buy.
>
> Every episode is built from original documents — newspapers, court records, books, photographs and ads from the time, all in the public domain. Sources are listed in each video's description.
>
> History, not financial advice. Narrated with an AI voice.

## 9. Mẫu mô tả mỗi video

```
<1–2 câu móc>

Chapters
00:00 <...>

Sources (public domain)
- <tác giả, tên, năm> — <link>

Narrated with an AI voice. History, not financial advice.
#history #fraud #documentary
```

## 10. Việc của ai

| Việc | Ai |
|---|---|
| Dựng avatar A/B/C, banner, watermark, 2 thumbnail tập 1; ghi nguồn ảnh | Antigravity (T-EN06) |
| Chọn avatar, thumbnail; chốt tagline, lịch đăng | Anh Tuấn |
| Tạo kênh YouTube, đăng ký handle, tải ảnh lên | Anh Tuấn (Claude/Anti không tạo tài khoản) |
