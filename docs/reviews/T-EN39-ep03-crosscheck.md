# Duyệt chéo tập 3 (T-EN39 Phần A): Brinkley

- **Người kiểm:** Antigravity · **Ngày:** 10/12/2026 · **Phạm vi:** `script-en.md` (90 câu), `narration.wav` + `timing.json` (10:33), `shotlist.md` (78 cảnh), 48 ảnh + 4 phim gốc.
- **Tổng hợp:** **2 P0** (đều về bản đồ, không đòi đổi lời → **đủ điều kiện dựng Phần B**), **7 P1** (1 giọng ở S43 ngoài 60 s đầu; 6 hình/shotlist), **8 P2**.

## 1. Kịch bản (`script-en.md` vs `fact-check.md` & ảnh gốc)

- **Đánh giá 30 s đầu (S01–S08, 0:00.6–0:28.7):** **Giữ được người xem.** Leo thang rõ mỗi 3–4 s (phiếu viết tay → 180.000+ cử tri → sai chính tả bị loại → mất bằng 7 tuần trước → tuyến dê → câu hỏi tại sao → mở vòng *"starts with a radio. In their kitchens."*). Điểm cần chú ý: S01 (4,04 s) mở hơi êm, hình 0:00–0:05 phải cắt nhanh để kéo nhịp.
- **[P2] > 20 s không có dữ kiện mới:** S35–S39 (3:44–4:14, **30 s**) thuần đồng cảm/luận điểm (chủ đích cảm xúc, nhưng dựng phải đổi nhịp hình liên tục); S85–S90 (9:57–10:32, **35 s**) nhắc lại luận điểm S75–S76 trước câu hỏi kết.
- **[P2] Lệch nhẹ con số làm tròn:** S40 (4:26) đọc *"two hundred and fifty-six thousand"* (256.827 đúng ra làm tròn 257.000; tuy quảng cáo `kfkb-gold-cup-ad-1930.jpg` in *"256,000 VOTES"*, còn `radio-digest-may1930` & shotlist ghi `256,827`).
- **[P2] Tự nhiên với tai Mỹ:** lời viết rất gọn, sắc. Duy S11 *"untidy"* nghe hơi Anh (Mỹ hay nói *"messy"*), và S07 *"a whole state"* hơi cường điệu (~180k/620k phiếu bầu, ~30%), chấp nhận được cho nhịp mở đầu.
- **Khớp `fact-check.md`:** mọi sửa ở mục 1–2 của `fact-check.md` đã áp đủ vào `script-en.md` (không còn cúm, không còn "7 năm", không còn "duy nhất" ở câu trần thuật, ghi rõ ước tính NYT & "historians say").

## 2. Giọng đọc (`narration.wav` — kiểm bằng MMS_FA + nghe đủ 90 câu)

- **Chữ khớp kịch bản:** **0 thiếu chữ, 0 đọc nhầm chữ, 0 vấp** trên cả 90 câu.
- **Từ bắt buộc kiểm:**
  - `KFKB` (S22 2:17.6, S40 4:24.5, S45 5:01.2, S49 5:28.9, S77 8:59.0): đọc rõ từng chữ cái **"K-F-K-B"** cả 5 lần → **Đạt**.
  - **[P1] `Fishbein` đọc lệch & không nhất quán:** S43 (4:43.6) đọc **"FISH-bane"** (sai chuẩn Mỹ & ghi chú *"FISH-bine"*), trong khi S80 (9:16.6) đọc đúng **"FISH-bine"**. Không ảnh hưởng 60 s đầu → để Claude quyết có đọc lại 1 câu S43 không.
  - `Woodring` (S69 7:57.9): **"WOOD-ring"** → **Đạt**.
  - `inimical` (S48 5:22.6): **"ih-NIM-ih-kul"** → **Đạt**.
  - `Topeka` (S65 7:22.5): **"tuh-PEE-kuh"** → **Đạt**.
- **[P2] Tên riêng khác:** `Rio Grande` (S78 9:03.5) đọc kiểu Anh **"Rio GRAND"** (1 âm tiết) thay vì *"Rio GRAN-dee"*; `Milford`, `Romulus`, `Minnie`, `Luella`, `Pansy`, `Brinkley` đều chuẩn.
- **Khoảng nghỉ:** nghỉ giữa câu ngắn nhất 0,45 s (đều, không nuốt chữ); nghỉ chuyển phần 1,20 s (S08→S09, S21→S22, S41→S42, S59→S60, S76→S77, S84→S85) hợp lý; nghỉ nội câu dài nhất 0,81 s trong S29 (3:04.4, sau *"peanut butter."*) tạo nhịp hài tốt. Không có khoảng trống chết hay cắt cụt đầu/đuôi file wav.

## 3. Shotlist (`shotlist.md` vs ảnh/phim thật & `timing.json`)

