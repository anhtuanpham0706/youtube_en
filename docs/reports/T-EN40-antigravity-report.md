# Báo cáo T-EN40 (Antigravity)

- **Kết quả:** Xong (tư liệu PD mới + sửa đủ 8 P1 & 11 P2 hook + dựng & render trọn tập 3 v1, 0đ)
- **Thời gian máy:** ~90 phút (render chính 45 phút + vá 2 cảnh nền tối 2 phút + hậu kỳ/soát 10 phút)

## Đầu ra & số đo
- `out/en-ep03/en-ep03-v1.mp4`: **1920×1080, 30 fps, 10:35 (635,33 s, 19.058 khung), 806 MB**, h264 + aac.
- Âm lượng: **−15,0 LUFS** (`loudnorm=I=-14.5:TP=-1.5`), đỉnh **−1,3 dBTP**, LRA **2,5 LU** · Bản điện thoại `en-ep03-v1-phone.mp4`: **97 MB** (< 120 MB, 1280×720 crf 26) · `en-ep03-v1.srt`: **204 phụ đề**.
- `npx tsc --noEmit -p .`: **0 lỗi** · Tập 1–2 **không đổi hình** (chỉ thêm prop mặc định giữ nguyên ở `DateTag`, `CardLabel`, `Stamp`, `BarCompare`, `QuestionCard`).
- `soat.mjs` (`out/en-ep03/soat-v1/soat.md`): khung đen **0**, hình đứng yên ≥ 6 s **0**, tiếng tắt ≥ 4 s **0**, −15 LUFS, đỉnh −1,3 dBFS (**"Máy không thấy lỗi nào."**).
- Nhịp & tỷ lệ: **127 đoạn cảnh** (đủ 78 cảnh / 90 câu), **13 cắt trước 0:30**, chuyển cảnh không `cut` **32/127 (25,2 %)**, cảnh dài nhất **12,43 s** (≤ 20 s), 328/328 `cue()` khớp `timing.json`, **trang chữ 202,2 s / 635,3 s = 31,8 %** (≤ 50 %).
- Tờ khung cho Claude: `out/en-ep03/sheet-v1-{1..4}.jpg` (**1600×1120 px/tờ**, 318 khung mỗi 2 s) + `out/en-ep03/soat-v1/thu-nho.jpg`.

## Tư liệu mới & xử lý nguồn (đã ghi `sources.md`)
- **2 bản đồ PD thật (đóng 2 P0):** `maps/kansas-state-glo-1925-nara.jpg` (3840×2688, Bộ Nội vụ Mỹ/GLO 1925, NARA 7369110, PD-USGov — in rõ Milford & Junction City); `maps/us-map-eb1911.jpg` (2668×1792, *EB1911*, PD — đủ Kansas, Texas, Rio Grande/Mexico & Canada). Đã ghi rõ loại 2 bản đồ cũ sai vùng (`kansas-map-vintage`, `us-map-meyers-1928`).
- **Phim `wheats-worth`:** kiểm metadata archive.org (`date: "1920s ca"`, `licenseurl: null`, `rights: null`; `19_36_01_01` là mã giờ băng; phim quảng bá nhà máy bột NJ). Giấy phép không ghi rõ PD → **bỏ hẳn, gỡ cả khỏi hook**.
- **Đồng ruộng & cảnh nhà 1920s:** tải `film/harvesting-wheat-1921-nara.mp4` (`fc-fc-2025`, NARA 1921, PD-USGov, dùng cảnh 23 & 34) + ảnh `radio/women-listening-radio-1928-loc.jpg` (LoC `LCCN2016889033`, 1928, PD — thay `wheats-worth` & Ford bếp).

