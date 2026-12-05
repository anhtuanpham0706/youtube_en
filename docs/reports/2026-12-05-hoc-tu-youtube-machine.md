# Học từ YouTube Machine (05/12/2026)

Nguồn đọc: `~/Downloads/youtube-machine` bản 1.4.0, chỉ README, CHANGELOG, LICENSE và dòng chú thích đầu các công cụ trong `tools/`. Nội dung skill nằm sau Cổng YTM (cần đăng nhập Gmail đã mua), phiên này chưa nối nên không đọc.

**Giấy phép:** 1 người, 2 máy, không đăng lại một phần bộ skill. → **Không chép script của họ vào repo này** (repo lên GitHub). Nếu dùng thì gọi thẳng từ thư mục `~/Downloads/youtube-machine/tools/`, kết quả ghi vào thư mục tập của mình.

## Quy trình của họ, so với mình

| Ý | Họ | Mình hiện tại | Đề xuất |
|---|---|---|---|
| Tiêu đề + thumbnail | Chốt **trước** khi viết kịch bản (bước 6c), kèm bằng chứng có người xem chủ đề | Làm ở B10, sau khi dựng xong | **Đưa lên B0:** brief có 2 tiêu đề + ý thumbnail + 3–5 video vượt trội cùng chủ đề |
| Dựng từng đoạn | Dựng đoạn mở đầu trước làm bản thử, duyệt rồi mới dựng tiếp và ghép | Dựng cả tập rồi soát, tập 1 mất 3 vòng, tập 2 mất 3 bản | **B6a:** Anti dựng 60 giây đầu → cut-reviewer soát nhẹ → mới dựng phần còn lại |
| Soát máy trước soát người | `soat.mjs`: khung đen, hình đứng yên, tiếng tắt, âm lượng, tờ 30 khung + tờ 8 khung cỡ điện thoại | Anti tự soát theo checklist, cut-reviewer đo lại nhiều thứ | Anti chạy `soat.mjs` và đính `soat.md` vào báo cáo; cut-reviewer đọc số đó, bớt tự đo → **đỡ quota** |
| Luật 30 giây đầu | Máy soát: ~75 từ đầu, mỗi câu < 15 từ, có câu hỏi, không chào hỏi/xin sub | Chưa có luật cứng | Thêm vào B3: chạy `voice_lint.mjs --chi-30s` trên `script-en.md` |
| Nhịp cảnh | Máy soát shotlist: ≥ 6 lần đổi cảnh trong 30 s đầu, ảnh tĩnh > 3,5 s phải đánh "GIỮ", tối đa 6 cảnh GIỮ | Nhịp do mắt cut-reviewer bắt | Ghi 3 ngưỡng này vào mẫu `shotlist.md` (mình tự viết, không chép script) |
| Chống lặp khuôn | `chong-lap.mjs` so kịch bản mới với tập cũ; sổ khác biệt | Tập 1–2 cùng khuôn "kẻ lừa đảo lên – sụp" | Thêm `docs/so-khac-biet.md`: mỗi tập ghi khuôn mở đầu, cú lật, kết; B2 phải khác ≥ 2 mục |
| Học từ số liệu | `nhap-studio.mjs` nhận zip xuất từ Studio, ghi `learnings.md`, chỉ tầng nghẽn (ít hiển thị / ít bấm / bỏ sớm) | Anh gửi số 48 giờ cho Claude, chưa có nơi ghi | Thêm `docs/learnings.md`; sau 48 giờ anh xuất CSV Studio, chạy `nhap-studio.mjs` |
| Chọn đề | `radar.mjs`: gợi ý YouTube, video vượt trội ở kênh nhỏ, độ tràn, Wikipedia/Trends; chạy hằng tuần | Chọn đề theo `ep-lineup` | Dùng radar khi chọn tập 4–8 (từ hạt giống: ponzi, swindle, con man, 1920s fraud…) |
| Thumbnail so cỡ nhỏ | `lam-thumbnail.mjs so`: ghép các bản cạnh nhau ở cỡ trang chủ | T-EN26 làm tay | Dùng cho tập 3 trở đi |
| Mổ xẻ đối thủ | `mo-xe-dung.mjs`: điểm cắt, nhịp, tờ khung từ link | T-EN20 làm tay | Dùng khi khảo sát lần sau |
| Thời lượng | Kênh < 1.000 sub: 8–15 phút | Tập 1: 12:38 | Giữ nguyên |

## Không cần học

- Ảnh/clip AI (Flow AIC), Blender, CapCut, khối vuông WebGL: kênh mình dùng tư liệu thật + Remotion, đã ổn.
- `progress.md` theo bảng ô vuông: STATE.md của mình đã làm việc này.

## Thứ tự nên áp (rẻ trước)

1. B0 có tiêu đề + thumbnail + video vượt trội (tập 3 Ponzi).
2. Luật 30 giây đầu + 3 ngưỡng nhịp vào mẫu kịch bản/shotlist.
3. Dựng 60 giây đầu trước (B6a) + `soat.mjs` trong báo cáo Anti.
4. `learnings.md` + `nhap-studio.mjs` sau khi tập 1 đủ 48 giờ (~08/12).
5. `so-khac-biet.md`, radar cho lineup tập 4–8.
