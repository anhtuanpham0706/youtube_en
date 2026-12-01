# T-EN02 — Tập thử kênh tiếng Anh "Sold to the Crowd": Tupperware

**Chủ:** Claude Code. **Giao bởi:** Claude Code theo quyết định của anh Tuấn ngày 30/11/2026 (gộp mô hình A + B, xem `research/en-01/R1_bao_cao.md` mục 8–9).
**Nhánh:** `task/T-EN02-pilot-tupperware`. **Xuất:** `video-studio/out/en02/` (media, không commit) và `research/en-01/pilot/` (kịch bản, sổ nguồn, nhật ký giờ công).
**Thời hạn:** không có. Ưu tiên đúng và đo được.

## Mục đích

Tập thử có **ba** mục đích. Mục đích thứ nhất quan trọng nhất:

1. **Đo giờ công thật cho mỗi bước.** R1 mới ước tính 18–26 giờ/tập, chưa làm thử lần nào. Có số đo thật mới quyết định được nhịp đăng.
2. Kiểm xem quy trình "tư liệu thật + giọng AI" có ra được video **không bị coi là slideshow / inauthentic** không (xem `research/en-01/gemini/4-policy.md` mục B và C).
3. Cho anh Tuấn một video thật để xem và quyết định có mở kênh không.

**Chưa đăng công khai.** Kênh chưa tạo. Kết quả là một file mp4 để anh Tuấn xem.

## Trần chi phí (chờ anh Tuấn duyệt trước khi chi)

| Khoản | Đề xuất | Ghi chú |
|---|---|---|
| NOV AI | **0đ** | Không dùng video AI sinh. Đây là điều kiện của định dạng |
| ElevenLabs | **≤ 10.000 credit** | Bản đọc 8–10 phút khoảng 1.300–1.500 từ. Cộng 2–3 giọng thử và sửa vài câu đọc sai. Số dư hiện tại theo STATE: 23.882 / 40.000. Đọc số dư trước và sau, ghi vào báo cáo |
| Tư liệu trả phí | **0đ** | Chỉ dùng nguồn miễn phí, được phép dùng thương mại |

Vượt 80% trần → dừng, báo anh Tuấn.

## Đề tài

**"Tupperware: when an ad became a sales army"** (tên chỉ là gợi ý).
Cơn sốt tiệc Tupperware ở Mỹ thập niên 1950, vai trò của Brownie Wise, cách mô hình bán hàng tại nhà biến khách thành người bán. Kết bằng việc công ty xin phá sản gần đây.

- Nối được cả nhánh B (quảng cáo, tiêu dùng) lẫn nhánh A (mạng lưới bán hàng, đám đông).
- Dài **8–10 phút**: đủ để đo quy trình mà không tốn nhiều.
- **Mọi dữ kiện ở đây đều chưa kiểm.** Bước 2 sẽ kiểm.

**Phương án dự phòng:** cơn sốt đất Florida thập niên 1920. Tư liệu gần như toàn là báo cũ public domain, an toàn hơn. Dùng phương án này nếu cổng G0 cho thấy tư liệu Tupperware dùng được quá ít.

## Cổng duyệt (anh Tuấn)

| Cổng | Anh Tuấn duyệt gì | Trước bước |
|---|---|---|
| **G0** | Sổ nguồn sơ bộ: đủ tư liệu hợp pháp cho khoảng 10 phút chưa? Giữ đề tài hay đổi sang phương án dự phòng? | Viết kịch bản |
| **G1** | Kịch bản tiếng Anh, kèm bản tóm tắt tiếng Việt | Thu giọng |
| **G2** | Chọn 1 trong 2–3 giọng mẫu, mỗi giọng đọc cùng một đoạn 30 giây | Thu toàn bộ |
| **G3** | Bản dựng `en02-v1.mp4` (đã qua `cut-reviewer`) | Kết thúc task |

## Các bước

Mỗi bước ghi **giờ bắt đầu, giờ kết thúc và số phút** vào `research/en-01/pilot/time-log.csv`, cột: `bước, bắt đầu, kết thúc, phút, ghi chú`. Ghi riêng thời gian chờ anh Tuấn duyệt, không tính vào giờ công.

1. **Tìm tư liệu và lập sổ nguồn** → `research/en-01/pilot/source-ledger.csv`. Cột: `id, mô tả, URL trang gốc, URL tải, giấy phép hoặc trạng thái, căn cứ (trích ≤15 từ), ngày đọc, dùng ở giây nào`.
   - Thứ tự ưu tiên nguồn:
     - Library of Congress, Chronicling America (báo trước 1931 hoặc đã rõ public domain)
     - Prelinger / Internet Archive: chỉ phim có nhãn public domain trên trang của chính phim
     - Hình vẽ bằng sáng chế Mỹ (USPTO là tác phẩm chính phủ)
     - Smithsonian CC0
     - Wikimedia Commons: kiểm giấy phép từng tệp
   - **Không dùng:**
     - Logo Tupperware làm nhận diện kênh
     - Ảnh sản phẩm lấy từ trang thương mại
     - Clip YouTube của người khác
     - Stock footage hiện đại làm hình chính
   - Mục tiêu: đủ tư liệu cho khoảng 10 phút **mà không cần lặp**. Thiếu thì dừng ở G0, báo anh Tuấn.
