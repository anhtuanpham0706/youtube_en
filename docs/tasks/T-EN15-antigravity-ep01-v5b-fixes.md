# T-EN15: Sửa tập 1 bản v5 theo cut-review → v5b

- **Chủ:** Antigravity · **Giao:** 02/12/2026 bởi Claude Code · **Bước:** B6 (sửa dựng) sau B7
- **Trần chi phí:**
  - 0đ cho hình.
  - ElevenLabs tối đa **500 credit**, chỉ dùng khi phải đọc lại S22, S30, S87 (mục C).
  - Không ảnh/video AI. Không đọc/sửa `.env`. Không commit media (nhưng **có commit** `public/en-ep01/vo/timing.json` nếu đổi).
- **Không đổi lời.**

## Đầu vào

- Review: `docs/reviews/T-EN08-ep01-v5-cut-review.md` (1 P0, 5 P1, 10 P2). Mốc giờ trong review theo bản v5.
- Code: `src/episodes/EnEp01Miller.tsx`, `EnEp01Parts.tsx`, `src/en-fx/`.
- Shotlist: `research/en-01/ep01-miller/shotlist-v5.md`.

## A. P0 và P1 (bắt buộc)

1. **P0, S43:** bỏ hẳn `extra/p4-broad-street-manhattan.jpg`; đây là ảnh màu chụp gần đây.
   - Từ đầu S43 dùng trang `p126` như v4.
   - Bỏ lower third "c. 1900".
   - Trong `sources.md` ghi rõ ảnh này "ảnh hiện đại, không dùng", và bỏ khỏi sổ nguồn nếu đã thêm.
2. **Thẻ câu hỏi (`QuestionCard`):** câu hỏi chính hiện đúng `at` (bỏ `Math.min(at,0.35)`). Trước mốc đó:
   - **S19:** 3 dòng nhỏ "a receipt" · "a real dollar" · "every Monday" hiện theo cue S19 "receipt", "dollar", "Monday".
   - **S97:** giữ trang `p151` (gạch `v_greater`) tới cue S97 "asking", rồi mới dip sang thẻ.
   - **S108:** "The names change." hiện ở đầu câu, "The script doesn't." hiện ở cue "script", rồi tới câu hỏi ở "Where".
3. **S45 PullQuote:** giữ `p126` từ đầu S45, highlight dòng "police inspector" ở cue "Ammon". Cắt sang PullQuote ở cue "into" − 0,3 s.
4. **S106 "Don't Be Ponzied":** `Underline` dưới tít ở cue "Ponzi's"; máy dừng ở thân bài ở cue "script"; `DateTag` "1920".
5. **Trang chữ ≤ 50 %, và mỗi phần ≥ 2 hình không phải trang chữ.** Chèn theo bảng "Chèn hình" trong review, với các chỉnh sau của Claude:
   - **Dùng đúng như review:**
     - S55: thẻ điện tín "Illustration".
     - S58: `BigNumber` "$175,000" + "→ Europe · never traced".
     - S61 và S69: bản đồ tự dựng "Illustration", `Route` Brooklyn → Montreal, `Pin` "Canada"; S69 thêm `DateTag` "NOV. 24, 1899".
     - S64: `BigNumber` "$250,000" "into the lawyer's name".
     - S65: đoạn đám đông chưa dùng trong `FilmClip` 1901, nhãn "(illustrative)".
     - S79–S80: `MoneyFlow` nhỏ "Ammon → Mrs. Miller: $5/week → $40/month".
     - S81: sơ đồ "missing link".
     - S82, S94: callback `SING`, mỗi lần crop khác.
     - S84: `PullQuote` "I am a thief…" trên nền p146 mờ.
     - S50: bản đồ NY → Boston "satchel · $50,000".
     - S51: callback poster bank-run, crop đám đông, grayscale.
     - S52: `BigNumber` "$28,000" rồi "$5,000 fee".
     - S32: sơ đồ mặt bằng nhà "parlor / pantry / bathroom".
     - S95: `BigNumber` "$60,000" "of more than $1,000,000".
     - S28: bản đồ Bắc Mỹ, `Pin` Louisiana và Manitoba.
   - **Không dùng:** `p7-ny-court-of-appeals-room.jpg` cho S90–S91. Đó là tòa ở Albany, còn vụ xử năm 1903 diễn ra ở New York. Thay bằng `CourtQuote` "I know of no rule of law that will permit counsel to advise how a crime can be committed." ở S91.
   - **S33–S34:** không dùng callback Herald. Dùng sơ đồ mặt bằng của S32 kéo dài: các ô phòng đầy dần người, chữ "FRIDAY" hiện ở cue "Fridays".
   - Mọi bản đồ/sơ đồ tự dựng: nét kiểu bản vẽ cũ theo `theme.ts`, nhãn "Illustration".
   - Đo lại tỷ lệ trang chữ sau khi sửa và ghi vào báo cáo.

## B. P2 (làm hết, nhanh)

- **S07:** gạch đỏ ở `cue("S07","who",1)`; câu hỏi hiện ở cue "ended".
- **S100:** bỏ `SplitCompare` (chỉ hiện được 1 s), giữ `KeywordStack`. Ảnh Ponzi 1920 không phóng quá 1,5× kích thước gốc.
- **S105:** callback p134 làm grayscale, crop chặt dòng "miserable swindle", chỉ một `Circle`.
- **S30:** chỉ gạch `m_stamp`, không zoom lại cả biên lai.
- **Stamp SWINDLE:** mờ dần sau 3 s.
- **MoneyMachine:** phóng phần tử ×1,5 và đặt giữa khung.
- **C5 (Herald):** tăng sáng/độ tương phản cho thấy rõ đám đông.
- **Màn kết:** dòng nguồn thêm "Wikimedia Commons".
- **`.srt`:** tách các cue dài > 84 ký tự ở dấu phẩy. Số viết bằng chữ số (năm, tiền).
- **Bản điện thoại:** đích −1,5 dBTP trước khi mã hóa AAC.

## C. Nghe S22, S30, S87

- Nghe xem âm "Th" đầu câu có bị xén không.
- Nếu bị xén: đọc lại riêng câu đó bằng George (`--force` chỉ cho câu đó; ≤ 500 credit), rồi chạy lại cả timing.
- Nếu không xén: ghi "không xén" vào báo cáo.

## Đầu ra

- Code sửa, `npx tsc --noEmit -p .` sạch, `npx remotion compositions src/index.ts` chạy được.
- `out/en-ep01/en-ep01-v5b.mp4`, `en-ep01-v5b-phone.mp4`, `en-ep01.srt`, `sheet-v5b-*.jpg` (không commit).
- Báo cáo `docs/reports/T-EN15-antigravity-report.md` (≤ 40 dòng), gồm:
  - tỷ lệ trang chữ mới, và số hình không phải trang chữ của từng phần;
  - kết quả nghe S22, S30, S87;
  - credit đã dùng.

## Tự soát

- [ ] Không còn ảnh Broad Street ở bất kỳ đâu
- [ ] Trang chữ ≤ 50 %; mỗi phần ≥ 2 hình không phải trang chữ
- [ ] 3 thẻ câu hỏi: chữ câu hỏi không hiện trước lời; không màn đứng yên > 5 s
- [ ] Mọi đồ họa tự dựng có nhãn "Illustration"
- [ ] Commit cả `timing.json` nếu đổi

## Xong thì

Cập nhật dòng Antigravity trong `docs/STATE.md` thành "Xong T-EN15, chờ Claude (cut-reviewer v5b)", commit + push.
