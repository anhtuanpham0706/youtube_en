# Nhận diện kênh "The Crowd Ledger"

- **Người viết:** Claude Code, 02/12/2026 · **Trạng thái:** đã chốt hết (avatar A, thumbnail T1 chốt 02/12/2026). File: `out/brand/*.png` (dựng lại: `npx remotion still <id>`)
- **Tên làm việc cũ** "Sold to the Crowd" vẫn nằm trong tên repo/thư mục và tài liệu nội bộ; không xuất hiện ở đâu với người xem.
- **Người dựng:** Antigravity (task `docs/tasks/T-EN06-antigravity-brand-kit.md`)
- **Luật chung:** như video: chỉ tư liệu public domain thật, **không ảnh AI**, đồ họa tự dựng bằng Remotion.

## 1. Tên và handle

| Mục | Chọn | Ghi chú |
|---|---|---|
| Tên kênh | **The Crowd Ledger** ✅ anh Tuấn chốt 02/12/2026 | "Sổ cái của đám đông": mỗi tập là một trang sổ ghi lại một lần đám đông bị cuốn theo. Hợp phong cách tư liệu gốc |
| Handle | **@TheCrowdLedger** | 02/12 chưa có kênh. Dự phòng: `@TheCrowdLedgerTV`, `@CrowdLedgerHistory` (đều trống 02/12) |
| Chưa kiểm | Nhãn hiệu, tên miền | Kiểm khi tạo kênh, không chặn việc dựng |

**Tên dự phòng** (anh Tuấn muốn xem thêm, 02/12/2026). Handle kiểm ngày 02/12: "trống" = trang `youtube.com/@handle` báo 404, chưa chắc YouTube cho đăng ký.

| Tên | Handle | Trống? | Ghi chú |
|---|---|---|---|
| Sold to the Crowd | @SoldToTheCrowd | Trống | Đề xuất chính |
| The Crowd Ledger | @TheCrowdLedger | Trống | "Sổ cái của đám đông": hợp phong cách tư liệu, nghe nghiêm túc |
| Fools & Fortunes | @FoolsAndFortunes | Trống | Dễ nhớ, vần đầu; hơi giễu người bị lừa |
| Swindle Archive | @SwindleArchive | Trống | Rõ nghĩa, nhưng hẹp (bỏ mảng quảng cáo). `@TheSwindleArchive` đã có kênh |
| Easy Money Archive | @EasyMoneyArchive | Trống | Rõ chủ đề tiền; dễ nhầm kênh dạy kiếm tiền |
| Paper Fortunes | — | Đã có kênh | Loại |

## 2. Câu định vị

- **Tagline** (banner, ≤ 8 chữ): *Manias, swindles and the ads that sold them.* ✅ anh Tuấn chốt 02/12/2026
- **Một câu** (mô tả ngắn): *True stories of crowds that were sold — money manias, frauds and old advertising — told from the original documents.*
- Tagline vẫn hợp tên mới: tên nói "sổ ghi chép", tagline nói "ghi chép cái gì".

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

Ý chính: **trang sổ cái cũ**: giấy ngà kẻ dòng xanh nhạt và cột đỏ đôi như sổ kế toán thế kỷ 19, mực đỏ. Ở cỡ 48 px chỉ cần đọc được một khối chữ lớn.

| Mẫu | Mô tả | Em đề xuất |
|---|---|---|
| **A** | Con dấu tròn đỏ chữ **"CL"** to ở giữa, vành chữ nhỏ "THE CROWD LEDGER", đặt trên giấy sổ cái kẻ dòng, mực hơi loang như dấu thật | ✅ **Anh Tuấn chốt A** 02/12/2026: rõ nhất ở cỡ nhỏ, dấu đỏ nối với các dấu trong video |
| B | Chữ **"CL"** Playfair Display màu mực trên giấy sổ cái, bên dưới **gạch đỏ đôi** như dòng "tổng cộng" cuối trang sổ | Sang, rất "sổ cái", nhưng kém nổi trên nền trắng YouTube |
| C | Cuốn sổ cái mở (tranh khắc thật, public domain) thu gọn, một dấu đỏ nhỏ đè góc | Có hình thật, nhưng rối ở 48 px |

