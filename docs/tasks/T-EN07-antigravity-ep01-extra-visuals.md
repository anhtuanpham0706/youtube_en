# T-EN07: Tìm tư liệu hình bổ sung cho tập 1 (bản v5)

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code · **Bước:** B1 bổ sung (`docs/WORKFLOW.md`)
- **Trần chi phí:** 0đ. **Không ảnh/video AI**, không ảnh tô màu AI, không stock hiện đại. Không đọc/sửa `.env`.
- **Thứ tự:** làm sau T-EN06 và T-EN09 (tập 2 ưu tiên để kịp lịch).

## Đầu vào

- Danh sách cần tìm: `research/en-01/ep01-miller/v5-plan.md` mục 3 (theo từng phần, có mốc giờ).
- Sổ nguồn hiện có: `research/en-01/ep01-miller/sources.md`. Ảnh hiện có: `public/en-ep01/raw/`.
- Luật hình: `docs/CHANNEL.md` mục "Nguồn tư liệu" và "Luật nội dung".

## Việc

1. Với mỗi dòng ở mục 3, tìm **2–4 ứng viên** public domain (trước 1931, hoặc giấy phép CC có ghi tác giả). Nguồn: Wikimedia Commons (header UA, giãn nhịp), archive.org, Pennsylvania Newspaper Archive.
2. **Phim tư liệu:** tìm 3–6 đoạn phim phố/đám đông New York–Brooklyn 1896–1910 (Edison, Biograph, American Mutoscope). Tải bản tốt nhất có được, lưu `public/en-ep01/film/`. Ghi fps gốc nếu biết.
3. Lưu ảnh vào `public/en-ep01/raw/extra/<phần>-<tên-ngắn>.<ext>`, cạnh dài ≥ 1600 px nếu có. Ảnh > 15 MB thì nén JPG chất lượng 90.
4. Thêm vào `research/en-01/ep01-miller/sources.md` mục mới **"Tư liệu bổ sung v5"**: mỗi file một dòng `file | mô tả | năm | nơi | nguồn gốc | link | giấy phép | đúng sự kiện hay minh họa`.
5. Nguồn bị chặn bot (Chronicling America, loc.gov): **không vượt**. Ghi tên + link vào mục "Anh Tuấn tải tay" trong báo cáo.
6. Làm **tờ xem nhanh theo phần**: `out/en-ep01/extra-sheet-<phần>.jpg` (mỗi tờ ≤ 1600 px, mỗi ảnh có nhãn tên file nhỏ). Phim: 3 khung/đoạn.
7. Không viết code dựng, không sửa kịch bản.

## Đầu ra (bắt buộc đủ)

- `public/en-ep01/raw/extra/*`, `public/en-ep01/film/*` (phim là media: **không commit**, ghi vào báo cáo để sao lưu Drive)
- `research/en-01/ep01-miller/sources.md` (mục "Tư liệu bổ sung v5")
- `out/en-ep01/extra-sheet-*.jpg`
- Báo cáo `docs/reports/T-EN07-antigravity-report.md` theo `docs/templates/report.md`, thêm bảng: `phần | số ứng viên | thiếu gì`

## Tự soát trước khi báo xong

- [ ] Mỗi phần có ít nhất 2 ứng viên không phải trang chữ (trừ phần 2 nếu không tìm được)
- [ ] Mọi file có dòng trong `sources.md`, có giấy phép
- [ ] Không ảnh AI, không ảnh tô màu
- [ ] Ảnh "minh họa" (khác nơi/năm) ghi rõ trong cột cuối

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN07, chờ Claude", commit + push (ảnh trong `raw/extra/` được commit; phim và `out/` không commit).
