**Đạt.** P0: 0 · P1: 0 · P2: 2 (mới, nhỏ, không chặn đăng). So với v4 (5 P1 + 6 P2): đóng cả 5 P1 và 6 P2. Không thấy thụt lùi ngoài các cảnh đã sửa.

# T-EN32c: soát hẹp tập 2 v5 (cut-reviewer, 07/12/2026)

## Đã xem / đo bằng máy / chưa kiểm được
- **Lấy từ `soat-v5/soat.md` và báo cáo, không đo lại:**
  - Bản chính: 1920×1080, 30 fps, 10:23,8, −14,6 LUFS, đỉnh −1,4. Máy báo 0 khung đen, 0 đứng hình ≥ 6 s, 0 đoạn tắt tiếng ≥ 4 s.
  - Bản điện thoại: tôi đo được 23,8 MB (< 30 MB). Âm lượng −14,3 LUFS / −1,7 dBTP lấy theo báo cáo.
- **Tự đo:**
  - So frame 64×36 ở 10 fps giữa v4 và v5, cả hai bản trích cùng một cách. Độ lệch tốt nhất là 0 khung, MAE trung bình 1,9/255.
  - Vùng khác nhau (chênh trung bình > 1 hoặc có điểm ảnh > 40): 23,8–25,6 · 117,5–122,6 · 283,9–289,9 · 316,3–319,0 · 355,8–364,7 · 369,7–374,8 · 458,2–461,1 · 483,7–486,8 · 521,7–538,4 s. Tất cả đều là cảnh sửa có chủ đích.
  - Ngoài các vùng đó chỉ có 1 khung lệch, ở 167,0 s (0,1 s, nhiễu nén ở chuyển cảnh). Phần không đổi kế thừa kết luận của review v4.
  - Đứng hình ở v5: không chỗ nào < 0,15 kéo dài > 1 s, và không chỗ nào < 0,3 kéo dài > 1,5 s. Khung tối: dài nhất 0,3 s (khung chuyển cảnh, giống v4).
  - Đối chiếu `cue()` mới trong `git diff accf51d..HEAD` với `timing.json` cho S49, S51, S61 và S71. Khoảng không có sự kiện dài nhất trong các cảnh sửa: S49 3,2 s · S51 2,6 s · S61 2,75 s · S71a 4,0 s (521,8 → 525,8) · S71b 3,25 s. Tất cả < 5 s.
  - `git diff accf51d..HEAD`: không đổi `src/en-fx`, `src/brand`, `EnEp01*` hay `public/en-ep01`.
- **Đã xem bằng mắt:**
  - `sheet-v5-fix.jpg` (24 mốc).
  - Khung đơn 480 px ở các giây 142 · 286,5 · 317,5 · 459 · 581.
- **Chưa kiểm được:**
  - Chưa nghe bằng tai.
  - Chưa render lại khung tập 1 (không cần, xem tiêu chí 4).
  - `.srt` không đổi so với v4 nên không soát lại.

