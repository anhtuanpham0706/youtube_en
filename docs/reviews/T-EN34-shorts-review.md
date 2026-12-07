**Đạt có điều kiện** (sửa P1 trước khi đăng) · P0: 0 · P1: 8 · P2: 7 · bản đầu, không có bản trước để so.

Soát 07/12/2026: `out/shorts/ep01-s1.mp4`, `ep01-s2.mp4`.

## Đã xem / đo / chưa kiểm
- **Đo:** cả hai 1080×1920, 30 fps; S1 45,7 s, S2 38,3 s; -14,2 LUFS; đỉnh -1,5 / -1,4 dBTP. Không có đoạn đứng hình ≥ 1 s (trừ thẻ kết S1 chỉ trôi rất nhẹ). Không có khoảng trống sự kiện > 5 s.
- **Giọng:** 5 chỗ cắt trong `narration.wav` đều ở khoảng lặng, không cắt ngang từ nào (theo `timing.json` và RMS hai bên mốc).
- **Xem:** contact sheet khoảng 1 khung mỗi 1,3–2 s cho toàn bộ hai bản, thêm vài khung tại chỗ nghi. Đọc `src/shorts/*`.
- **Chưa kiểm:** chưa nghe bằng tai (SFX so với giọng, nhịp nối); chưa thử trên điện thoại với giao diện Shorts thật; giấy phép ảnh và năm ảnh Ponzi kế thừa từ tập 1, không tra lại; clip AI chỉ xem khung rời, chưa soi lỗi tay/mặt từng khung.

## Lỗi

| Mốc | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| S1 15–16 s | "front stoop broke down" | Khoanh `padRect(mStoop.box)` ôm hợp của 2 dòng, thành elip khổng lồ cắt ngang chữ, tràn khung; không chỉ ra "the stoop broke down" | P1 | Thay `Circle` bằng `Highlight` theo `mStoop.rects`, `at = stoopAt` |
| S2 15–16 s | "wouldn't either" | `r_neither` khoanh cả đoạn 5 dòng, gạch đè lên chữ | P1 | `Highlight` theo `mNeither.rects`, bắt đầu ở `cue("S63","mention")`, lệch 0,25 s mỗi dòng |
| S2 28,8–29,2 s | "money was stolen" | Dấu chỉ sống khoảng 0,4 s trước khi cắt; chỉ tô "who could hint that the money", không tới chữ "tainted" | P1 | `at = cue("S73","prove")`; rect dòng 2 thành `[188,1750,1360,77]` |
| S2 22–25,5 s | "$250,000" | Màn hình ghi số tròn, bỏ "about". Train tr. 138 là $245,500, và trang 140 hiện ngay sau ghi 245,000 | P1 | `main="$250,000"` đổi thành `"≈ $250,000"` hoặc thêm dòng nhỏ "ABOUT" |
| S2 31–33 s | thẻ "In Canada · Under Guard" | "Under Guard" không có trong lời; trang nguồn ghi "kept there... on waiting orders", không nói có canh giữ | P1 | Đổi thành `"In Canada · Ammon's custody"`. Nên đổi `Box` (tràn mép phải) thành `Highlight` theo `mCustody.rects` |
| S2 0–2,6 s (cả 10,4–16,4 và 29–33 s) | câu mở "Billy..." | Khung đầu là trang chữ, 1/3 dưới là mảng giấy trống có vệt nối; dòng đang đọc nằm sát đáy chữ. Câu mở của Short trông như lỗi dàn trang, khoảng 12 s bị mảng trống | P1 | Cảnh mở: ghép đáy p136 với đầu p137 thành một ảnh dài, đưa dòng "Billy" lên khoảng 45% chiều cao. Các cảnh p137/p140: bật lại `clampEdges` hoặc ghép tương tự |
| S1 16–18 s và 31–33 s | "Nobody went home" / "strangest part" | Phim Edison cắt dọc chỉ còn xe ngựa và một người đứng trên vỉa hè vắng, ngược với lời; kịch bản yêu cầu "tư liệu đám đông". Hình rất vỡ khi phóng | P1 | Chọn đoạn phim đông người trong `public/stock-pd/` (hoặc đoạn khác của phim 1901), chỉnh `pos` theo đám đông |
| Gói đăng, mô tả S2 | `ep01-publish.md` | Sai thứ tự: "told him to flee... right after moving $250,000". Theo truyện, lời khuyên chạy có trước, chuyển tiền sau ("But first, the money") | P1 | "...his lawyer told him to flee to Canada, but first, about $250,000 went into the lawyer's name." |
| Khung cuối cả hai (S1 45,6 s; S2 38,2 s) | thẻ kết | Khung cuối đen (do `Math.ceil` dài hơn cảnh cuối 1 khung), sẽ nháy khi Shorts lặp | P2 | `EN_EP01_S*_DURATION = Math.round(total*FPS)` |
| S1 11–14 s | khắc đám đông 1890 | Nửa trên cháy trắng | P2 | `filter="contrast(1.1) brightness(1)"` |
| S1 36–38 s, S2 23–25 s | khung đỏ trên biên lai | `Box` rộng hơn khung hình, mất hai cạnh bên | P2 | S1 `focusV` rộng ≥ 1500 ở cuối; S2 thu rect còn khoảng `[300,1420,1100,330]` |
| S2 2,6–25,5 s | trang p137 | Dùng 4 lần (khoảng 13 s), lại làm nền thẻ kết S1; cảm giác lặp | P2 | Thay một cảnh (ví dụ "wouldn't either") bằng tư liệu khác, hoặc đổi crop rõ hơn |
| Cả hai | nhãn nguồn | Chữ 22 px khó đọc trên điện thoại, nằm đè tiêu đề trang sách | P2 | 28 px, nền đậm hơn |
| Cả hai | phụ đề | Từng chữ hiện thêm nên hộp căn giữa nhảy ngang liên tục | P2 | Giữ chỗ cả cụm, chữ chưa đọc để `visibility: hidden` |
| Gói đăng, mô tả S1 | Sources | Thiếu ảnh Ponzi (LoC), tranh 1890, áp phích 1896 | P2 | Thêm một dòng nguồn |

Ghi chú: dung lượng 88 MB và 74 MB (khoảng 15 Mbps) vẫn tải lên YouTube được; nếu cần gửi xem trên điện thoại thì nén bản dưới 30 MB. Clip AI có nhãn "AI illustration" và nằm trong kịch bản đã duyệt nên không tính lỗi định dạng; C02 dùng khoảng 2,4 s nguồn, đúng giới hạn.

Ảnh: `docs/reviews/img/T-EN34-v1/s1-stoop-film.png`, `s2-marks.png`.
