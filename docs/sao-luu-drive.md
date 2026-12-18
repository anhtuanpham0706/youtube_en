# Sao lưu lên Google Drive rồi dọn máy

Viết 18/12/2026 theo yêu cầu anh Tuấn: sau mỗi lần đăng một tập, sao lưu dữ liệu các tập đã đăng lên Drive rồi xóa bản trên máy.

## Khi nào làm

Ngay sau khi một tập lên sóng (lần đầu: **sau khi tập 3 đăng 18/12 21:00**). Chỉ dọn các tập **đã đăng**. Không đụng tập đang làm (lúc này là tập 4–5), `public/stock-pd/`, `public/brand/`, `out/brand/`, `node_modules/`.

## Đích trên Drive

`~/Library/CloudStorage/GoogleDrive-<tài khoản>/My Drive/The Crowd Ledger - Backup/`, giữ nguyên đường dẫn so với thư mục dự án (ví dụ `.../Backup/out/en-ep03/en-ep03-v3.mp4`), để chép ngược về là chạy lại được.

## Đợt 1 (sau tập 3): danh sách và dung lượng (đo 18/12)

| Nguồn | Chép lên Drive | Xóa trên máy | Khoảng |
|---|---|---|---|
| `out/en-ep01`, `out/en-ep02`, `out/en-ep03` | cả thư mục | cả thư mục | 2,0 GB |
| `out/en02` (pilot), `out/shorts`, `out/fx-lab`, `out/upload-ep01` | cả thư mục | cả thư mục | 0,5 GB |
| `public/en-ep01`, `public/en-ep02`, `public/en02`, `public/en-ep03-brinkley` | file **không** nằm trong git (ảnh gốc, phim, giọng) | chỉ các file đó | 0,7 GB |
| `public/en-ep03` (clip AI minh họa Ponzi, chưa dùng) | cả thư mục | cả thư mục | 0,45 GB |

Tổng giải phóng khoảng **3,8 GB**. File trong git (timing, marks, json nhỏ, ~300 MB) giữ nguyên để `git status` sạch.

## Các bước

1. `rsync -a` từng nguồn sang đích Drive (với `public/`: chỉ danh sách `git ls-files --others` của thư mục đó).
2. Đợi Drive tải lên xong. Kiểm bằng connector Google Drive: đủ số file, tên và dung lượng khớp từng mp4/srt/mp3. Không khớp thì dừng, không xóa.
3. Xóa bản trên máy theo đúng cột "Xóa trên máy". Không xóa file nào ngoài danh sách.
4. Ghi vào `docs/LOG.md`: đã sao lưu gì, ở đâu, giải phóng bao nhiêu; cập nhật STATE.

## Ghi chú

- Media của dự án chỉ khoảng 7 GB, nên dọn xong ổ vẫn không dư nhiều. Ổ còn **14 GB** (18/12) chủ yếu do thứ khác ngoài dự án (ví dụ `~/Library/Caches` 5,9 GB); muốn dọn phần đó thì hỏi anh Tuấn riêng.
- Cần chép ngược: lấy từ thư mục Backup về đúng đường dẫn cũ.
