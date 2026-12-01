# 5. Mổ xẻ 15 video thành công & bình luận khán giả

> Gemini không làm được prompt này, nên Claude Code tự làm ngày 30/11/2026 bằng trình duyệt trong app. Dữ liệu lấy trực tiếp từ YouTube: số view, độ dài, ngày đăng, phụ đề và bình luận. Không đoán số.

## Cách làm

1. **Tìm ứng viên:** chạy 27 truy vấn YouTube, gom 788 video. Lọc theo 4 điều kiện: tiếng Anh, 10–30 phút, đăng từ 30/11/2024, từ 100K view trở lên. Còn khoảng 75 video.
2. **Loại theo hình ảnh:** em xem ảnh khung hình (storyboard YouTube, 27 khung mỗi video). Bị loại: video hoạt hình (Crayon Capital, Casual Economics, Capital Case), dựng 3D (Solve, Mitsi Studio), ảnh hoặc video AI (Thomas Relives History, Western Pioneer), video có người dẫn lộ mặt là chính (Michael Girdley, TheDanocracy), và kênh của đài/hãng (BBC, DW, ITN, CBS).
3. **Bình luận:** mỗi video đọc 40 bình luận "Top" và 100 bình luận "Mới nhất".
   - Cột Khen/Chê/... **đếm tay trên 20 bình luận Top đầu tiên**.
   - Cột "Nhắc AI" đếm trên **cả 140 bình luận**.
4. **Mở đầu:** đọc phụ đề 35 giây đầu của từng video. **Phần kết chưa đọc**, vì em chỉ lấy phần mở đầu.
5. **Giọng AI:** YouTube không công bố video nào dùng giọng AI. Bằng chứng duy nhất có được là **người xem nói trong bình luận**, nên em ghi "khả năng cao", không ghi "chắc chắn". Có **4 video** đủ bằng chứng. Prompt yêu cầu ít nhất 5, nên **chưa đạt mục này**. Video thứ 5 có bằng chứng mạnh (Thomas Relives History) lại dùng ảnh AI nên không vào bảng chính. Em ghi nó ở mục D làm ví dụ đối chứng.

## A) Bảng 15 video

Ghi chú cột cuối: K = khen, C = chê, Y = yêu cầu chủ đề mới, AI = số bình luận nhắc giọng/nội dung AI (trong 140 bình luận), S = chỉ ra sai dữ kiện.