## Theo tiêu chí
1. **Đóng lỗi v4: đủ 11/11.**
   - `nj_title` đã về đúng dòng tiêu đề, kiểm trên hình ở cả 3 cảnh:
     - 0:24,5 popout đủ chữ "Misbranding of 'Clark Stanley's Snake Oil Liniment.'"
     - 8:05 gạch dưới đúng dòng.
     - 8:47 khung đúng dòng, không cắt chữ.
     - Cờ `locked` có trong `marks-spec.json`.
   - S71b (8:50): nguồn ghi "Federal charge, as summarized in N.J. 4944 (1917)". Lời cũng nói "they said… claimed", nên khớp với nguồn.
   - S49:
     - 5:57,5 popout đủ "this Contract is void, if any law is enacted by your".
     - 5:59,4 chuyển sang popout `gaf6_restrict`. Dấu hiện lúc 6:01,3, đúng chữ "manufacture".
   - S71a/b: câu trích hiện lúc 529,75 s, đúng chữ "said". Chữ "remedy" đỏ lúc 533,0 s, đúng lời.
   - S61: câu trên hiện lúc 460,75 s, đúng chữ "Supreme". Chữ "contents" đỏ lúc 463,5 s, đúng chữ "medicine".
   - S18b (2:00,5): đã bỏ `CHICAGO · 1893`.
   - S41 (4:46): hết khoảng giấy trắng và hết phụ đề che chú thích. Nhãn "(illustrative)" vẫn còn trong dòng nguồn.
   - S38 (4:22,5): dòng nguồn có thêm "Clark Stanley's Snake Oil Liniment, c. 1905 · CC0".
   - S51 (6:11–6:14):
     - Mẩu báo đúng đoạn có "South Sea Bubble".
     - Highlight "refuse their pages" hiện ở chữ "refused", highlight "medicine business in five years" hiện ở chữ "medicine".
   - S43b (5:17,5): khung cắt là đám mũ của đám đông kèm biển "TONIC", khác hẳn khung S21 (người bán ở giữa tranh, 2:22).
   - `publish.md`: chương 5:30 là "The Man Who Opened the Bottle", khớp thẻ "PART FOUR" trên hình.
2. **Lỗi mới quanh các điểm sửa:**
   - Không có khung cắt chữ.
   - Nguồn có đủ ở mọi cảnh sửa.
   - Phụ đề không che chữ cần đọc.
   - Không có khoảng trống hình > 5 s.
   - Có 2 P2 nhỏ (bảng dưới).
3. **So nhanh v5 với v4:** ngoài 9 vùng sửa, hình trùng khớp (MAE trung vị 0, phân vị 90 là 0,19/255). Không thụt lùi.
4. **Tập 1:**
   - `accf51d..HEAD` không đổi file dùng chung nào. Ba file đổi trong code là `EnEp02SnakeOil.tsx`, `public/en-ep02/marks.json` và `scripts/ocr_rects.py`; file cuối chỉ thêm cờ `locked`, còn `public/en-ep01/marks.json` không đổi.
   - Lần đổi `cards.tsx` gần nhất (2d4f815, `ThesisCard` nhiều dòng và props mới của `EpEndCard`) có điều kiện hoặc giá trị mặc định giữ nguyên. Tập 1 dùng `ThesisCard` một dòng và `EpEndCard` mặc định, nên không bị ảnh hưởng.
   - MAE tăng (1,09–3,03 %) không do code đổi. Nhiều khả năng do cách trích khung hoặc mã hóa của lần đo này. Không cần so lại khung tập 1.

## Bảng lỗi

| Mốc | Câu/cảnh | Lỗi | Mức | Đề xuất sửa |
|---|---|---|---|---|
| 7:38,0–7:40,7 | S61 `DualQuote`, trước chữ "Supreme" | Do sửa P1, 2,75 s đầu chỉ còn nền NJ tối mờ và phụ đề "But the law had a gap.". Khung gần như trống (chưa phải khoảng trống > 5 s). Ảnh: `img/T-EN32c-ep02-v5/s61-empty-459s.jpg` | P2 | Có thể cho câu trên hiện ở `cue("S61","gap") - t("S61")` (≈0,8 s). Khoảng trống dài nhất khi đó ≈4,7 s (tới "medicine"). Hoặc giữ nguyên, chấp nhận được |
| 4:43,9–4:49,9 | S41 `Clipping` pa99 | Trang báo chỉ rộng 470 px trên nền xanh trống. Không đọc được chữ, cũng không thấy "blank spaces" mà lời nhắc tới. Mép dưới trang chạm mép trên khung phụ đề. Ảnh: `img/T-EN32c-ep02-v5/s41-pa99-286s.jpg` | P2 | Tăng `width` lên ≈560 và `y={470}`. Hoặc cắt `crop` lấy nửa trên trang để chữ to hơn. Không bắt buộc |

## Kết luận
Bản v5 đạt để đăng: 0 P0, 0 P1. Hai P2 mới là tùy chọn. Nếu sửa thì chỉ cần render lại S41 và S61, không phải soát lại cả tập.
