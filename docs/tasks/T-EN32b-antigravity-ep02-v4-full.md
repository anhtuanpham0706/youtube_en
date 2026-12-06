# T-EN32b: tập 2 v4, sửa sau soát 60 s đầu, dựng cả tập

- **Chủ:** Antigravity · **Giao:** 06/12/2026 bởi Claude Code · **Bước:** B6 → B7 trong `docs/WORKFLOW.md`
- **Trần chi phí:** 0đ. **Không chạy `--go`**: mọi câu đã có bản đọc. Không ảnh/video AI. Không đọc/sửa `.env`.

## Đầu vào

- Soát: `docs/reviews/T-EN32a-ep02-v4-first60-review.md` (60 s đầu đạt có điều kiện).
- Báo cáo trước: `docs/reports/T-EN32a-antigravity-report.md`.
- Code tập 2, `research/en-01/ep02-snake-oil/script-en.md`, `shotlist.md`, `publish.md`, `public/en-ep02/vo/timing.json`.

## Việc

1. **Khôi phục câu S81** (bỏ dấu `[CẮT v4]`). Claude quyết, vì:
   - S81 là câu chốt ý của tập;
   - S82 viết "had seen it **too**", tức dựa vào S81.
   Câu này đã có bản đọc trong `vo/`, không đọc lại. S77 vẫn cắt. Cập nhật timing, mốc chương trong `publish.md` và độ dài tập.
2. **P1, S61 `DualQuote` (khoảng 8:00):** hai câu trích là lời tóm tắt của FDA Milestones, không phải nguyên văn Luật hay bản án.
   - Sửa dòng nguồn thành `FDA Milestones, on the 1906 Act` và `FDA Milestones, on U.S. v. Johnson (1911)`.
   - Nếu không giữ được ngoặc kép kèm nguồn đúng thì bỏ ngoặc kép, đổi sang chữ nghiêng.
   - Đối chiếu `fact-check.md` dòng 34.
3. **P2:**
   - **18,0–19,9 s (S04):** đổi highlight sang dòng "made my Snake Oil Liniment in full view of the audience", lấy đúng chữ có trong trang OCR. Không dùng "as an advertisement".
   - **35,4 s `ThesisCard`:** chữ "up?" đứng một mình ở dòng đỏ. Sửa ngắt dòng hoặc cỡ chữ.
   - **44,8–46,4 s `DossierCard`:** ẩn phụ đề cháy chữ trong lúc dòng NOTE đang hiện, vì hai dòng trùng nhau.
   - **53,4–56,5 s:** góc máy thứ hai của ảnh lùa bò phải phóng to ít nhất 1,6× hoặc đổi tâm khung, để thấy rõ là đã cắt.
   - **S84:** chú thích "Miller's 520%, 1899" to hơn và sáng hơn để đọc được trên điện thoại.
4. **Phụ đề:** sinh lại `out/en-ep02/en-ep02.srt` bằng `scripts/make_srt.py` theo lời và timing v4 (S77 bỏ, S81 giữ). Kiểm 3 điểm: mở đầu, quanh S81, kết.
5. **Render cả tập:**
   - `out/en-ep02/en-ep02-v4.mp4` (1080p);
   - `out/en-ep02/en-ep02-v4-phone.mp4` (như T-EN22, limiter −1,5 dBTP);
   - tờ khung toàn tập.
6. **Soát máy:**
   ```
   node ~/Downloads/youtube-machine/tools/soat.mjs out/en-ep02/en-ep02-v4.mp4 --ra out/en-ep02/soat-v4 --loai dai
   ```

## Đầu ra (bắt buộc đủ)

- Code, `script-en.md`, `publish.md` (mốc chương), `.srt`, 2 file mp4, tờ khung, `soat-v4/`.
- Báo cáo `docs/reports/T-EN32b-antigravity-report.md`: sửa từng mục 1–3 thế nào, độ dài tập, số chính của `soat.mjs`, nhịp cảnh toàn tập (cảnh dài nhất, số cảnh `GIỮ`).

## Tự soát trước khi báo xong

- [ ] `npx tsc --noEmit -p .` 0 lỗi; `npx remotion compositions src/index.ts` đủ.
- [ ] `soat.mjs`: 0 khung đen, 0 hình đứng ≥ 6 s, khoảng −14 LUFS.
- [ ] Không cảnh nào > 20 s; ≤ 6 cảnh `GIỮ`.
- [ ] Mốc chương trong `publish.md` khớp v4.
- [ ] Zero-diff 5 khung tập 1.

## Không làm

- Không đổi lời ngoài mục 1. Không đọc lại.

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN32b, chờ Claude", rồi commit + push (không media). Push bị chặn thì ghi vào báo cáo.