| # | Video | Kênh | View | Phút | Đăng | Định dạng | Giọng | Lời hứa | Mở đầu 30 s | Giá trị gốc | Kiểu tiêu đề | Đã đọc | K/C/Y/AI/S |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Every Apollo Mission Explained](https://www.youtube.com/watch?v=K_7SO-D_CfU) | Supernova | 535K | 13 | 10/2025 | Tư liệu lưu trữ (ảnh NASA trên khung cố định) | Không chắc, 0 bình luận nhắc | Kể đủ mọi chuyến Apollo trong một video | Vào thẳng Apollo 1: vụ cháy giết 3 phi hành gia, rồi rút ra "bài học an toàn" | Ít: ảnh NASA đặt trong một template lặp, 15 chương theo từng chuyến | "Every X Explained" (trọn bộ) | 140 | 5/2/2/0/2 |
| 2 | [NASA Lost This Capsule for 38 Years…](https://www.youtube.com/watch?v=p2awhnS6Poo) | Tracer Line | 194K (8 ngày) | 12 | 11/2026 | Tư liệu lưu trữ (ảnh NASA chỉnh màu + trích dẫn) | Không chắc | Giải bí ẩn Gus Grissom có tự mở nắp khoang Liberty Bell 7 không | Cảnh mở dạng điện ảnh: "3 dặm dưới Đại Tây Dương… robot rọi đèn… đọc được dòng chữ" | Kể một sự kiện cụ thể như truyện trinh thám, trích lời nhân vật lên màn hình | Bí ẩn + "Shocking Truth" | 50 (kênh chỉ có 35 bình luận) | 2/3/0/0/3 |
| 3 | [Inside the Burned Eagle's Nest! – First Film Footage](https://www.youtube.com/watch?v=mScSp_dHKE4) | Mark Felton Productions | 609K | 12 | 10/2026 | Tư liệu (cảnh quay hiện trường độc quyền + ảnh lưu trữ) | Người (Mark Felton tự đọc, có lộ mặt) | Cho xem đầu tiên cảnh bên trong Kehlsteinhaus sau vụ cháy | "Những gì tôi sắp cho xem là…", nói rõ nguồn: một người đi bộ quay 2 ngày sau đám cháy | **Tư liệu độc quyền** + tin nóng | "First Footage" + dấu chấm than | 140 | 2/0/0/0/0 |
| 4 | [Why 90% of Japan is "Empty"](https://www.youtube.com/watch?v=pGKyL7YPnSQ) | RealLifeLore | 750K | 24 | 11/2025 | Giải thích bằng bản đồ | Người | Vì sao dân Nhật dồn vào một dải hẹp | Con số (123 triệu dân, 83% sống trên Honshu) rồi nghịch lý "một đường thẳng" | Bản đồ địa hình/động đất tự dựng | "Why 90% of X is Empty" (con số + nghịch lý) | 140 | 0/5/1/1*/3 |
| 5 | [Why The US-Canada Border Is So Weird](https://www.youtube.com/watch?v=AUkQsCt1gr0) | Geography By Geoff | 1.44M | 11 | 12/2024 | Giải thích bằng bản đồ + bản đồ cổ | Người (lộ mặt ở cuối) | Đường biên dài nhất thế giới lại kỳ quặc vì đâu | Nghịch lý "hai nước thân thiện mà biên giới không đơn giản", rồi "let's dive in" | Bản đồ tự dựng + bản đồ hiệp ước gốc | "Why X Is So Weird" | 140 | 4/1/0/0/3 |
| 6 | [The Extreme Geography Behind The World's Emptiest Countries](https://www.youtube.com/watch?v=pA3VhqEF04w) | Discover Geography | 625K | 20 | 07/2026 | Bản đồ + stock footage | **AI, khả năng cao** (3 bình luận, ví dụ "AI slop voice reading an AI script") | 20 nước chiếm 40% đất liền nhưng dưới 300 triệu dân | "What if I told you…" + con số gây sốc | Thấp: dạng danh sách, stock footage có cảnh sai nước | Danh sách + "Extreme" | 140 | 4/1/0/3/2 |
| 7 | [Patrón Fooled The World And Got What They Deserved](https://www.youtube.com/watch?v=tEdFA2jga6k) | The Philosophy Of Marketing | 2.76M | 12 | 05/2026 | Rise & fall công ty | Không chắc (0 nhắc) | Một ông bán dầu gội dựng nên thương hiệu tequila 5,1 tỷ USD nhờ chuyện gốc gác bịa ra | Tóm cả câu chuyện trong 20 giây (1989, chai đẹp, bán 5,1 tỷ), rồi đặt câu hỏi "how did he fool everyone?" | Góc nhìn marketing riêng + trích dẫn nhân vật + footage thật | Lên án + kết cục ("Got What They Deserved") | 140 | 2/0/3/0/0 |
| 8 | [The Dark Story of Gucci](https://www.youtube.com/watch?v=5MwGYbs62FI) | House of Ruin | 690K | 21 | 07/2026 | Rise & fall gia tộc/công ty | Không chắc; có người khen "very good narration" | Gia tộc Gucci tự hủy | Cảnh án mạng Maurizio Gucci (Milan, 27/3/1995) dựng như phim | Ảnh lưu trữ; **một số ảnh chân dung trông như AI tô màu hoặc dựng lại** | "The Dark Story of X" | 140 | 1/0/0/0/0 |
| 9 | [7 Sneaker Brands That DIED And Nobody Told You](https://www.youtube.com/watch?v=D7WUnmDh0vU) | The Sneaker Audit | 357K | 15 | 04/2026 | Rise & fall thương hiệu (danh sách) | **AI, khả năng cao** ("This narration sounds so robotic…") | 7 thương hiệu từng lớn rồi biến mất | "Có một nghĩa địa trong ngành giày…", liệt kê dấu hiệu từng lớn | Footage/ảnh thật + biểu đồ doanh số | Danh sách + "Nobody Told You" | 140 | 1/3/6/1/3 |
| 10 | [The Hidden Pattern behind all Financial Bubbles](https://www.youtube.com/watch?v=LQ0S_IPUOrM) | Adam's Axiom | 319K | 16 | 01/2025 | Lịch sử kinh tế / cơn sốt tài chính | Không chắc; có người khen "voice and tempo" | Mọi bong bóng đều theo một khuôn | Vào thẳng Tulip Mania bằng con số (1 củ = 15 năm lương) | Chuỗi 7 bong bóng nối bằng một luận điểm; ảnh + biểu đồ đơn giản | "Hidden Pattern behind all X" | 140 | 1/1/3/0/1 |
| 11 | [Would ENRON Even Be That Bad by Today's Standards?](https://www.youtube.com/watch?v=-CN7P-uyd2M) | How Business Worked | 787K | 27 | 10/2025 | Lịch sử kinh tế / bê bối | Không chắc | So Enron với chuẩn mực doanh nghiệp hôm nay | Hỏi thẳng người xem ("Enron thực ra đã làm gì?"), đưa thuật ngữ mark-to-market, rồi câu hỏi so sánh | **Góc nhìn riêng** (so với hiện tại) + cắt phim/stock + cài câu đùa | Câu hỏi khiêu khích | 140 | 3/0/0/1†/2 |
| 12 | [The Entire Story of Route 66 in 15 Minutes!](https://www.youtube.com/watch?v=D1WN9K0AnZ4) | For Old Times Sake | 840K | 16 | 02/2026 | Lịch sử Mỹ thế kỷ 20 | **AI, rất khả năng cao** (10 bình luận, ví dụ "AI narration… mispronounces") | Toàn bộ chuyện Route 66 nhân dịp tròn 100 năm | Móc thời sự (sinh nhật 100 năm) + nghịch lý "đường đã chết từ 1985 mà nay nổi tiếng hơn" | Ảnh lưu trữ + bản đồ cổ + biểu đồ; có người chê bản đồ sai | "The Entire Story of X in N Minutes" | 140 | 2/0/0/10/0 |
| 13 | [14 Things New Yorkers Accepted as Normal in the 70s](https://www.youtube.com/watch?v=pnQE421nNdA) | NYC Nostalgia | 318K | 16 | 01/2026 | Lịch sử Mỹ thế kỷ 20 (ảnh lưu trữ) | **AI, khả năng cao** ("according to this AI voice") | Đời sống New York thập niên 70 qua 14 điều | Gọi thẳng người từng sống thời đó ("for those who were there…") | Ảnh đen trắng thật; kênh bán sách ảnh riêng | Danh sách + hoài niệm | 140 | 0/1/0/1/1 |
| 14 | [Perfect 1950s Family Life Was All An Act](https://www.youtube.com/watch?v=3eESnbl2bEQ) | David Hoffman | 282K | 10 | 09/2025 | Lịch sử Mỹ thế kỷ 20 (phim lưu trữ + phỏng vấn) | Người | Gia đình hoàn hảo thập niên 50 chỉ là màn kịch truyền hình | Clip sitcom gốc, rồi lời bình lật lại | **Phỏng vấn và phim tự quay từ nhiều thập kỷ trước** | Phá vỡ huyền thoại | 140 | 0/0/0/0/0 (≈18/20 là kể chuyện gia đình mình) |
| 15 | [What it Was Like to Live in AMERICA in the 1980s](https://www.youtube.com/watch?v=GoOboOp_ZA4) | It's Different There | 503K | 17 | 12/2025 | Lịch sử Mỹ thế kỷ 20 (clip phim + stock) | Không chắc | Sống ở Mỹ thập niên 80 là thế nào | Gợi cảm giác (neon, synth, "anything was possible"), rồi Reagan, MTV | Thấp: chủ yếu clip phim và ảnh stock; **rủi ro reused cao** | "What it Was Like…" | 140 | 0/0/0/0/0 (20/20 là hoài niệm) |

\* RealLifeLore: 1 bình luận đùa "get a better ai voice model". Kênh này do người đọc, nên không tính là bằng chứng.
† How Business Worked: bình luận "this isn't my ai slop… too high quality" (4.3K like) là **khen** vì video *không* giống AI.

## B) 10 bình luận tiêu biểu về giọng AI hoặc chất lượng

Dịch ý sang tiếng Việt, kèm số like lúc đọc.

1. Route 66 (#12): "Nội dung hay nhưng bị phá bởi quảng cáo và giọng AI đều đều."
2. Route 66 (#12): "Giọng AI đọc sai nhiều từ mà người thật sẽ không sai." Lỗi phát âm tên riêng là lời chê lặp lại nhiều nhất.
3. Route 66 (#12): "Đã tự lấy hình và viết kịch bản thì sao không tự đọc luôn?"
4. Route 66 (#12): "Trông và nghe có vẻ đáng tin, nhưng nhiều bản đồ sai buồn cười." Một lỗi dữ kiện làm người xem nghi cả video là AI.
5. Discover Geography (#6): "Kênh địa lý mà đọc sai cả địa danh nổi tiếng? Giọng AI đọc kịch bản AI à?"
6. Discover Geography (#6, 41 like): "Mấy cảnh thành phố 'Phần Lan' này chắc chắn không phải Phần Lan." Stock footage sai địa điểm bị bắt ngay.
7. Sneaker Audit (#9): "Video AI vô hồn, lời dẫn nghe như robot."
8. NYC Nostalgia (#13, 368 like): người xem bác chi tiết "ghế tàu điện rách" vì ghế thời đó là nhựa cứng. Một câu sai về chi tiết đời thường bị người từng sống thời đó bắt ngay.
9. How Business Worked (#11, 4.3K like): đùa "đây không phải AI slop của tôi, chất lượng cao quá nên hủy đăng ký". Người xem **khen** chính vì video không giống AI.
10. Western Pioneer (ngoài bảng, 420 like): chủ kênh tự ghim lời xin lỗi vì "lỡ dùng 1 ảnh AI ở 13:26". Bình luận 159 like đáp lại: "Tìm được kênh lịch sử không phải AI thật dễ chịu."

## C) 8 bài học cho kênh mới (Suy luận)

1. **Phát âm sai tên riêng là lỗi lộ AI số 1.** Mọi lời chê giọng AI đều bắt đầu từ địa danh hoặc tên người đọc sai. Mỗi tập phải có danh sách tên riêng kèm cách đọc, và nghe soát toàn bộ trước khi xuất.
2. **Sai một dữ kiện làm người xem nghi cả video là AI** (#4 Route 66, #8 NYC). Dữ kiện phải qua fact-checker trước khi thu giọng. Stock footage phải đúng địa điểm (#6).
3. **Giọng AI không làm chết video nếu nội dung tốt.** #12 Route 66 vẫn đạt 840K view dù 10/140 bình luận chê giọng. Nhưng lời chê có thật và lặp lại. Nên chọn giọng tự nhiên nhất có thể, chỉnh nhịp ngắt câu, và cân nhắc giọng người thật về lâu dài.
4. **30 giây đầu theo 3 khuôn hiệu quả:**
   - (a) Cảnh mở dựng như phim (#2, #8).
   - (b) Tóm cả câu chuyện rồi hỏi "vì sao" (#7, #11).
   - (c) Con số hoặc nghịch lý (#4, #5, #6, #12).
   Không video nào mở bằng lời chào hay giới thiệu kênh.
5. **Góc nhìn riêng thắng tóm tắt.** Video nhiều view nhất trong nhóm công ty (#7, 2,76 triệu) và kinh tế (#11, 787K) đều có luận điểm riêng: "Patrón lừa cả thế giới", "Enron có còn tệ theo chuẩn hôm nay?". Không chỉ kể lại.
6. **Chủ đề hoài niệm Mỹ (thập niên 50–80) tạo rất nhiều bình luận** từ người xem lớn tuổi kể chuyện đời mình (#12–15). Đây là khán giả Mỹ RPM cao, và họ **bắt lỗi chi tiết đời thường rất nhanh**.
7. **Format "template + ảnh" vẫn đạt view nhưng mỏng.** #1 và #6 có ít giá trị gốc, nhận nhiều lời sửa dữ kiện, và gần đúng hình mẫu YouTube gọi là "slideshow" (xem `4-policy.md`). Kênh mới nên đầu tư vào bản đồ, biểu đồ, văn bản gốc tự dựng, như #4, #5, #10.
8. **Tư liệu độc quyền hoặc thời sự là lợi thế lớn nhất** (#3 Mark Felton: cảnh quay đầu tiên sau vụ cháy; #12: móc 100 năm Route 66). Kênh mới khó có tư liệu độc quyền, nhưng **móc vào ngày kỷ niệm hoặc tin mới** thì làm được: lên lịch đề tài theo mốc tròn năm.

## D) Đối chứng ngoài bảng: AI cả hình lẫn giọng

[The Entire History of the Las Vegas Strip in 20 Minutes](https://www.youtube.com/watch?v=BKGFsNI7gyk), kênh Thomas Relives History. 697K view, 20 phút, đăng 06/2026.
- Hình gần như toàn bộ là ảnh AI "tái hiện". Mô tả các video khác của kênh ghi "AI-powered historical reconstruction".
- Bình luận: "Can't get past the awful AI voice and tone", "AI doesn't know that the sentence should be continuous".
- **Kết luận:** vẫn đạt view lớn, nhưng đây đúng là dạng CookStudio ghi nhận có tỷ lệ bật kiếm tiền thấp nhất (ảnh AI 31,9%). Không phải hướng của mình.

## Giới hạn

- Chỉ đọc 35 giây đầu của phụ đề. Phần kết và số phần (trừ các video có chương: #1 có 15 chương, #2 có 5, #7 có 13) chưa đo.
- Đếm Khen/Chê theo cảm nhận của em trên 20 bình luận Top. Rất nhiều bình luận là kể chuyện cá nhân, không thuộc nhóm nào.
- Thumbnail chưa xem riêng. Cột "kiểu tiêu đề" chỉ dựa vào tiêu đề.
