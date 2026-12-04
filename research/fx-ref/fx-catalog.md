# Catalog hiệu ứng dựng — Tham khảo 8 kênh tư liệu lịch sử & tài chính (T-EN20)

- **Nguồn khảo sát:** 8 kênh YouTube tiếng Anh cùng ngách tư liệu lịch sử / tài chính / lừa đảo / video-essay (chỉ xem lưới storyboard & metadata, không tải video).
  1. **Markets of the Past** — [1987 Stock Market Crash](https://www.youtube.com/watch?v=DYqKaCZlR1E), [China/Taiwan](https://www.youtube.com/watch?v=lUCZm3nAPjI)
  2. **Business Casual** — [How Rockefeller Built His Trillion Dollar Oil Empire](https://www.youtube.com/watch?v=9saLsvWcppw)
  3. **LEMMiNO** — [The Enduring Mystery of Jack the Ripper](https://www.youtube.com/watch?v=lADBHDg-JtA)
  4. **Johnny Harris** — [Gold Explained, Finally](https://www.youtube.com/watch?v=XXpqejgnaB0)
  5. **Vox** — [The hidden history of "Hand Talk"](https://www.youtube.com/watch?v=qtSsbnR1Evs)
  6. **Defunctland** — [The Absolute Debacle of 'Person of the Century'](https://www.youtube.com/watch?v=X8nwrzf0OzA)
  7. **BobbyBroccoli** — [Toronto VS the Mayor of Toronto](https://www.youtube.com/watch?v=ZVzRMrLmQCc)
  8. **How Money Works** — [Why The Market Cared About Jensen Huang](https://www.youtube.com/watch?v=Twk1VhXwxRI)

---

## Bảng hiệu ứng theo 11 loại cảnh

### 1. Cảnh mở (Cold open)

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Tranh khắc cổ tách lớp + chữ chìm giữa cảnh** | LEMMiNO ([lADBHDg-JtA](https://www.youtube.com/watch?v=lADBHDg-JtA&t=20s), `0:20–0:40`) | Tranh khắc London 1888 đẩy chậm kèm hạt tuyết/bụi rơi nhẹ; chữ địa danh-năm (`LONDON 1888`) mờ dần sau đường chân trời; tiếng gió/ambient trầm | Chưa có (mới có `ImageCamera` + `DateTag`) | Vừa (CSS mask/layer + particle nhẹ) | Có (tranh PD trước 1931) |
| **Tờ báo toàn trang nổi 3D → lao thẳng vào tít đỏ** | Markets of the Past ([DYqKaCZlR1E](https://www.youtube.com/watch?v=DYqKaCZlR1E&t=30s), `0:30–0:40`) | Trang nhất đặt đứng có đổ bóng mềm trên nền sáng, nghiêng nhẹ rồi zoom nhanh (0,8 s) vào dòng tít + highlight đỏ `A DROP OF 22.6%`; SFX giấy lật + whoosh nhẹ | Có một phần (`ImageCamera` + `Highlight` vàng) | Dễ (thêm `Desk` + `Highlight` màu đỏ + perspective tilt) | Có (báo PD) |
| **Montage cắt nhanh 2–3 s phim tư liệu đen trắng** | Johnny Harris ([XXpqejgnaB0](https://www.youtube.com/watch?v=XXpqejgnaB0&t=0s), `0:00–0:15`) | Nối 3–4 đoạn phim lưu trữ đen trắng 1–2 s/cảnh, nhịp cắt dồn vào câu móc; SFX máy chiếu/tiếng trống trầm | Có (`FilmClip`) | Dễ (cần thêm kho phim PD ở phần B) | Có (phim PD) |

### 2. Giới thiệu nhân vật

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Hồ sơ nhân vật (Dossier / Profile Card)** | LEMMiNO ([lADBHDg-JtA](https://www.youtube.com/watch?v=lADBHDg-JtA&t=210s), `3:30`) | Ảnh chân dung khắc nét đóng khung đỏ bên trái; bên phải gõ lần lượt thông tin (`Name / Age / Born / Role`) theo nhịp lời, nền tối; SFX đánh máy nhẹ | Chưa có (mới có `LowerThird`) | Dễ (SVG/HTML card + `CardDrift`) | Có (ảnh PD + nhãn nguồn) |
| **Ảnh Polaroid + mũi tên vẽ tay chỉ chú thích** | Markets of the Past ([DYqKaCZlR1E](https://www.youtube.com/watch?v=DYqKaCZlR1E&t=80s), `1:20`) | Ảnh chân dung khung trắng đặt nghiêng trên nền sáng, mũi tên cong tự vẽ (0,5 s) chỉ sang tên/vai trò; SFX bút sột soạt (`pen`) | Chưa có (có `Print`, chưa có mũi tên vẽ tay) | Dễ (SVG `stroke-dashoffset` arrow) | Có |
| **2.5D Parallax tách chân dung (foreground/background)** | Business Casual ([9saLsvWcppw](https://www.youtube.com/watch?v=9saLsvWcppw&t=45s), `0:45–0:55`) | Chân dung tách nền trượt chậm ngược chiều nền mờ, tên nhân vật cỡ lớn nằm kẹp giữa 2 lớp tạo chiều sâu | Chưa có | Khó (cần cắt tay PNG alpha cho từng chân dung; không dùng AI cutout nếu chưa duyệt) | Có điều kiện (chỉ khi cắt tay, không AI) |
| **Ghép đôi chân dung cổ (Archival Diptych)** | Vox ([qtSsbnR1Evs](https://www.youtube.com/watch?v=qtSsbnR1Evs&t=16s), `0:16–0:17`) | Hai ảnh cổ đặt cạnh nhau (chia đôi không viền dày), mỗi ảnh trôi zoom nhẹ ngược hướng (2–3 s) | Có một phần (`SplitCompare`) | Dễ | Có |

### 3. Trang báo / tài liệu

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Mẩu báo xé xếp lớp trên bàn + highlight nối tiếp** | How Money Works ([Twk1VhXwxRI](https://www.youtube.com/watch?v=Twk1VhXwxRI&t=20s), `0:20–0:35`) | 2–3 mẩu báo xé mép đáp nối tiếp trên bàn có bóng đổ sâu (mỗi mẩu lệch góc ±3°), highlight kéo ngang ngay khi vừa đáp; SFX `paper` + `pen` | Có một phần (`Desk` + `Clipping`, chưa có `ClippingStack` xếp nhiều mẩu + auto-dim mẩu cũ) | Dễ | Có |
| **Vòng khoanh bút chì/mực vẽ tay cận cảnh** | Vox ([qtSsbnR1Evs](https://www.youtube.com/watch?v=qtSsbnR1Evs&t=19s), `0:19–0:21`) | Từ toàn trang đặt trên nền đen, zoom thẳng vào đoạn tin rồi khoanh tròn bằng nét mực đen/đỏ thô (0,6 s); SFX bút chì | Có (`Circle` + `ImageCamera`) | Dễ | Có |
| **Băng chữ/đoạn trích nổi khỏi trang (Pop-out Excerpt)** | BobbyBroccoli ([ZVzRMrLmQCc](https://www.youtube.com/watch?v=ZVzRMrLmQCc&t=120s), `2:00`) | Phần trang tài liệu phía dưới tối đi (dim 50%), đúng đoạn văn đang đọc bật nổi phóng to 1,15× với bóng đổ ở giữa trên | Chưa có (mới có `Spotlight` làm tối xung quanh nhưng không bật nổi khối chữ) | Dễ (overlay crop + shadow + scale spring) | Có |
| **Thư viện ảnh/tài liệu trượt ngang (Archival Strip)** | LEMMiNO ([lADBHDg-JtA](https://www.youtube.com/watch?v=lADBHDg-JtA&t=90s), `1:30–1:40`) | 3 khung tài liệu viền trắng xếp gối nhau trượt từ phải sang trái theo từng câu (mỗi ảnh 2–3 s), góc dưới phải ghi số nguồn `[1888]` | Chưa có (`PrintStack` hiện đặt rải cố định, chưa trượt ngang theo trục) | Dễ | Có |

### 4. Trích dẫn

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Đối chiếu 2 trích dẫn mâu thuẫn (Dual Quote)** | LEMMiNO ([lADBHDg-JtA](https://www.youtube.com/watch?v=lADBHDg-JtA&t=190s), `3:10–3:20`) | 2 câu trích xếp trên–dưới trên nền tối, từ khóa mâu thuẫn tô màu đỏ, ghi rõ tên + ngày nguồn dưới mỗi câu; câu 1 mờ nhẹ khi câu 2 hiện | Chưa có (mới có `PullQuote` 1 câu) | Dễ (mở rộng `PullQuote` hoặc thêm `DualQuote`) | Có |
| **Chữ chạy phóng lớn nhịp mạnh (Kinetic Type Punch)** | Defunctland ([X8nwrzf0OzA](https://www.youtube.com/watch?v=X8nwrzf0OzA&t=120s), `2:00`, `2:40`) | Cụm từ ngắn 2–4 chữ phóng tràn khung ngang, đổi cỡ đột ngột đúng trọng âm lời đọc; SFX `thud` | Chưa có (`KeywordStack` hiện nhỏ và cố định góc) | Dễ | Có (dùng tiết chế ở câu chốt) |

### 5. Con số / tiền

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Quy đổi giá trị tiền theo lạm phát (Then → Today)** | Business Casual ([9saLsvWcppw](https://www.youtube.com/watch?v=9saLsvWcppw&t=110s), `1:50`) | Đặt số tiền gốc (`$0.50`) trên sổ cái/quảng cáo cổ, ngay cạnh hiện hộp quy đổi (`≈ $18 today`) theo nhịp lời; SFX `tick` | Chưa có (`BigNumber` mới hiện 1 số) | Dễ (thêm `equiv` prop vào `BigNumber`) | Có (ghi rõ "Illustration · CPI estimate" và kiểm fact-check) |
| **Biểu đồ thanh ngang tối giản (Minimal Dark Bar)** | Markets of the Past ([DYqKaCZlR1E](https://www.youtube.com/watch?v=DYqKaCZlR1E&t=60s), `1:00`, `3:40–3:50`) | Nền lưới tối, 2–3 thanh ngang chạy từ trái sang phải (0,8 s), số lớn bên phải chạy đồng thời, thanh nhấn màu đỏ; nhãn nguồn góc trên phải | Chưa có trong `en-fx` (hiện viết tay từng tập trong `Parts.tsx`) | Dễ (chuẩn hóa thành `BarCompare` trong `src/en-fx`) | Có (ghi "Illustration" + nguồn) |
| **Biểu đồ đường vẽ theo thời gian trên giấy (Paper Line Chart)** | How Money Works ([Twk1VhXwxRI](https://www.youtube.com/watch?v=Twk1VhXwxRI&t=40s), `0:40`, `1:30`) | Đường giá/số liệu tự vẽ từ trái sang phải trên nền giấy nghiêng đặt trên bàn, mốc đỉnh/đáy bung chấm đỏ + nhãn ngày | Chưa có | Dễ–Vừa (SVG `stroke-dashoffset` + `Desk`) | Có (ghi "Illustration" + nguồn) |
| **Khối so sánh quy mô 2D/3D (Scale Block)** | BobbyBroccoli ([ZVzRMrLmQCc](https://www.youtube.com/watch?v=ZVzRMrLmQCc&t=190s), `3:10`) | 3 cột hình khối đứng ghi con số lớn (`47.1 / 35.6 / 11.7`) bật từ dưới lên theo thứ tự lời đọc | Chưa có | Dễ (SVG isometric/2D bars) | Có (ghi "Illustration") |

### 6. Mốc thời gian / bản đồ

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Bản đồ cổ tối hóa + phối cảnh 2.5D + đường đo khoảng cách** | LEMMiNO ([lADBHDg-JtA](https://www.youtube.com/watch?v=lADBHDg-JtA&t=220s), `3:40–4:00`) | Bản đồ thành phố cổ chuyển sang tông tối (invert/low-key), nghiêng `rotateX(25deg)`, đánh dấu 2 điểm đỏ + vẽ đường nối + hiện khoảng cách (`275 METERS`) | Có một phần (`Pin`, `Route` nhưng chưa có chế độ 2.5D tilt & nhãn đo) | Vừa (CSS `perspective` + `Pin`/`Route` sẵn có) | Có (bản đồ PD trước 1931) |
| **Lưới lịch phóng to từng tháng/ngày (Calendar Grid Zoom)** | BobbyBroccoli ([ZVzRMrLmQCc](https://www.youtube.com/watch?v=ZVzRMrLmQCc&t=20s), `0:20–0:40`) | Hiển thị lưới 12 ô tháng của 1 năm (`2010`), camera lao thẳng vào ô tháng `DEC` rồi mở ra sự kiện bên trong ô; SFX `whoosh` + `tick` | Chưa có | Dễ–Vừa (Grid SVG/HTML + camera scale/translate) | Có (ghi "Illustration") |
| **Bản đồ đường bay + hộp chú thích có đường dẫn (Map Callout)** | Markets of the Past ([DYqKaCZlR1E](https://www.youtube.com/watch?v=DYqKaCZlR1E&t=150s), `2:30–3:00`) | Đường cong vẽ nối 2 thành phố trên bản đồ tối, điểm đến bung hộp chú thích nhỏ nối bằng vạch trắng sắc nét | Có một phần (`Pin`, `Route`) | Dễ | Có (bản đồ PD/tự vẽ ghi "Illustration") |
| **Địa danh + năm lồng vào ảnh phố cổ** | Business Casual ([9saLsvWcppw](https://www.youtube.com/watch?v=9saLsvWcppw&t=80s), `1:20–1:35`) | Chữ địa danh (`MORAVIA, NY · 1843`) cỡ lớn đặt ngay trong khung ảnh phố cổ (không ép vào góc trên trái nhỏ xíu) | Có một phần (`DateTag` nhỏ góc trên trái) | Dễ (thêm variant `DateTag` cỡ lớn / vị trí tùy chọn) | Có |

### 7. Đám đông

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Phim đám đông đóng khung nổi trên nền lưới sáng (Framed Footage)** | Markets of the Past ([DYqKaCZlR1E](https://www.youtube.com/watch?v=DYqKaCZlR1E&t=100s), `1:40`, `2:00`) | Thay vì full-screen đen trắng liên tục, đặt clip phim đám đông vào khung chữ nhật có bóng đổ trên nền giấy/lưới sáng để đổi nhịp thị giác | Chưa có (`FilmClip` hiện luôn full-bleed) | Dễ (bọc `FilmClip` trong khung `Print`/card) | Có (phim PD) |
| **Chữ số/nhãn đè lệch trái trên phim đám đông tối nhẹ** | Markets of the Past ([DYqKaCZlR1E](https://www.youtube.com/watch?v=DYqKaCZlR1E&t=200s), `3:20`) | Phim/ảnh đám đông hạ sáng 45%, phủ gradient trái→phải, đặt con số lớn + 1 dòng chú thích sắc nét ở 1/3 trái | Có một phần (`KeywordStack`) | Dễ | Có |

### 8. Tòa án / kết cục

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Bộ đếm đồng hồ / thời gian trôi (Flip/Digital Counter)** | Defunctland ([X8nwrzf0OzA](https://www.youtube.com/watch?v=X8nwrzf0OzA&t=30s), `0:30–0:40`, `2:50`) | Đồng hồ đếm số năm/ngày nhảy nhanh rồi dừng phựt ở mốc tuyên án/phá sản; SFX `tick` dồn + `thud` | Chưa có (mới có `BigNumber` đếm tuyến tính) | Dễ (component `YearCounter` / `Odometer`) | Có (ghi "Illustration", dùng font chữ in cổ thay vì LED neon) |
| **Bảng tổng kết sự kiện kiểu hồ sơ đóng dấu** | LEMMiNO ([lADBHDg-JtA](https://www.youtube.com/watch?v=lADBHDg-JtA&t=150s), `2:30–2:40`) | Nền tối mờ, sơ đồ đơn giản nối mốc thời gian ngắn (2 khung giờ liền kề) + thẻ kết quả đóng khung đỏ | Có một phần (`CourtQuote`, `Stamp`) | Dễ | Có |

### 9. Chuyển phần (Chapter)

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Thẻ chương đè lên nền bản đồ/tư liệu tối mờ trôi chậm** | LEMMiNO ([lADBHDg-JtA](https://www.youtube.com/watch?v=lADBHDg-JtA&t=80s), `1:20`) | Thay vì nền giấy trơn, nền là bản đồ/tư liệu của chính chương đó hạ sáng 25% và trôi chậm; chữ `CHAPTER I` hiện giữa, fade mượt (2 s) | Có một phần (`ChapterCard` hiện dùng nền `C.paper` trơn) | Dễ (thêm optional `bgSrc` cho `ChapterCard`) | Có |
| **Thẻ chương kết hợp khung ảnh tư liệu xoay nghiêng** | BobbyBroccoli ([ZVzRMrLmQCc](https://www.youtube.com/watch?v=ZVzRMrLmQCc&t=210s), `3:30–3:40`) | Tiêu đề `PART 2` cỡ lớn ở nửa dưới, nửa trên hiện 1–2 ảnh tư liệu chính của chương đáp vào nghiêng nhẹ | Chưa có | Dễ | Có |

### 10. Câu hỏi cho người xem

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Khung bí ẩn có dấu `?` trên ảnh mờ chuyển động** | Defunctland ([X8nwrzf0OzA](https://www.youtube.com/watch?v=X8nwrzf0OzA&t=190s), `3:10–3:20`, `3:50`) | Đặt khung viền trắng/đỏ sáng quanh ảnh bóng mờ có dấu `?` phóng nhẹ dần (tránh cảm giác nền đen trơn đứng yên như lỗi S75/S84) | Có một phần (`QuestionCard` hiện nền đen trơn `C.ink`) | Dễ (thêm optional `bgSrc` mờ + `CardDrift` cho `QuestionCard`) | Có |

### 11. Màn kết

| Hiệu ứng | Kênh + link + mốc | Mô tả (chuyển động, thời lượng, âm thanh) | Đã có (`src/en-fx`) | Độ khó Remotion | Hợp luật? |
|---|---|---|---|---|---|
| **Màn kết kéo dài chuyển động chậm + 2 thẻ tư liệu xếp lớp** | LEMMiNO ([lADBHDg-JtA](https://www.youtube.com/watch?v=lADBHDg-JtA&t=240s), `4:00`) + Defunctland ([X8nwrzf0OzA](https://www.youtube.com/watch?v=X8nwrzf0OzA&t=230s), `3:50–4:00`) | Nền tối có họa tiết/ảnh mờ trôi chậm, các thẻ tư liệu/tập kế tiếp đáp nối tiếp (mỗi 2–3 s có sự kiện) + danh sách nguồn cuộn/hiện gọn | Có (`EpEndCard` vừa thêm `midThumb` + `CardDrift` ở T-EN22) | Dễ (thêm optional nền mờ trôi chậm để không bao giờ bị máy chấm đứng yên) | Có |

---

## Top 10 hiệu ứng nên thêm vào `src/en-fx` (xếp theo lợi ích / công sức)

1. **`ExcerptPopout` (Đoạn báo bật nổi khỏi trang mờ)** — *Lợi ích: Rất cao · Công sức: Dễ.* Giải quyết dứt điểm cảm giác "đọc trang sách phẳng" ở các cảnh `doc()` dài; làm nổi bật đúng 2–3 dòng đắt giá nhất mà không bị rối mắt.
2. **`DossierCard` (Hồ sơ nhân vật kiểu LEMMiNO)** — *Lợi ích: Rất cao · Công sức: Dễ.* Thay cho việc chỉ dùng `LowerThird` lặp đi lặp lại khi giới thiệu nhân vật mới (rất hợp tập 3 Ponzi và các tập sau).
3. **`BarCompare` (Biểu đồ thanh ngang tối giản trên nền tối/giấy)** — *Lợi ích: Rất cao · Công sức: Dễ.* Tập 1 và 2 đều phải viết tay biểu đồ trong `Parts.tsx`; chuẩn hóa thành component dùng chung giúp dựng tập 3–5 nhanh hơn và đồng bộ thẩm mỹ.
4. **`BigNumber` bản quy đổi lạm phát (`equiv` prop: gốc → giá trị hôm nay)** — *Lợi ích: Cao · Công sức: Rất dễ.* Kênh chuyên chuyện tiền bạc thế kỷ 19–20; hiện thêm mức quy đổi sang tiền hôm nay tăng mạnh sức nặng con số (ghi rõ nhãn `Illustration`).
5. **`FramedFilmClip` (Phim tư liệu đóng khung nổi trên nền giấy/bàn)** — *Lợi ích: Cao · Công sức: Rất dễ.* Phá vỡ sự đơn điệu khi ghép nhiều cảnh phim đen trắng full-screen; kết hợp tuyệt vời với kho phim PD phần B.
6. **`ChapterCard` & `QuestionCard` có nền tư liệu mờ trôi chậm (`bgSrc`)** — *Lợi ích: Cao · Công sức: Rất dễ.* Xóa bỏ triệt để lỗi "màn đen/giấy trơn đứng yên" mà cut-reviewer đã bắt ở cả tập 1 và tập 2.
7. **`DualQuote` (Đối chiếu 2 câu trích dẫn mâu thuẫn)** — *Lợi ích: Cao · Công sức: Dễ.* Cực hợp cho kênh vạch trần lừa đảo: đặt lời hứa quảng cáo bên trên, lời tuyên án/sự thật bên dưới, tô đỏ từ khóa mâu thuẫn.
8. **`PaperLineChart` (Biểu đồ đường vẽ theo thời gian trên nền giấy)** — *Lợi ích: Cao · Công sức: Vừa.* Rất cần cho tập 3 (đường tăng tiền gửi Ponzi rồi sụp đổ) và tập 5 (giá đất Florida).
9. **`CalendarZoom` (Lưới lịch 12 tháng phóng vào đúng ngày/tháng sự kiện)** — *Lợi ích: Trung bình–Cao · Công sức: Vừa.* Sinh động hơn nhiều so với `DateTag` gõ chữ ở các mốc biến cố dồn dập trong 1 năm (như 8 tháng bùng nổ của Ponzi năm 1920).
10. **`Map25D` (Bản đồ cổ tối hóa nghiêng phối cảnh 2.5D + đường đo khoảng cách)** — *Lợi ích: Cao · Công sức: Vừa.* Nâng cấp các cảnh bản đồ (từ `RiMaMap` / `ProvidenceMailMap` phẳng) lên đẳng cấp tài liệu điều tra kiểu LEMMiNO bằng CSS `perspective` trên bản đồ PD thật.
