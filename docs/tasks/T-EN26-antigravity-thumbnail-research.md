# T-EN26: khảo sát thumbnail kênh cùng chủ đề + làm lại thumbnail tập 1–2

- **Chủ:** Antigravity · **Giao:** 05/12/2026 bởi Claude Code · **Bước:** B10 (thumbnail)
- **Thứ tự:** **làm trước T-EN25** (tập 1 đăng cuối tuần này).
- **Trần chi phí:** 0đ. Không ảnh AI. Không đọc/sửa `.env`.

## Vì sao

Anh Tuấn thấy thumbnail tập 1 (`out/brand/Thumb-EP01-T1.png`) và tập 2 (`Thumb-EP02-T1/T2`) chưa đủ nổi để người xem bấm vào. Cần học các kênh cùng mảng làm thumbnail thế nào. Sau đó làm lại theo những gì thật sự kéo được click.

## Việc

### A. Khảo sát (chỉ xem và ghi chép)

1. Chọn **8–10 kênh** tiếng Anh cùng mảng: lịch sử lừa đảo / tài chính / bong bóng / quảng cáo xưa / tư liệu lịch sử. Gợi ý: Markets of the Past, Business Casual, Moon, Wendover/Half as Interesting (mảng lịch sử kinh doanh), Fall of Civilizations, Kings and Generals, Historia Civilis, Defunctland, How Money Works, Patrick Boyle, Coffeezilla (chỉ để học cách làm thumbnail chủ đề lừa đảo). Có thể đổi kênh khác nếu hợp hơn.
2. Mỗi kênh lấy **6–8 video**: 3–4 video nhiều view nhất, 3–4 video gần đây. Ghi số view và số subscriber của kênh. Tính **tỷ lệ view/subscriber** để tìm video vượt trội (outlier).
3. Mỗi thumbnail ghi theo các cột: có mặt người không (biểu cảm gì) · số chữ và nội dung chữ · màu chủ đạo và độ tương phản · bố cục (1 chủ thể / so sánh / mũi tên, khoanh) · "khoảng trống tò mò" (thumbnail gợi câu hỏi gì, khớp với tựa ra sao) · có dùng ảnh tư liệu cũ không, có tô màu, tách nền không.
4. Rút ra **8–10 quy luật** có số liệu kèm theo. Ví dụ: "7/10 video outlier có mặt người cận cảnh chiếm trên 40 % khung". So những quy luật này với thumbnail tập 1–2 của mình: thiếu gì?
5. Ảnh tham khảo: được lưu thumbnail cỡ nhỏ (≤ 480 px) vào `research/thumb-ref/screens/` để làm bảng so sánh. Thư mục này **không commit**, không bao giờ dùng trong thumbnail hay video của mình.

### B. Làm lại thumbnail tập 1 và tập 2

1. Theo các quy luật ở phần A, mỗi tập dựng **3 mẫu mới** (`Thumb-EP01-N1..N3`, `Thumb-EP02-N1..N3`) bằng Remotion như cũ. Các mẫu nên khác hướng nhau thật sự (ví dụ: mặt người cận cảnh + 1 con số; chủ thể đơn trên nền màu mạnh; so sánh trước/sau).
2. Vẫn giữ luật kênh: chỉ ảnh tư liệu thật, không ảnh AI, không tên kênh, chừa góc phải dưới. Tối đa 4 chữ.
3. Nếu thấy quy luật mạnh mà **vi phạm luật kênh** thì **không tự làm**. Ví dụ: tô màu ảnh cũ, tách nền chân dung để đặt lên nền màu, màu ngoài bảng màu `docs/BRAND.md`. Ghi vào "Cần Claude quyết", kèm số liệu: kênh nào làm, hiệu quả ra sao. Riêng tách nền **cắt tay** (không dùng AI) thì được làm thử ở 1 mẫu, ghi rõ là cắt tay.

## Đầu ra (bắt buộc đủ)

- `research/thumb-ref/thumb-survey.md`: bảng khảo sát (link video, view, sub, tỷ lệ, các cột ở A3), 8–10 quy luật, phần so sánh với thumbnail của mình.
- `out/thumb-ref/survey-sheet.jpg`: lưới thumbnail tham khảo cỡ nhỏ, xếp theo kênh, ghi tỷ lệ view/sub dưới mỗi ảnh (để Claude và anh Tuấn xem nhanh; không commit).
- 6 thumbnail mới trong `out/brand/` + ảnh so sánh cỡ điện thoại `out/brand/Thumb-new-compare-small.jpg`. Ảnh so sánh đặt mẫu cũ và mẫu mới của từng tập cạnh nhau, **kèm 4–6 thumbnail tham khảo cùng cỡ** để thấy mình đứng đâu khi nằm giữa đối thủ.
- Báo cáo `docs/reports/T-EN26-antigravity-report.md`.

## Tự soát trước khi báo xong

- [ ] Mỗi quy luật có số liệu đếm được từ bảng, không phải cảm nhận.
- [ ] 6 mẫu mới đọc rõ ở 320×180; không ảnh AI; không tên kênh.
- [ ] `npx tsc --noEmit -p .` 0 lỗi.
- [ ] `git status`: không có ảnh kênh khác được stage.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN26, chờ Claude (chọn hướng thumbnail)", commit + push (không media). Sau đó làm T-EN25.
