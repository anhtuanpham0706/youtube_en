# Kênh "Sold to the Crowd": bối cảnh đã chốt

Gộp từ `docs/archive/en-channel-concept.md` và `docs/archive/context-en-channel.md` (01/12/2026). Đổi gì ở đây phải có anh Tuấn duyệt.

## Concept (chốt 30/11/2026)

- **Chủ đề:** đám đông bị cuốn theo.
  - A, khoảng 60%: cơn sốt tiền bạc, bong bóng, lừa đảo, MLM.
  - B, khoảng 40%: quảng cáo và tiêu dùng xưa.
- **Vì sao:** điểm cao nhất trong khảo sát (80/100, `research/en-01/R1_bao_cao.md` §8–9). Kênh lớn cùng mảng không làm chuyện tiền bạc trước 1990.
- **Tên:** Sold to the Crowd, handle @SoldToTheCrowd (còn trống lúc khảo sát). Tránh "The Pitch".
- **Giọng kể:** kể sử, không tư vấn tài chính (chính sách YouTube về AI persona).
- **Kênh YouTube:** chưa tạo.

## Định dạng (không đổi nếu anh Tuấn chưa duyệt)

- **Hình:** chỉ tư liệu public domain thật, trước 1931 (sách, báo, ảnh, bản đồ, quảng cáo). **Không ảnh/video AI.** Đồ họa tự dựng phải ghi "Illustration".
- **Lời:** kịch bản tự viết, mỗi dữ kiện có nhãn nguồn, qua `fact-checker`.
- **Giọng:** một giọng cho cả kênh. Hiện Kokoro `af_heart`; đang cân nhắc ElevenLabs (xem STATE, "Quyết định đang treo").
- **Nhịp dựng:** một sự kiện hình mỗi 2–4 s, chi tiết trong `.agents/skills/style-archival-crowd-doc/SKILL.md`.
- **Âm thanh:** −14 LUFS, đỉnh ≤ −1 dBTP. Nhạc nền chỉ dùng nhạc có giấy phép do anh Tuấn tải (chưa có).
- **Mỗi tập có:** sổ nguồn `sources.md` (đưa vào mô tả YouTube), `.srt`, bản điện thoại < 30 MB để duyệt.

## Lịch tập

`research/en-01/ep-lineup-4.md`: 1 Miller (520%), 2 Snake oil (Clark Stanley), 3 Ponzi, 4 "Send a Dime", 5 Florida land boom.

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