- **Mốc chữ vs `timing.json`:** kiểm toàn bộ 158 chữ mốc trong `shotlist.md` → **158/158 khớp** `timing.json` (0 lỗi thiếu chữ). Lưu ý cảnh 10–13 có chữ lặp nên cần truyền `nth` đúng trong `makeWordClock`.
- **[P0] `maps/kansas-map-vintage.jpg` KHÔNG phải bản đồ bang Kansas:** mở ảnh là bản đồ bảo hiểm cháy Sanborn tháng 11/1911 của **thị trấn Belleville, Kas.** (vài dãy phố), không có bang Kansas và không có Milford → không thể cắm `Pin` Milford (cảnh 1, 10). *Xử lý ở Phần B:* thay bằng bản đồ đường viền bang Kansas tự vẽ gắn nhãn `"Illustration"` (đúng tọa độ Milford); cần Claude quyết tải bản đồ bang Kansas PD thật cho B6b.
- **[P0] `maps/us-map-meyers-1928.jpg` KHÔNG có Kansas, Texas hay Mexico:** mở ảnh tiêu đề ghi *"DIE NORDOSTSTAATEN DER UNION"* (chỉ vùng Đông Bắc Mỹ, dừng ở Chicago/Illinois). Không dùng được cho cảnh 21, 31, 36, 50, 57, 67, 69, 74 (`Route` Milford → Del Rio → biên giới Mexico). Cần bổ sung bản đồ Mỹ/Trung Tây PD thật trước khi dựng cả tập.
- **[P1] Phim `henry-ford-farm-1926-nara.mp4` cảnh bàn ăn (2:16–4:12) KHÔNG hợp thập niên 1920:** 0:00–2:12 là phim xưởng Ford 1926, nhưng từ 2:16 là cuộn khác ghép nối: kiểu tóc/váy phụ nữ và nam thanh niên trông cuối thập niên 1930–1940, bối cảnh là phòng ăn sang có khăn trải bàn/đồ bạc, không phải bếp nông trại Kansas. *Đề xuất:* cảnh bếp/bàn ăn dùng `wheats-worth-1920s-prelinger.mp4` (9:35–11:25, gia đình thập niên 1920 thật); nếu bắt buộc dùng đoạn `FORD` 2:16–2:32 tối bóng thì chỉ ghi `(illustrative)`, tuyệt đối không ghi năm 1926.
- **[P1] Phim `wheats-worth-1920s-prelinger.mp4` KHÔNG có cánh đồng lúa mì Trung Tây:** phim quay nhà máy bột/bánh quy ở Hamburg, New Jersey (chỉ có cảnh nhà máy, dây chuyền và bàn ăn gia đình 1920s). Cảnh 23 (*"KINO/WHEAT đồng ruộng"*) và cảnh 34 (*"WHEAT"*) sẽ thiếu cảnh đồng ruộng.
- **[P1] Cảnh 11 (S10) đưa tên trường chưa kiểm chứng lên hình:** shotlist đòi ghi `"Diploma: Eclectic Medical University, Kansas City"` trên `DossierCard`, nhưng `script-en.md` và `fact-check.md` đều không nêu tên trường này (trái luật SKILL.md §5). *Phần B tự sửa:* ghi đúng theo kịch bản `"School in Kansas City"` + trích dẫn có ghi nguồn `HistoryNet (2018)`.
- **[P1] Cảnh 2 (S02) `context/ballot-1920-dpla.jpg`:** là mẫu phiếu **đảng Dân chủ hạt Franklin, Ohio 1920** có sẵn chữ X to và dòng *"HOW TO VOTE THE DEMOCRATIC TICKET"* ở đầu, còn dòng trống chỉ nằm ở cột phải (*Judicial Ballot*). *Phần B tự sửa:* cắt vào danh sách tên cột giữa/phải kéo xuống dòng trống cột phải, không lộ chữ Ohio/Cox–Roosevelt, gắn nhãn `"1920 sample ballot (illustrative)"`.
- **[P1] Cảnh 12 (S11):** shotlist ghi `KeywordStack` `"4 DAYS"` → nên ghi `"REPORTEDLY 4 DAYS"` cho khớp `fact-check.md` (chỉ có nguồn thứ cấp). *Phần B tự sửa.*
- **[P1] Ảnh quá nhỏ không thể phóng cận:** `kfkb-commerce-card-1923.gif` (**424×233**, nền xanh tím gắt), `kfkb-commerce-card-1926.gif` (**426×224**), `morris-fishbein-1929.png` (**333×1357**), `alf-landon-portrait.jpg` (**500×399**), `benwood-radio-studio-1922.jpg` (**584×437**), `brinkley-portrait-1922.jpg` (**610×969**). Các ảnh `brinkley-toggenburg-goats-1921.jpg` (**990×591**, dê nhỏ sau lưới kẽm) và `brinkley-operating-room-1921.jpg` (**988×790**) phóng cận mặt dê (cảnh 7, 17) hay từng người (cảnh 47) sẽ mờ → chỉ nên đẩy vừa (~55–65 % khung) hoặc đặt dạng `Print` trên `Desk`.
- **[P2] Cảnh 6 (S05) `chicago-tribune-1930-09-18`:** cột tin Brinkley nằm ngay sát tít *"BLACK KLAN SOCIETY ALLEGED IN INDIANA"* — khi dựng cần cắt/popout khít cột 2 để không gây nhiễu. (Ngoài ra `sources.md` dòng 57 ghi nhầm Tribune 18/11 là 183.339; ảnh thật in `188,339` như `fact-check.md` đã ghi.)
- **[P2] Trùng ảnh gốc ở cảnh 6 & cảnh 8:** `brinkley-portrait-1921.jpg` là bản in cắt lại từ chính phim kính `brinkley-portrait-loc-bain.jpg` (cùng ảnh Pennell 1920), không nên đặt sát nhau ở S05 và S07. *Phần B tự đổi* sang dùng `brinkley-postcard-milford.jpg` (chân dung khác) để tránh lặp mặt.

## 4. Cổng chuyển sang Phần B

- 2 P0 là lỗi bản đồ (không đòi đổi lời đọc); 1 P1 giọng (S43) nằm ở 4:43, ngoài 60 s đầu → **tiến hành Phần B** (dựng cảnh 1–13, S01–S12, ~71 s), tự sửa các P1 hình trong đoạn này và ghi rõ chỗ khác shotlist cho Claude quyết ở B6b.
