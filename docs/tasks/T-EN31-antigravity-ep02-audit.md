# T-EN31: rà soát lại tập 2 (kịch bản, dựng, thumbnail) theo luật mới trước khi đăng

- **Chủ:** Antigravity · **Giao:** 06/12/2026 bởi Claude Code · **Bước:** soát lại B3/B5/B7/B10 theo `docs/WORKFLOW.md` mục 2c
- **Trần chi phí:** 0đ. **Không gọi nov.ai/ElevenLabs** (đọc lại câu nào là việc tốn tiền, anh Tuấn duyệt sau). Không ảnh/video AI. Không đọc/sửa `.env`.

## Vì sao

Tập 2 (v3) đã đạt cut-review hôm 04/12, nhưng làm trước khi có luật mới ở `docs/WORKFLOW.md` mục 2c. Tập 1 đăng với CTR 0,6 % và đã phải đổi thumbnail (bài học trong `docs/learnings.md`). Tập 2 đăng 12–13/12, còn gần 1 tuần, nên rà soát và sửa trước. Anh Tuấn muốn tập 2 ổn hẳn rồi mới làm tập 3.

## Đầu vào

- Hồ sơ: `research/en-01/ep02-snake-oil/` (`script-en.md`, `shotlist.md`, `fact-check.md`, `publish.md`).
- Bản dựng: `out/en-ep02/en-ep02-v3.mp4`.
- Lời đọc: `public/en-ep02/vo/`.
- Mốc: `public/en-ep02/marks.json`.
- Soát cũ: `docs/reviews/T-EN23-ep02-v3-cut-review.md`.
- Luật: `docs/WORKFLOW.md` mục 2c, `docs/so-khac-biet.md` (dòng tập 2), `docs/learnings.md`, `research/thumb-ref/thumb-survey.md`.

## Việc

### A. Kịch bản: 30 giây đầu

1. Tạo `voice.txt` bằng `python3 scripts/script_to_voice.py research/en-01/ep02-snake-oil/script-en.md`, rồi chạy `node ~/Downloads/youtube-machine/.agents/skills/yt-07-script/scripts/voice_lint.mjs research/en-01/ep02-snake-oil/voice.txt --chi-30s`. Dán kết quả vào báo cáo.
2. Viết **2 phương án mở đầu mới**, mỗi phương án khoảng 75 từ, đạt luật 2c:
   - mỗi câu dưới 15 từ;
   - có ít nhất một câu hỏi;
   - không chào hỏi, không xin đăng ký.
   Chỉ dùng dữ kiện đã có trong `fact-check.md`. Mỗi phương án ghi:
   - câu nào thay câu `S..` nào;
   - số ký tự cần đọc lại, để Claude tính tiền nov.ai (khoảng 2,5đ/ký tự);
   - có phải dời mốc hình phía sau không.
3. Đọc lướt cả kịch bản. Liệt kê đoạn nào dài trên 45 giây mà không có cú lật, câu hỏi hay thông tin mới, vì đó là chỗ dễ mất người xem.

### B. Dựng

4. `node ~/Downloads/youtube-machine/tools/soat.mjs out/en-ep02/en-ep02-v3.mp4 --ra out/en-ep02/soat-v3 --loai dai`. Ghi số chính vào báo cáo.
5. Đo nhịp cảnh từ bản dựng thật bằng `ffmpeg` scene detect, có thể đối chiếu thêm `marks.json`/`shotlist.md`:
   - số lần đổi cảnh trong 30 giây đầu (cần ≥ 6);
   - ảnh tĩnh nằm quá 3,5 giây (liệt kê mốc);
   - cảnh dài quá 20 giây (liệt kê mốc).
6. Liệt kê từng chỗ lệch, kèm mốc giây và cách sửa **không cần đọc lại lời**: chèn cận cảnh, zoom, chèn hiệu ứng đợt 1 (`src/en-fx/`, xem `SKILL.md` mục 4), tách ảnh.

### C. Thumbnail

7. Đánh giá N2 (`out/brand/Thumb-EP02-N2.png`) theo bài học tập 1: người Mỹ lướt qua có hiểu trong 1 giây không, và có nối với tiêu đề "The Real Snake Oil Salesman" không.
8. Dựng **2 bản mới**, id `Thumb-EP02-V1` và `V2`, chỉ thêm, không sửa N1–N3. Mỗi bản tối đa 4 chữ lớn, góc phải dưới để trống. Hướng gợi ý (đổi được nếu có lý do, ghi vào báo cáo):
   - **V1:** mặt Clark Stanley kèm chai hoặc nhãn hộp; chữ lớn kiểu `NO SNAKE` hoặc `0 SNAKES INSIDE`. Từ khóa "snake oil" thì khán giả đã biết sẵn.
   - **V2:** nhãn hộp kèm dấu đóng đỏ `FAKE`, `$20 FINE` hoặc `1917`. Ý: bị chính phủ bắt quả tang.
   Mọi chữ phải khớp `fact-check.md` (năm, số tiền phạt, thành phần).
9. Làm ảnh so cỡ trang chủ: N2, V1, V2 → `out/brand/Thumb-EP02-V-compare.jpg`, bằng `lam-thumbnail.mjs so` như T-EN30.

## Đầu ra (bắt buộc đủ)

- `research/en-01/ep02-snake-oil/voice.txt`.
- `docs/reports/T-EN31-antigravity-report.md`. Mỗi lỗi ghi mức P0/P1/P2, chia thành 2 nhóm:
  - **sửa miễn phí:** dựng lại, không đọc lại lời;
  - **cần đọc lại:** ghi số ký tự và tiền ước tính.
- Thumbnail `Thumb-EP02-V1.png`, `V2.png` và `Thumb-EP02-V-compare.jpg`, kèm code trong `src/brand/Brand.tsx` và `src/Root.tsx`.

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` có 2 id mới.
- [ ] Mọi mốc giây trong báo cáo lấy từ bản v3 thật, không ước.
- [ ] 2 phương án mở đầu: tự chạy lại `voice_lint --chi-30s`, 0 LỖI.

## Không làm

- **Chưa sửa bản dựng, chưa render lại tập, chưa đọc lại lời.** Lần này chỉ rà soát và đề xuất. Claude và anh Tuấn chọn xong mới giao lượt sửa.
- Không đổi `fact-check.md` hay dữ kiện.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN31, chờ Claude", rồi commit + push (không media). Nếu push bị chặn thì ghi vào báo cáo, Claude push hộ.
