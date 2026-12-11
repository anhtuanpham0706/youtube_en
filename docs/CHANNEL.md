# Kênh "The Crowd Ledger": bối cảnh đã chốt

Tên làm việc cũ "Sold to the Crowd" còn trong tên repo và tài liệu nội bộ.

Gộp từ `docs/archive/en-channel-concept.md` và `docs/archive/context-en-channel.md` (01/12/2026). Đổi gì ở đây phải có anh Tuấn duyệt.

## Concept (chốt 30/11/2026)

- **Chủ đề:** đám đông bị cuốn theo.
  - A, khoảng 60%: cơn sốt tiền bạc, bong bóng, lừa đảo, MLM.
  - B, khoảng 40%: quảng cáo và tiêu dùng xưa.
- **Vì sao:** điểm cao nhất trong khảo sát (80/100, `research/en-01/R1_bao_cao.md` §8–9). Kênh lớn cùng mảng không làm chuyện tiền bạc trước 1990.
- **Tên:** **The Crowd Ledger**, handle @TheCrowdLedger (anh Tuấn chốt 02/12/2026, trước đó là "Sold to the Crowd"). Tagline: *Manias, swindles and the ads that sold them.* Lịch đăng: 5 ngày/tập (chốt 11/12/2026). Chi tiết nhận diện: `docs/BRAND.md`.
- **Giọng kể:** kể sử, không tư vấn tài chính (chính sách YouTube về AI persona).
- **Kênh YouTube:** chưa tạo.

## Định dạng (không đổi nếu anh Tuấn chưa duyệt)

- **Hình:** chỉ tư liệu public domain thật, trước 1931 (sách, báo, ảnh, bản đồ, quảng cáo). **Không ảnh/video AI.** Đồ họa tự dựng phải ghi "Illustration".
- **Lời:** kịch bản tự viết, mỗi dữ kiện có nhãn nguồn, qua `fact-checker`.
- **Nghiên cứu sâu** (anh Tuấn chốt 05/12/2026): mỗi tập tìm rộng tư liệu, phim về chính sự kiện và nguồn tham khảo trước khi viết, để người xem hình dung rõ sự kiện. Mức tối thiểu và cổng soát: `docs/WORKFLOW.md` mục 2a.
- **Giọng:** một giọng cho cả kênh. Hiện Kokoro `af_heart`; đang cân nhắc ElevenLabs (xem STATE, "Quyết định đang treo").
- **Nhịp dựng:** một sự kiện hình mỗi 2–4 s, chi tiết trong `.agents/skills/style-archival-crowd-doc/SKILL.md`.
- **Âm thanh:** −14 LUFS, đỉnh ≤ −1 dBTP. Nhạc nền chỉ dùng nhạc có giấy phép do anh Tuấn tải (chưa có).
- **Mỗi tập có:** sổ nguồn `sources.md` (đưa vào mô tả YouTube), `.srt`, bản điện thoại < 30 MB để duyệt.

## Luật nội dung (anh Tuấn chốt 02/12/2026)

- **Không nêu tên kênh trong video**: không trong lời đọc, không trên màn hình (thẻ tựa, màn kết). Lý do: có thể phải đổi tên kênh sau này. Tên kênh chỉ nằm ở avatar, banner, mô tả.
- **Không hứa lịch** trong video ("next week", "tomorrow"). Dùng "next time" / "in a coming episode".
- **Hình sinh động, không chỉ trang chữ:**
  - Trang sách/báo (cảnh `doc()`) chiếm **tối đa 50 %** thời lượng.
  - Mỗi phần (part) có ít nhất **2 hình không phải trang chữ**: ảnh, tranh khắc, bản đồ, quảng cáo, phim tư liệu, hoặc đồ họa tự dựng ghi "Illustration".
  - Ưu tiên **phim tư liệu public domain** (trước 1931) cho cảnh mở và cảnh đông người.
  - Ảnh minh họa không đúng sự kiện (cùng thời, khác nơi) phải có nhãn nhỏ, ví dụ "Bank run, New York, 1907 (illustrative)".
- **Câu hỏi mở để người xem bình luận:**
  - Mỗi tập **2–3 câu hỏi thật**: một câu ở giữa (ngay sau khi lộ ra cơ chế lừa), một câu ở cuối thay cho lời chào kênh.
  - Câu hỏi đặt người xem vào chỗ nhân vật ("Would you have joined the line?") hoặc mời so sánh với hôm nay ("Where do you see this trick now?"). Có thể cho 2 lựa chọn để dễ trả lời.
  - Không xin like/subscribe kiểu nài; không hỏi chung chung "What do you think?".
  - Câu hỏi cuối lặp lại trong comment ghim (anh Tuấn ghim khi đăng).

## Lịch tập

`research/en-01/ep-lineup-4.md`: 1 Miller (520%), 2 Snake oil (Clark Stanley), 3 Brinkley, 4 nhà Sears qua catalog. Dự phòng: Ponzi, Florida land boom.

## Nguồn tư liệu

| Nguồn | Tải tự động |
|---|---|
| archive.org (sách, djvu/OCR) | Được |
| Wikimedia Commons | Được (cần header UA, giãn nhịp) |
| Pennsylvania Newspaper Archive (ALTO) | Được |
| Chronicling America, loc.gov | **Không** (chặn bot, không vượt). Anh Tuấn tải bằng trình duyệt |

Ảnh không phải public domain (ví dụ CC BY) phải ghi tác giả và giấy phép trong `sources.md`.

## Bản mẫu và bài học

- **Bản mẫu dựng:** `EN02-Pilot-Kokoro-v3` (`src/episodes/EN02PilotV3.tsx`), video `out/en02/en02-kokoro-v5.mp4`.
- **Lỗi đã mắc:** `docs/reviews/` (EN02 v1–v5, tập 1 v1–v3). Skill dựng mục 8 tóm tắt.