2. **Nghiên cứu dữ kiện.** Lập danh sách dữ kiện, mỗi dữ kiện kèm nguồn. Giao subagent `fact-checker` kiểm (chỉ đưa danh sách dữ kiện và nguồn).
3. **Kịch bản tiếng Anh**, khoảng 1.300–1.500 từ → `research/en-01/pilot/script-en.md`, kèm `script-vi-summary.md`.
   - 30 giây đầu theo một trong 3 khuôn ở `5-video-teardown.md` mục C.4. Không chào, không giới thiệu kênh.
   - Phải có **luận điểm riêng**, không chỉ kể lại. Ví dụ: tiệc Tupperware là mô hình "khách thành người bán" trước cả MLM hiện đại. Luận điểm này cũng phải kiểm.
   - Giọng kể sử, không khuyên mua bán hay đầu tư.
   - Cuối kịch bản có **bảng phát âm** mọi tên riêng và địa danh.
   - → **G1**
4. **Kiểm dữ kiện lần cuối:** `fact-checker` soát toàn bộ kịch bản đã duyệt. Có lỗi thì sửa và báo anh Tuấn những chỗ đổi nghĩa.
5. **Giọng đọc.**
   - Đọc số dư ElevenLabs.
   - Tạo 2–3 giọng mẫu, mỗi giọng đọc cùng một đoạn 30 giây → **G2**.
   - Thu toàn bộ bằng `video-studio/scripts/elevenlabs_api.py`.
   - **Nghe soát toàn bộ**, nhất là tên riêng. Câu nào đọc sai thì thu lại riêng câu đó.
6. **Phần nhìn tự dựng (Remotion).** Đây là phần giá trị gia tăng chính. Tối thiểu:
   - 1 dòng thời gian
   - 1 biểu đồ hoặc sơ đồ mô hình bán hàng (người bán → khách → người bán mới)
   - 2 cảnh **văn bản gốc gạch chân** (trang báo hoặc bằng sáng chế)
   - 1 bản đồ nếu có dữ kiện địa lý
   - Phong cách riêng cho kênh, ghi thành file mẫu để dùng lại.
7. **Dựng** bằng Remotion/ffmpeg.
   - Tư liệu khớp theo từng câu lời đọc. Ảnh tĩnh phải có chuyển động có chủ đích (zoom vào chi tiết đang nói), không để ảnh trôi qua.
   - Không lặp cùng một đoạn tư liệu.
   - Phụ đề tiếng Anh (`episode_captions.py`).
   - Âm lượng khoảng −14 LUFS.
8. **Soát bản dựng:** subagent `cut-reviewer` (chỉ đưa đường dẫn mp4, kịch bản, sổ nguồn).
   - Thêm tiêu chí: tỷ lệ thời lượng tư liệu bên thứ ba so với phần tự dựng.
   - Thêm tiêu chí: có đoạn nào giống slideshow không.
   - → **G3**
9. **Gói đăng nháp** (chưa đăng):
   - Tiêu đề
   - Mô tả, có danh sách nguồn lấy tự động từ sổ nguồn
   - Ghi chú khai báo AI: giọng đọc AI. Kiểm theo `4-policy.md` mục 2 xem có cần khai báo không.
   - Chương video

## Đầu ra

- `video-studio/out/en02/en02-v1.mp4`: không commit.
- `research/en-01/pilot/`:
  - `source-ledger.csv`
  - `script-en.md`
  - `script-vi-summary.md`
  - `pronunciation.md`
  - `time-log.csv`
  - `packaging-draft.md`
- Script mới (nếu có): tải tư liệu kèm metadata giấy phép, in danh sách nguồn ra mô tả.
- Báo cáo `handoff/reports/T-EN02-claude-code-report.md`. Bắt buộc có:
  - **Tổng giờ công theo bước**, so với ước tính trong R1 mục 4.
  - Số credit ElevenLabs trước và sau.
  - Tỷ lệ tư liệu thật so với phần tự dựng.
  - Danh sách điểm chưa chắc về bản quyền.
  - Đề xuất nhịp đăng thực tế.

## Luật

- Không đọc hay sửa `.env`. Không tạo tài khoản, không nạp tiền. **Không tạo kênh YouTube.**
- Không commit media.
- Người làm không tự chấm bài: dữ kiện qua `fact-checker`, bản dựng qua `cut-reviewer`.
- Pháp lý: chỉ ghi điều khoản gốc kèm link. Không kết luận "chắc chắn được dùng". Tư liệu nào chưa rõ quyền thì không dùng.
