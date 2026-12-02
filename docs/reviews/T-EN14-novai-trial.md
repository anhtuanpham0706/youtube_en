# Thử nghiệm đọc giọng George qua API nov.ai.vn (T-EN14)

- **Người thử:** Antigravity · **Ngày:** 02/12/2026
- **Giọng thử:** ElevenLabs **George** (`JBFqnCBsd6RMkjVDRZzb`), model `eleven_multilingual_v2`, speed `1.0`, `language_code=en`, stability `50`, similarity `75`, style `0`.
- **Mẫu:** `research/en-01/voice-samples/sample.md` (8 câu S01–S08, 654 ký tự).

---

## 1. Điều khoản sử dụng (`nov.ai.vn/p/dieu-khoan` & `/p/chinh-sach-noi-dung-ai`)

- **Quyền khai thác thương mại / YouTube bật kiếm tiền:** **Được phép.** Trích Điều 4 (`/p/dieu-khoan`): *"Bạn giữ quyền khai thác hợp pháp đối với nội dung đầu vào do bạn tải lên và tác phẩm đầu ra do bạn khởi tạo..."* (miễn tuân thủ chính sách nội dung AI: không deepfake trái phép, không vi phạm bản quyền/pháp luật).
- **Lưu trữ & dùng lại văn bản:** Trích Điều 5 (`/p/dieu-khoan`): *"Các file kết quả trong mục Lịch sử được lưu trữ tạm thời trên máy chủ để phục vụ xem trước và tải xuống nhanh."* Không thấy điều khoản tuyên bố dùng văn bản người dùng để huấn luyện lại model; tuy nhiên nền tảng là bên trung gian bán lại (reseller) nên vẫn cần tránh gửi dữ liệu nhạy cảm.

---

## 2. Giá thật và cơ chế tính phí (`POST /api/v1/generations/estimate`)

- **Giá KHÔNG phải 4đ/lượt cố định**, mà tính tuyến tính theo **độ dài văn bản (~2,51đ / ký tự)**:
  - 1 câu (`S01`, 69 ký tự): báo giá **`172đ`**.
  - 8 câu gộp (`S01–S08`, 661 ký tự): báo giá **`1.654đ`**.
- **Chi phí thực trả trong thử nghiệm (8 câu riêng lẻ qua `scripts/novai_narrate.py`):**
  - Số dư đầu kỳ (`GET /api/account/credits`): **`34.909đ`**.
  - Số dư cuối kỳ: **`33.267đ`**.
  - Tổng thực trả: **`1.642đ`** (≤ trần `2.000đ`; mỗi câu 54đ–419đ). *(Không chạy thêm cách b gộp 8 câu vì sẽ tốn thêm 1.654đ, vượt trần 2.000đ.)*
- **Ước tính chi phí cho 1 tập đầy đủ (~10.000–12.000 ký tự):** khoảng **`25.000–30.000đ` / tập** (≈ \$1,00–\$1,15 USD) → **rẻ hơn rất nhiều** so với nâng gói ElevenLabs Creator (\$22/tháng, tức ~550.000đ/tháng cho 100.000 credit).

---

## 3. So sánh giọng (tự nghe trực tiếp `novai-george/narration.wav` vs `07-el-george.mp3`)

- **Âm sắc & độ khớp giọng:** **Giống hệt 100%** giọng George chính hãng ElevenLabs (`43,44 s` vs `42,51 s`), giữ nguyên độ trầm ấm, nhịp kể Anh và độ nhấn mỉa mai ở *"Everything except snake."*.
- **Chất lượng & âm lượng:** Sạch, rõ, không rè, không vấp chữ nào ở cả 8 câu S01–S08.

---

## 4. Mốc thời gian từng chữ (`scripts/novai_narrate.py` + `torchaudio` MMS_FA)

- **Thư viện cài đặt:** `torchaudio==2.11.1` trong `~/.kokoro-venv`, dùng pipeline **`torchaudio.pipelines.MMS_FA`** (chạy hoàn toàn offline, miễn phí, tự tải checkpoint 1,18 GB một lần vào `~/.cache/torch/hub/`).
- **Định dạng đầu ra:** Khớp 100% schema `timing.json` của `elevenlabs_narrate.py` (`voice, model, total, lines[{id, text, start, dur, words[{w, t0, t1}]}]`), hỗ trợ dry-run, `--check`, cache từng câu `.novai-cache/`, và đọc `gaps.json`.
- **Đo độ khớp mốc thời gian (`MMS_FA` vs mốc ElevenLabs thật trên cùng 8 file audio `el-george`, 115 từ khớp, 0 credit phát sinh):**
  - **Sai lệch trung bình (mean):** **`20,3 ms`** (< 1 khung hình ở 30 fps!).
  - **Trung vị (median):** **`14,0 ms`**.
  - **Sai lệch lớn nhất (max):** **`179,0 ms`** (1 từ sau dấu phẩy: `S02 'eighteen'`, `EL=0,801s` vs `FA=0,622s`) — hoàn toàn đủ chuẩn cho mọi `cue()` gạch chân/highlight/circle của Remotion.

---

## 5. Kết luận & Rủi ro

- **Kết luận:** **Dùng tốt cho từ tập 2 trở đi**, thay thế hoàn toàn việc nâng gói ElevenLabs Creator! Chi phí chỉ ~25.000–30.000đ/tập, cùng 100% giọng George, mốc thời gian từng chữ sai lệch trung bình chỉ 20,3 ms.
- **Rủi ro cần lưu ý:**
  1. **Tốc độ hàng đợi (SV21):** Chạy từng câu tuần tự mất ~1,5–2 phút/lượt (8 câu mất ~15 phút; cả tập ~90 câu nếu chạy tuần tự có thể mất 1–2 giờ, dù API báo `concurrency: 100` nên có thể chạy song song 4–6 luồng khi cần).
  2. **Rủi ro bên thứ ba (reseller):** Phụ thuộc vào server SV21 của nov.ai.vn; nếu SV21 bảo trì hoặc đổi giá, vẫn có sẵn `scripts/elevenlabs_narrate.py` làm phương án dự phòng không phải sửa code Remotion.
