# T-EN27 — Soát FX-Lab (T-EN25, commit 7814bd0)

**Đạt có điều kiện.** P0: 0 · P1: 3 · P2: 11. Không có bản trước để so (lần soát đầu). 7/9 hạng mục dùng được ngay cho shotlist tập 3; `BarCompare` và `DualQuote` phải sửa P1 trước khi dùng.

## Đã xem / đo bằng máy / chưa kiểm được

- **Đo bằng máy:** 1280×720, 30 fps, 60,0 s, 9,9 MB. Âm thanh **câm** (−inf LUFS): bản demo không có tiếng, chấp nhận được. Chênh lệch frame 64×36 trên cả 1800 frame (tìm đoạn đứng yên, xem dưới).
- **Đã xem:** sheet-1, sheet-2 (60 khung); full-res 3,5 s · 15,5 s · 21,5 s · 27,5 s · 33,5 s · 39,5 s · 43,5 s · 48,5 s.
- **Code:** chữ ký props trong `wave1.tsx`; `git show 7814bd0` cho `cards.tsx`, `type.tsx`.
- **Chưa kiểm được:** độ đọc thực trên điện thoại (chỉ ước theo cỡ px); SFX gõ của DossierCard (component không có SFX, video câm); render 1080p (chỉ có 720p, cỡ chữ 1080p suy từ code); dữ kiện lịch sử (việc của `fact-checker`).

## Đứng yên (đo, ngưỡng diff < 0,15/255 trên 64×36)

| Đoạn | Cảnh | Dài |
|---|---|---|
| 14,67–17,97 s | DualQuote (sau khi câu dưới hiện) | **3,3 s** → P1 |
| 12,67–13,93 s | DualQuote (sau câu trên) | 1,3 s |
| 55,0–55,8 s / 56,1–56,8 s | EpEndCard (mở đầu tối) | < 1 s |

Mọi cảnh khác có chuyển động đo được (diff 0,2–2/frame).

## Bảng lỗi

| mốc | component | lỗi | mức | đề xuất sửa |
|---|---|---|---|---|
| 18–24 s | BarCompare | Thang đo chuẩn theo `max(value)`: "≈ 75%" lấp **đầy** thanh, "≈ 25%" chỉ 1/3. Người xem đọc 75 % thành 100 % (biểu đồ sai lệch) | **P1** | Thêm prop `max?: number`; mặc định `max = 100` khi `unit === "%"`, còn lại `max(value)`. Ảnh: `img/T-EN27-fx-lab/barcompare-21s.jpg` |
| 14,4–18 s | DualQuote | Sau khi câu dưới hiện, khung gần như đứng yên 3,3 s: drift 1→1,04/6 s trên nền tối mờ, gần như không thấy | **P1** | Cho từ `clash` đổi đỏ theo mốc lời riêng: `clash?: (string \| {w: string, at: number})[]` (mỗi từ đỏ là một sự kiện); tăng drift nền lên 1→1,10 và blur 10→6 px để thấy chuyển động |
| 14,4 s | DualQuote (nội dung demo) | Câu dưới đặt trong ngoặc kép, ghi nguồn USDA, nhưng **không phải nguyên văn**: tài liệu ghi "consist principally of a light mineral oil (petroleum product) mixed with about 1 per cent of fatty oil (probably beef fat) capsicum…"; "red pepper", "no snake oil" không có trong văn bản. Câu trên cũng chưa đối chiếu với booklet 1897 | **P1** (thành P0 nếu vào tập) | Trong tập: chỉ đặt nguyên văn trong ngoặc kép; lời diễn giải thì bỏ ngoặc kép và ghi "Illustration". Không chép nội dung demo vào tập 3 |
| 18–24 s | BarCompare | Dòng 3 đếm tới "1%" rồi đổi thành "< 0.5%" (value 1, display "< 0.5%"): hai số mâu thuẫn trên màn hình | P2 | Khi có `display`: không đếm, cho `display` hiện lúc thanh chạy xong; demo đặt `value: 0.5` |
| 18–24 s | BarCompare | Nguồn hiện 2 lần (góc trên "Illustration · …" và dòng "Source: …" dưới biểu đồ) | P2 | Góc trên chỉ ghi "Illustration", giữ dòng "Source:" |
| 12–18 s | DualQuote | Màu từ clash `#ff6857` viết thẳng trong code, không phải `C.red` như task (luật mục 4: không màu inline) | P2 | Thêm `C.redOnDark: "#ff6857"` vào `theme.ts` rồi dùng token |
| 12,0–12,4 s, 55,0–55,8 s | DualQuote, EpEndCard | Mở cảnh gần như đen 0,4–0,8 s vì `at` đầu > 0 (như lỗi "chớp tối" ở mục 8) | P2 | Khi cắt vào: `top.at ≈ 0,05`, `tNext ≈ 0` |
| 0–6 s | ExcerptPopout | Box rộng (2245 px) bị kẹp lề nên chỉ nổi **≈ 1,05×**, không phải 1,15×; chữ "(petroleum" chạm mép phải của khối | P2 | Khi bị kẹp: thu nền về 0,92 để giữ tỉ lệ nổi tương đối 1,15; `pad` mặc định 18→28. Trong shotlist chọn box ≤ 3 dòng, rộng ≤ 70 % trang |
| 24–30 s | PaperLineChart | Không có trục Y có số; demo đặt Jan/Mar/May/Jul/Aug/Sep cách đều (khoảng 2 tháng và 1 tháng như nhau); nhãn "Illustration · Illustrative curve" lặp từ; `points[].at` có trong type nhưng không dùng | P2 | Thêm `yTicks?: number[]`, `yFormat?`; dùng `x` theo thời gian thật (tháng 1–9); bỏ `at` khỏi type hoặc dùng nó. Tiền gửi Ponzi (tập 3) cần trục Y có đơn vị |
| 6–12 s | DossierCard | Không có tiếng gõ (task: "dùng SFX có sẵn nếu có"; `tick` có sẵn) | P2 | Ghi trong SKILL: thêm `sfx: [{at: row.at, name: "tick", vol: 0.5}]` cho mỗi dòng ở cấp scene |
| 46–50 s | ChapterCard bgSrc | Blur 6 px còn đọc rõ "CLARK STANLEY'S Snake Oil Liniment" ngay dưới tiêu đề, giành chỗ với chữ; ảnh nền không có SourceTag | P2 | blur 6→12 px, brightness 0,25→0,18; quy định trong SKILL: cảnh có `bgSrc` vẫn đặt `SourceTag` |
| 36–41 s | BigNumber equiv | "≈ $570" chưa có số CPI đã kiểm; ngày "June 15, 1916" lệch với "(1917)" ở cảnh 1 và DualQuote | P2 (demo) | Trước tập 3: số CPI và ngày phải qua `fact-checker` |
| — | SKILL mục 4 | Thiếu prop có trong code: `ExcerptPopout.filter`, `FramedFilm.crop/filter`; `PaperLineChart.points.at` có trong code nhưng không có tác dụng | P2 | Bổ sung chữ ký cho khớp code |