## 5. Banner (2560×1440; vùng an toàn giữa 1546×423)

- Nền: **tranh khắc đám đông thật** trước 1931, phủ hai tông (mực + giấy). Ứng viên, Antigravity tìm trên Wikimedia Commons và ghi giấy phép:
  1. Phòng giao dịch vàng ngày "Black Friday" 1869 (Harper's Weekly hoặc Frank Leslie's).
  2. Cảnh rút tiền ồ ạt ở ngân hàng, hoảng loạn 1873 hoặc 1907.
  3. Đám đông ở sàn chứng khoán / Wall Street thế kỷ 19.
- Trong vùng an toàn: dải giấy sổ cái (kẻ dòng, cột đỏ) đặt ngang giữa tranh; trên đó logo chữ "The Crowd Ledger" (Playfair Display, màu mực), gạch đỏ đôi bên dưới như dòng tổng cộng, tagline (Old Standard TT Italic) dưới cùng.
- Ngoài vùng an toàn chỉ có tranh nền (TV hiện cả, điện thoại chỉ hiện giữa).

## 6. Thumbnail (1280×720) — hệ thống

Đổi 05/12/2026 theo khảo sát 9 kênh cùng mảng (`research/thumb-ref/thumb-survey.md`, T-EN26). Anh Tuấn chốt mẫu N3 (tập 1, đổi sang V2 ngày 06/12/2026) và N2 (tập 2, đổi sang V1 ngày 06/12/2026). Hệ cũ (trang giấy sáng full khung, chữ trong hộp) bị bỏ vì quá chìm ở cỡ điện thoại.

- **Nền tối sâu** (`#120e0a`–`#0e0b08`) hoặc chia đôi: một nửa ảnh tư liệu, một nửa nền tối cho chữ.
- **Một chủ thể**, tối đa 2 điểm nhìn: khuôn mặt, đồ vật (chai, tờ tiền), hoặc đám đông, chiếm khoảng 40–55 % khung. Ảnh tư liệu thật, đen trắng hoặc màu gốc, tăng tương phản. **Không** tô màu, không ảnh AI.
- **Không dùng trang chữ đặc** (sách, báo, biên bản) làm nền chính: thu nhỏ chỉ còn một mảng xám.
- **Chữ 1–4 chữ, rất lớn** (khoảng 15–25 % chiều cao khung), Oswald Bold viết hoa, vàng `#ffd60a` hoặc giấy `#f4ecd8`, đổ bóng mạnh, **không nhốt trong hộp nhỏ**. Một nhãn phụ đỏ (`C.red`) nếu cần ("SWINDLE").
- **Một dấu đỏ lớn** đọc được ở 320×180: gạch chéo, mũi tên, dấu. Khoanh nhỏ quanh chữ in là quá nhỏ.
- **Chữ bổ sung cho tựa, không lặp tựa.** Tựa nói chủ đề, thumbnail tung cú sốc: con số, kết cục.
- Chừa góc phải dưới (đồng hồ thời lượng). Không tên/logo kênh.
- **Kiểm trước khi chốt:** xếp mẫu cạnh 4 thumbnail đối thủ ở 320×180 (`Thumb-new-compare-small.jpg` là mẫu).
- Dựng bằng Remotion (`src/brand/Brand.tsx`), xuất bằng `npx remotion still`.

| Tập | Đã chốt | Mô tả | Dự phòng |
|---|---|---|---|
| 1 | `Thumb-EP01-V2` (06/12/2026, T-EN30) | Áp phích đám đông "The War of Wealth" (1896) toàn khung phủ tối, "10%" vàng + "A WEEK!" + hộp đỏ "1899". Thay N3 vì "520% SWINDLE" khó hiểu, CTR 0,6 % | V1 (BEFORE PONZI, mặt Ponzi gạch X), N3 |
| 2 | `Thumb-EP02-W1` (09/12/2026, T-EN35, khuôn mới) | Clark Stanley cắt nền sát phải, nền biên bản USDA mờ, nhãn "SNAKE OIL", chữ "WHY / NO SNAKES?" (một từ vàng), mũi tên đỏ | V1 ("0 SNAKES INSIDE!"), N2, V2 |
| 3 | `Thumb-EP03-C2` (10/12/2026) | Dê và Brinkley cận mặt đối diện, nền bản đồ cổ + mảng tròn đỏ, chữ đóng khung "GOAT DOCTOR" (trắng) / "FOR GOVERNOR?" (đỏ) | — |