## Bảng sửa 8 P1 & 11 P2 (hook-review T-EN39)
| Mục | Trạng thái | Cách sửa |
|---|---|---|
| P1-1 Khung đầu bảng chữ KINO | Đã sửa | Đổi `KINO from={78.5}` (cách bảng chữ 7 s); kiểm bằng mắt toàn bộ 11 `FilmClip` (22 khung đầu–cuối sạch) |
| P1-2 Lọt tít "BLACK KLAN…" | Đã sửa | Cắt riêng cột 2 `Clipping` (`x=376..574`, trước cột 3 ở `x=584`) trên `Desk` |
| P1-3 Mộc đè "Brinkly" | Đã sửa | Đẩy mộc xuống vùng kem trống dưới dòng (`y=812`, `bg=paperCard`), đổi sang `cut` |
| P1-4 Chữ che mặt Minnie | Đã sửa | Đặt `KeywordStack` ở `x=1160, y=600` dưới vai Brinkley; khung cuối giữ đủ 2 mặt |
| P1-5 Chữ hiện trước lời | Đã sửa | Bỏ `sub` "Milford" ở 10b; móc "STILL MARRIED" đúng `cue("S11","wasn't")` |
| P1-6 Lặp chân dung 4 lần | Đã sửa | Cảnh 8 dùng ảnh 1921 đội mũ cắt từ `brinkley-and-wife`; cảnh 10d dùng `hospital` rộng; `BAIN` chỉ 6b & 11 |
| P1-7 Khoảng 4,3 s không sự kiện | Đã sửa | Tách 13a tại "patient" sang `brinkley-operating-room-1921` (khoảng tối đa ~3,1 s) |
| P1-8 Nhãn/nguồn `wheats-worth` | Đã sửa | Bỏ hẳn khỏi tập & hook; thay 9b bằng ảnh LoC 1928 `women-listening-radio-1928-loc.jpg` |
| P2-1 Nhãn "Illustration" mờ | Đã sửa | Thêm prop `pill` kiểu `SourceTag` cho `CardLabel` & `BarCompare` (mặc định cũ giữ nguyên cho tập 1–2) |
| P2-2 `DateTag` ô đỏ trống | Đã sửa | Thêm prop `hideBeforeAt` (mặc định `false`), bật `true` trên toàn tập 3 |
| P2-3 Highlight "ried" lệch | Đã sửa | Đo Vision OCR chính xác (`y=1152, h=54`) |
| P2-4 Lộ "baby boy"/"Billy" | Đã sửa | Khung hẹp 3 dòng đầu + mặt nạ tối mềm phần dưới trang Flower ở S12 |
| P2-5 Phụ đề lộ sớm S10 + Dossier | Đã sửa | Tách phụ đề S10 ở "put it,", bỏ dòng thừa, vào `PullQuote` từ "writer" |
| P2-6 "POPULATION ~300" sớm | Đã sửa | Đổi mốc sang `cue("S09","about")` |
| P2-7 Bản đồ Kansas bè ngang | Đã sửa | Thay bằng bản đồ PD thật `kansas-state-glo-1925-nara.jpg` |
| P2-8 "DOCTOR WANTED" đè mặt | Đã sửa | Đặt góc trời phải trên ảnh rộng `hospital` (`x=1120, y=120`), không chạm phụ đề |
| P2-9 "SEPT. 17, 1930" gây nhầm | Đã sửa | Đổi thành `"LICENSE REVOKED · SEPT. 17, 1930"` |
| P2-10 "Why?" chạm kính, gạch ngắn | Đã sửa | Chữ `left=100` bên trái ảnh 1921 đội mũ; gạch dài `400 px` |
| P2-11 Mở đầu tối đen | Đã sửa | Đoạn KINO `78.5 s` rộng, sáng (`brightness 1.12`) |

## Danh sách `GIỮ` (3/6) & chỗ khác shotlist
- **`GIỮ` (3):** Cảnh 18 (`first-goat-gland-baby-1920`, tít + em bé rồi bung `PrintStack`), Cảnh 28 (`p165` `ExcerptPopout` *"I think she is wormy…"*), Cảnh 47 (`brinkley-operating-room-1921`, máy đi ≥ 3 đích + `Spotlight`).
- **Khác shotlist (theo duyệt chéo & T-EN40):** Bỏ hẳn `wheats-worth` và `henry-ford-farm` (cảnh bếp 9b, 34, 35, 50, 67 dùng `women-listening-radio-1928-loc.jpg`, `farmer-crystal-radio-1922.jpg` và `harvesting-wheat-1921-nara.mp4`). Ảnh < 620 px (`kfkb-commerce-card`, `benwood`, `P1922`, `fishbein-1929`, `alf-landon`) đều đặt `Print` trên `Desk`. Cảnh 63 & 65 chỉ ghi `"180,000+"`. Hồ sơ KFKB ngoài tr. 3, 12, 13, 165 chỉ dùng thẻ chữ/đồ họa `"Illustration"`, không dựng giả trang.
- **Cần Claude quyết:** Giọng S43 (`4:43.6`, đọc *"FISH-bane"*) giữ nguyên theo task, chờ Claude/anh Tuấn quyết.