## Kết luận theo component

| Component | Kết luận | Ghi chú |
|---|---|---|
| ExcerptPopout | **Đạt** (P2) | Trang tối 52 %, khung viền, bóng đổ, đẩy chậm đúng. Chữ nổi đọc rõ ở 720p. Hợp tông tư liệu |
| DossierCard | **Đạt** (P2) | Ảnh trái khung mảnh, 3 dòng gõ đúng mốc 0,6/2,0/3,4 s, có CardDrift + nền mờ. Chữ 44 px giá trị, nhãn 26 px |
| DualQuote | **Sửa P1** | Mờ 60 % câu trên và tô đỏ từ clash đúng. Thiếu sự kiện sau câu 2; nội dung demo không phải nguyên văn |
| BarCompare | **Sửa P1** | Có "Illustration" + nguồn, thanh chạy 0,8 s đúng; thang đo sai với % |
| PaperLineChart | **Đạt** (P2) | Đường vẽ dần, chấm đỏ + nhãn đúng mốc, có "Illustration". Cần trục Y trước khi dùng cho số thật |
| FramedFilm | **Đạt** | Khung print trắng, nghiêng −1,8°, bóng, đẩy chậm, caption + SourceTag. Đẹp nhất trong lô |
| ChapterCard bgSrc | **Đạt** (P2) | Nền trôi 1→1,06, không đứng yên; nền hơi rõ chữ |
| QuestionCard bgSrc | **Đạt** | Nền tối mờ trôi, 4 sự kiện trong 5 s |
| EpEndCard bgSrc | **Đạt** (P2) | Sự kiện 0,1/0,8/1,8/2,8 s; mở đầu tối 0,8 s |
| BigNumber equiv | **Đạt** (P2) | Có "Illustration · CPI estimate" góc trên trái, hộp viền đỏ. Số chưa kiểm |
| DateTag lg | **Đạt** | 64 px, gõ chữ ≈ 0,7 s, nằm dưới SourceTag, không đè. Đọc được trên điện thoại |

## Đọc được ở 1080p / điện thoại (suy từ code)

Chữ chính đều ≥ 38 px@1080 (DualQuote 60–62, BigNumber equiv 44, DossierCard 44, Bar nhãn 38), đọc được trên điện thoại. Nhãn nguồn/Illustration 22–30 px như quy ước cũ của kênh, nhỏ trên điện thoại nhưng không đổi so với tập 1–2. Không có chữ tràn mép trong 8 khung full-res đã xem.

## Tương thích tập 1–2 (diff 7814bd0)

`cards.tsx`/`type.tsx`: mọi prop mới (`bgSrc`, `dur` của ChapterCard, `equiv`, `size`) là tùy chọn. Nhánh mới chỉ chạy khi có truyền prop; `DateTag` mặc định `"sm"` giữ nguyên style cũ. Thay đổi duy nhất ở nhánh mặc định là thêm `overflow: hidden` vào gốc QuestionCard (không đổi hình trong khung). Commit không sửa file tập nào. **Đạt.** Báo cáo Anti có diff ảnh 10 khung, MAE ≤ 1,44 %; tôi chưa tự chạy lại.
