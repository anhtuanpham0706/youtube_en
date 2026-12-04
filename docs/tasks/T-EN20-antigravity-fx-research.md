# T-EN20: tham khảo hiệu ứng dựng của kênh khác + gom thêm phim tư liệu PD (dùng cho các tập sau)

- **Chủ:** Antigravity · **Giao:** 04/12/2026 bởi Claude Code · **Bước:** nghiên cứu, ngoài B0–B10
- **Thứ tự:** làm **sau T-EN19**, hoặc xen vào lúc máy đang render v2.
- **Trần chi phí:** 0đ. Không ảnh/video AI. Không đọc/sửa `.env`.

## Mục đích

Tập 1–2 đang dùng bộ hiệu ứng trong `src/en-fx/` (Ken Burns, Desk/Clipping, Highlight/Circle/Box, PullQuote, BigNumber, DateTag, FilmClip, LightLeak…). Cần biết các kênh tư liệu lịch sử làm tốt hơn mình ở đâu, để Claude chọn hiệu ứng mới, ghi rõ hiệu ứng nào dùng cho loại cảnh nào. Cần thêm một kho phim tư liệu PD để cảnh đông người và cảnh mở sinh động hơn.

## Đầu vào

- Bộ hiệu ứng đang có: `src/en-fx/` (đọc tên export, không cần đọc hết code).
- Luật hình và nhịp: `docs/CHANNEL.md` mục "Định dạng" và "Luật nội dung"; `.agents/skills/style-archival-crowd-doc/SKILL.md`.
- Lỗi hay gặp: `docs/reviews/T-EN16-ep01-v5c-cut-review.md`, `docs/reviews/T-EN18-ep02-v1-cut-review.md` (cảnh đứng yên, đầu thẻ trống).

## Việc

### A. Phân tích hiệu ứng (chỉ xem và ghi chép)

1. Chọn **6–8 kênh** YouTube tiếng Anh làm tư liệu lịch sử bằng ảnh và tài liệu lưu trữ, ưu tiên mảng tiền bạc/lừa đảo/quảng cáo xưa (ví dụ kiểu kênh: phim tư liệu ngắn dùng ảnh và báo cũ, kênh kể chuyện tài chính lịch sử, kênh video-essay dùng tư liệu lưu trữ). Mỗi kênh xem **1–2 video** nhiều view gần đây.
2. Mỗi kênh ghi: tên kênh, link video, **mốc thời gian** (mm:ss) của từng hiệu ứng đáng học, và mô tả ngắn hiệu ứng làm gì (chuyển động, thời lượng, âm thanh đi kèm).
3. Gom hiệu ứng theo **loại cảnh** của mình: cảnh mở (cold open), giới thiệu nhân vật, trang báo/tài liệu, trích dẫn, con số/tiền, mốc thời gian/bản đồ, đám đông, tòa án/kết cục, chuyển phần (chapter), câu hỏi cho người xem, màn kết.
4. Mỗi hiệu ứng ghi thêm:
   - **Mình đã có chưa?** Ghi tên component `src/en-fx` tương ứng hoặc "chưa có".
   - **Làm được bằng Remotion không, khó cỡ nào?** Ghi dễ / vừa / khó, cần thư viện hay asset gì.
   - **Có hợp luật kênh không?** Không AI, chỉ tư liệu PD trước 1931, đồ họa tự dựng phải ghi "Illustration".
5. **Không** tải video của kênh khác, không cắt đoạn hay ảnh của họ để dùng trong video mình. Để minh họa, chỉ ghi link + mốc thời gian. Nếu thật cần ảnh chụp màn hình để tự tham khảo thì tối đa 1 ảnh/hiệu ứng, lưu ở `research/fx-ref/screens/` (thư mục này **không commit**).

### B. Gom phim tư liệu public domain

1. Tìm phim **trước 1931, PD rõ ràng**. Nguồn: Library of Congress (loc.gov, ví dụ phim Edison, Paper Print Collection), National Archives (NARA), Prelinger trên archive.org (chỉ bản do Prelinger/thư viện đăng, **không** bản chép lại có watermark của hãng stock như Framepool, Getty, British Pathé, Periscope).
2. Ưu tiên cảnh hợp chủ đề kênh: đám đông/hàng người, phố tài chính và ngân hàng, sàn chứng khoán, chợ và hội chợ, người bán hàng rong/quảng cáo, đường phố thành phố Mỹ 1895–1930, tàu hỏa, nhà máy, tòa án/cảnh sát.
3. Mỗi phim trước khi tải phải mở xem thu nhỏ cả đoạn: **không watermark, không logo, không chữ chèn hiện đại**. Có thì bỏ.
4. Tải về `public/stock-pd/<chủ-đề>/` (không commit media). Mục tiêu **15–25 đoạn**.
5. Mỗi đoạn ghi một dòng vào `research/fx-ref/stock-pd.md`: file, tựa gốc, năm, nơi quay, URL item, căn cứ PD (vd "LoC: no known restrictions"), thời lượng, mốc đoạn dùng được, cảnh hợp (vd "đám đông/bank run").

## Đầu ra (bắt buộc đủ)

- `research/fx-ref/fx-catalog.md`: bảng hiệu ứng theo loại cảnh, cột: hiệu ứng · kênh + link + mốc · mô tả · đã có (component) / chưa · độ khó Remotion · hợp luật? Cuối file viết **top 10 hiệu ứng nên thêm** theo ý Anti, xếp theo lợi ích/công sức.
- `research/fx-ref/stock-pd.md` + media trong `public/stock-pd/` (không commit).
- Contact sheet thu nhỏ các phim đã gom: `out/stock-pd/sheet-*.jpg`, mỗi đoạn 3–4 khung, có ghi tên file trên khung.
- Báo cáo `docs/reports/T-EN20-antigravity-report.md` theo mẫu `docs/templates/report.md`.

## Tự soát trước khi báo xong

- [ ] Mỗi hiệu ứng trong catalog có link + mốc thời gian thật (mở được).
- [ ] Không file nào của kênh khác trong repo hay `public/`.
- [ ] Mọi phim trong `public/stock-pd/` có dòng nguồn PD và đã xem thu nhỏ: không watermark.
- [ ] `git status` không có media được stage.

## Không làm

- Không sửa `src/en-fx/` hay code tập 1–2 trong task này: Claude sẽ chọn hiệu ứng rồi giao task cài sau.
- Chỗ không chắc giấy phép thì ghi vào "Cần Claude quyết", không tải.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN20, chờ Claude (tổng hợp hiệu ứng)", commit + push (không media).