**Khuôn C2 (anh Tuấn duyệt 10/12/2026, dùng từ tập 3, thay các luật trên khi mâu thuẫn):**
- Hình phủ kín khung, không để mảng đen trống. 1–2 chủ thể cận mặt, rất lớn. Không viền sáng kiểu cắt dán, không vật lơ lửng, không mũi tên chung chung.
- Nền có chiều sâu: bản đồ/tư liệu cổ đúng vùng, tối hơn chủ thể, thêm **một** mảng đỏ lớn.
- Chữ 2 dòng ở góc trái dưới, Montserrat Black, trong hộp trắng và hộp đỏ; chừa góc phải dưới. **Đọc riêng chữ + hình phải hiểu chuyện**, được nhắc lại từ khóa trong tiêu đề.
- Dựng bằng HTML: mẫu `src/brand/thumbs/ep03-c2.html`, chụp bằng `scripts/thumb_shot.sh` (vài giây, không cần Remotion).
- Đặt cạnh thumbnail đối thủ ở 320 px và 120 px trước khi gửi anh Tuấn.

## 7. Phần khác

| Mục | Quy cách |
|---|---|
| Watermark (nút đăng ký) | 150×150, dấu tròn đỏ "CL" như avatar A (bỏ vành chữ), nền trong |
| Màn kết | Dùng `EpEndCard` đã có trong video (20 s, chừa chỗ 2 video gợi ý + nút đăng ký). **Không có tên kênh** trong video (`docs/CHANNEL.md`, luật nội dung) |
| Mô tả kênh (About) | Mục 8 |
| Lịch đăng | **1 tập / tuần** ✅ anh Tuấn chốt 02/12/2026. Cần làm song song 2 tập (một tập dựng, một tập viết) |

## 8. Mô tả kênh (About, tiếng Anh)

Bản đầy đủ (bổ sung 03/12/2026, khoảng 950 ký tự, dưới giới hạn 1.000 của YouTube). Chép nguyên khối dưới vào YouTube Studio → Tùy chỉnh → Thông tin cơ bản → Mô tả:

```
Manias, swindles and the ads that sold them.

The Crowd Ledger tells true stories of crowds that were sold something — get-rich-quick schemes, money manias, medicine-show cures and the advertising that made people buy.

A Brooklyn clerk who promised 10% a week, twenty years before Ponzi. A cowboy who sold snake oil with no snake in it. Chain letters, land booms, miracle tonics. The names change; the script stays the same.

Every episode is built from original documents: newspapers, court records, books, photographs, films and ads from the time, all in the public domain. Every source is listed in the video description, so you can check it yourself.

Each story ends with a question. Leave your answer in the comments — the best ones shape future episodes.

History, not financial advice. Narrated with an AI voice.
```

- **Không thêm vào mô tả** cho tới khi anh Tuấn quyết: email liên hệ cho doanh nghiệp (YouTube có ô riêng, có thể để trống), câu về lịch đăng (CHANNEL.md tránh hứa lịch).
- **Từ khóa kênh** (YouTube Studio → Cài đặt → Kênh → Từ khóa): `history, financial history, fraud, ponzi scheme, swindle, con artist, patent medicine, snake oil, gilded age, vintage advertising, true crime history, economic history, bubbles, manias`

Bản ngắn cũ (02/12/2026), giữ để tham khảo:

> The Crowd Ledger keeps the record of crowds that were sold something: get-rich-quick schemes, money manias, swindles, and the advertising that made people buy.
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
