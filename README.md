# Lớp Cô Đậu Đậu — Học tiếng Nhật từ đầu

Ứng dụng học tiếng Nhật của học sinh **Dương Đăng Thanh**, chạy local bằng tiếng Việt, không cần tài khoản hay cài thư viện.

## Chạy

Trong thư mục `nihongo`, chạy:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Mở http://127.0.0.1:8765. Dừng bằng Ctrl+C. Có thể mở trực tiếp `index.html`, nhưng chạy server giúp lưu trữ ổn định theo cùng địa chỉ trình duyệt.

## Lộ trình

1. Hiragana: học 5 chữ mỗi buổi. Chạm thẻ để nghe, đánh dấu đã học, viết theo hình mờ rồi luyện tập.
2. Katakana: luyện từng hàng như Hiragana. Có thêm các hàng âm đục và bán đục.
3. N5: 49 từ vựng khởi đầu theo chủ đề và 10 mẫu ngữ pháp kèm ví dụ và câu hỏi. Đây là nội dung nhập môn, không phải toàn bộ giáo trình N5.
4. Ôn tập: nhận diện chữ, nghe chọn chữ, từ đến hạn. Từ nhớ đúng có khoảng cách ôn 1, 2, 4… ngày; sai sẽ ôn lại sau 10 phút.

Tiến độ, mục tiêu và XP được lưu bằng localStorage. Dùng Cài đặt → Xuất tiến độ để sao lưu. Không lưu dữ liệu nhạy cảm. Mỗi lượt thao tác học được tính vào mục tiêu; không phải số phút học thực tế.

Phát âm dùng Web Speech API và giọng Nhật của thiết bị; mức hỗ trợ/offline tùy hệ điều hành. Luyện viết là bảng vẽ tự do, chưa chấm nét tự động. Phông chữ Google được tải khi có mạng; mất mạng tự dùng phông hệ thống, các chức năng học vẫn hoạt động (trừ giọng đọc cần mạng).

## Phím tắt

- Từ vựng: Space lật thẻ, ← → chuyển từ.
- Câu hỏi: 1–4 chọn đáp án, Enter sang câu tiếp theo.

## Cấu trúc

- index.html: trang chạy ứng dụng
- style.css: giao diện responsive
- data.js: dữ liệu chữ, từ vựng, ngữ pháp
- app.js: tương tác, lưu tiến độ, lịch ôn tập

## Học theo từng bài

Chọn **Học từng bài** trong menu. Lộ trình có 47 bài: 15 Hiragana, 15 Katakana, 7 chủ đề từ vựng và 10 ngữ pháp N5 nhập môn.

Mỗi bài đi qua **Học mới → Luyện nhớ → Kiểm tra**. Trong phần luyện nhớ, tự nhớ trước rồi lật đáp án để tiếp tục. Bài kiểm tra cần đúng ít nhất 80%; với bài ngữ pháp một câu hỏi, cần trả lời đúng câu đó. Có thể học lại bài chưa đạt hoặc chuyển đến bất kỳ bài nào trong danh sách.

Ứng dụng tự lưu giai đoạn, vị trí và câu trả lời sau mỗi thao tác. Vào lại bài đang học để tiếp tục. Khi hoàn thành bài, chữ được đánh dấu đã học; từ vựng mới được đưa vào lịch ôn sau một ngày. XP hoàn thành chỉ được cộng một lần cho mỗi bài. Bản sao lưu cũ vẫn nhập được; bản mới bao gồm cả tiến độ bài học.

Kiểm tra logic bài học: `node test-lessons.cjs`.

## Test phản xạ bảng chữ cái

Chọn **⚡ Test phản xạ** trong menu:

- Chọn Hiragana, Katakana hoặc trộn hai bảng.
- Phạm vi: 46 chữ cơ bản mỗi bảng, thêm âm đục/bán đục, hoặc chỉ chữ đã học.
- 4 tốc độ: chậm 8 giây, vừa 5 giây, nhanh 3 giây, siêu tốc 1,5 giây mỗi câu.
- Phiên 10, 20 hoặc 40 câu. Hai chiều: chữ → cách đọc, cách đọc → chữ.
- Trả lời bằng chuột/cảm ứng hoặc phím 1–4; Chọn đáp án hoặc hết giờ sẽ tự chuyển sang câu tiếp theo. Kết quả câu trước hiển thị bên dưới câu mới; câu cuối tự mở kết quả.
- Có nút tạm dừng; chuyển tab tự tạm dừng và ẩn câu hỏi. Khi tiếp tục, thời gian còn lại được giữ nguyên. Tải lại trang sẽ bỏ phiên đang chạy.
- Đúng: 100 điểm và tối đa 50 điểm thưởng theo thời gian còn lại. Sai/hết giờ: 0 điểm. XP: 2 cho mỗi câu đúng, cộng khi kết thúc phiên.
- Kết quả gồm độ chính xác, thời gian trung bình của câu đúng, chuỗi đúng dài nhất, số câu hết giờ và các chữ cần luyện lại. Nếu có ít hơn 4 chữ cần ôn, ứng dụng bổ sung chữ khác để tạo đáp án lựa chọn.
- Lưu tối đa 20 phiên, hiển thị 5 phiên gần nhất. Lịch sử được đưa vào bản sao lưu. Điểm phụ thuộc cả phạm vi, chiều câu hỏi và tốc độ; so sánh các phiên có cùng cấu hình.

Kiểm tra đồng hồ và tính điểm: `node test-reflex.cjs`.

## Luyện chính xác sau khi học xong bảng chữ

Mục **Luyện chính xác** (`#drills`) có 50 câu gốc với đáp án được chọn theo cặp dễ nhầm: hình chữ, âm đục/bán đục, âm ghép và chữ nhỏ, âm ngắt っ/ッ, trường âm. Có bài tổng hợp và nhóm chữ hay sai. Các cụm dùng cho luyện cách đọc không nhất thiết là từ vựng có nghĩa.

Ba cách luyện: chữ → romaji; romaji → chữ; tự gõ romaji. Chọn 12/24/40 câu; một phiên có thể lặp câu để củng cố. Chọn đáp án là chuyển ngay; câu trước có phản hồi bên dưới. Kết quả cuối phiên lưu lại toàn bộ câu sai, đáp án đúng và nút nghe mẫu. Giọng tổng hợp phụ thuộc thiết bị, không thay thế bài nghe thu âm chuẩn.

Thống kê lỗi được lưu sau mỗi câu và đi kèm bản sao lưu. Một mục từng sai còn trong nhóm cần ôn cho đến khi đúng 3 lần liên tiếp. Tiến độ bài học cũ được giữ nguyên; ứng dụng không tự đánh dấu hoàn thành các bài chỉ dựa trên lời khai đã học.

Kiểm tra: `node test-drills.cjs`.

## Deploy lên Netlify

Kết nối repository GitHub `duongdangthanh/fuyu-japanese` với Netlify và chọn nhánh `main`. Để Base directory trống. Cấu hình trong `netlify.toml` tự đặt build command là `node build.cjs` và publish directory là `dist`. Không cần biến môi trường hay dịch vụ backend. Build chỉ sao chép các tài nguyên chạy ứng dụng, không đưa tệp test và tài liệu vào website.

Chạy `npm test` để kiểm tra và `npm run build` để tạo bản deploy trên máy.

Khi website đã deploy, điện thoại và tablet truy cập URL HTTPS của Netlify, không cần cùng Wi-Fi với máy tính. Tiến độ vẫn lưu riêng theo trình duyệt và tên miền; dữ liệu local ở `127.0.0.1` không tự chuyển sang Netlify. Xuất bản sao lưu trên địa chỉ local, rồi nhập lại trên website Netlify nếu muốn tiếp tục tiến độ cũ. Ứng dụng chưa đồng bộ tiến độ giữa các thiết bị.

## Bài đọc dài trộn chữ

Vào **Bài đọc trộn chữ** (`#reading`) để tạo 64/128/256 cụm ngẫu nhiên, chia thành các dòng 8 cụm. Chọn Hiragana, Katakana hoặc hai bảng trộn; phạm vi cơ bản, nâng cao (âm đục/bán đục, âm ghép, âm ngắt và trường âm), hoặc tất cả. Mỗi cụm giữ nguyên âm ghép hoặc chuỗi luyện âm, không cắt rời chữ nhỏ.

Có chế độ giãn chữ/liền mạch, hiện/ẩn romaji, chạm từng cụm để xem cách đọc và nghe, nghe từng dòng. Tự gõ romaji theo từng cụm, cách nhau bằng dấu cách để chấm từng dòng. Tô màu từng cụm đúng/sai; câu trả lời thừa cũng được tính vào tổng để tránh đạt 100% khi nhập thêm nội dung. Có thể sửa và chấm lại. Chưa chấm phát âm bằng microphone.

Đây là chuỗi ngẫu nhiên không mang nghĩa, không phải đoạn văn tiếng Nhật tự nhiên. Giọng đọc tổng hợp phụ thuộc thiết bị và có thể không đọc đúng nhịp chuỗi vô nghĩa. Bài đọc và kết quả chỉ giữ trong phiên trang đang mở, không đưa vào bản sao lưu. Tạo bài mới có bước xác nhận thay thế bài hiện tại.

Kiểm tra: `node test-reading.cjs`.

## Từ vựng theo Minna no Nihongo sơ cấp 1

Trong **Từ vựng N5**, chọn tab **Minna no Nihongo · Bài 1–25**. Bộ hiện tại có đầy đủ **998 mục từ từ tài liệu Markdown do người dùng cung cấp**, thay cho bộ bổ trợ 150 từ trước đây. Kana, kanji, nghĩa, thứ tự và ghi chú của mọi dòng được giữ nguyên. “Đầy đủ” là theo tài liệu này; các phiên bản sách có thể khác nhau.

Nguồn gốc được giữ tại `content/minna_no_nihongo_so_cap_1_tu_vung.md`. `scripts/import-minna.cjs` kiểm tra 25 bài, sinh dữ liệu `book-data.js`, ghi tổng số mục và SHA-256 của nguồn. Build tự tạo lại dữ liệu để không bỏ quên thay đổi trong tài liệu. `test-minna-source.cjs` so sánh từng dòng với nguồn, kiểm tra không bỏ sót mục nào.

Romaji được bổ sung bằng bộ chuyển kana theo kiểu Hepburn trong `scripts/kana-romaji.cjs`, có xử lý âm ghép, っ nhỏ, trường âm, katakana mở rộng và một số câu chào/trợ từ đặc biệt. Nguyên âm dài được viết bằng chữ lặp theo kana (ou, ei, aa...), không dùng dấu macron. Romaji hỗ trợ nhận diện chữ; không thể hiện trọng âm cao độ. Các phần trong ngoặc và mẫu có dấu ~ vẫn giữ vai trò ghi chú, không phải đọc thành một từ liền. Nút nghe bỏ phần trong ngoặc và chọn cách đọc chính khi có nhiều biến thể.

Mỗi bài có thẻ lật, phát âm, đánh dấu đã học, chuyển bài và kiểm tra nghĩa riêng. Kiểm tra chọn xong tự sang câu; kết quả lưu điểm tốt nhất và liệt kê từ sai. Điểm kiểm tra của bộ 6 từ cũ được đặt lại khi nâng cấp sang bộ đầy đủ; dữ liệu từ đã đánh dấu học và từ riêng vẫn giữ, khớp theo từ/cách đọc. Từ riêng và tiến độ đi kèm bản sao lưu JSON. Tab từ vựng N5 theo chủ đề vẫn hoạt động.

Mục **Thêm từ trong sách của bạn vào bài…** nhận mỗi dòng theo mẫu `từ | cách đọc kana | romaji | nghĩa tiếng Việt`; tối đa 200 từ thêm mỗi bài. Dữ liệu riêng lưu trong trình duyệt. Sau khi đánh dấu đã học, từ được đưa vào lịch ôn hiện có.

Kiểm tra: `npm test` (gồm kiểm tra 998 dòng nguồn và romaji).

### Luyện từ vựng hai chiều

Trong mỗi bài Minna và mục Ôn tập, chọn **Tiếng Nhật → nghĩa Việt**, **Nghĩa Việt → tiếng Nhật**, hoặc **Trộn hai chiều** trước khi bắt đầu kiểm tra. Mặc định trộn cân bằng hai chiều (số câu lẻ chênh một câu). Chiều ngược chỉ hiển thị nghĩa làm đề bài; các lựa chọn hiển thị từ tiếng Nhật kèm kana khi khác cách viết. Từ có cùng nghĩa chính xác với đáp án được loại khỏi lựa chọn nhiễu để tránh hai đáp án đúng. Điểm tốt nhất của bài là điểm chung các chiều. Bài Minna vẫn tự chuyển câu sau khi chọn; phần ôn theo lịch giữ bước xem phản hồi và tiếp tục.

### Chỉ đọc và tự nhớ nghĩa

Trong mỗi bài Minna, chọn **Kiểu kiểm tra → Chỉ đọc · tự nhớ nghĩa**, rồi bấm kiểm tra bài. Chỉ hiện tiếng Nhật và kana, không có romaji, nghĩa hay đáp án lựa chọn. Tự nghĩ/nói nghĩa hoặc ghi phỏng đoán vào ô tùy chọn, rồi bấm **Hiện nghĩa để đối chiếu**. Sau khi xem nghĩa, chọn **Nhớ đúng** hoặc **Cần ôn lại** để chuyển ngay sang từ tiếp theo.

Cuối phiên hiển thị tỷ lệ tự đánh giá và các từ chưa nhớ; có thể chỉ luyện lại nhóm đó. Kết quả tự đánh giá không được gộp vào điểm trắc nghiệm tốt nhất. Không sử dụng microphone và không chấm lời nói/nghĩa tiếng Việt tự động. Phiên tự nhớ chưa được lưu khi tải lại trang hoặc thoát bài.

### Nghĩa Việt → tự gõ tiếng Nhật

Trong mỗi bài Minna, chọn **Kiểu kiểm tra → Nghĩa Việt · tự gõ tiếng Nhật**. Đề bài chỉ hiện nghĩa Việt; các đoạn tiếng Nhật có trong lời giải thích của nguồn được che để không lộ đáp án. Dùng bàn phím tiếng Nhật để nhập kana/kanji rồi bấm **Kiểm tra**. Bộ gõ IME được bảo vệ để Enter chọn chữ không đồng thời gửi câu trả lời khi còn đang ghép chữ.

Chấp nhận cách viết kanji và kana của mục đang học, biến thể trong ngoặc/tùy chọn, các từ có nghĩa trùng chính xác trong dữ liệu. Chuẩn hóa ký tự full/half-width và coi hiragana/katakana cùng cách đọc là tương đương; không bỏ dấu âm đục, chữ nhỏ, âm ngắt hay trường âm. Với mẫu có ~, nhập phần cố định. Romaji không được chuyển thành tiếng Nhật để chấm. Đây là đối chiếu dữ liệu, không phải chấm nghĩa bằng AI: từ đồng nghĩa ngoài bộ từ có thể chưa được nhận diện.

Sau khi kiểm tra, xem đáp án rồi sang câu tiếp theo. Kết quả tách khỏi điểm trắc nghiệm; có thể luyện lại riêng các từ sai. Phiên tự gõ chưa lưu khi thoát hoặc tải lại trang.

### Hỗ trợ học sinh chưa học kanji

Câu hỏi từ vựng Nhật → Việt và bài tự nhớ luôn có cách đọc đầy đủ bằng hiragana. Ở chiều Việt → Nhật, mỗi lựa chọn tiếng Nhật cũng có hiragana kèm theo; phần ôn theo lịch hiển thị cách đọc cho từ trong đề. Các câu đáp án ngữ pháp có dòng hiragana riêng. Katakana trong cách đọc được chuyển sang hiragana (giữ ー để thể hiện trường âm). Ví dụ ビール → びーる.

Bài tự gõ không lộ cách đọc trước khi trả lời; có thể gõ hoàn toàn bằng hiragana, sau khi chấm sẽ hiện kanji + hiragana để đối chiếu. Kiểm tra tự động bao phủ cách đọc của 998 mục từ và tất cả câu ngữ pháp kiểm tra hiện có. Từ tự nhập cần được cung cấp cách đọc kana đúng để hiển thị đầy đủ.

## Tích hợp dữ liệu bài 1–15 (ngữ pháp, hội thoại, bài tập)

Nguồn mới `content/minna_nihongo_bai1-15_full.json` được giữ nguyên. Kết quả đối chiếu: **705 mục từ trong nguồn trùng chính xác từ/kana/nghĩa với bài 1–15 của bộ 998 mục hiện có**. Không bổ sung bản trùng vào danh sách học hoặc thay đổi khóa tiến độ từ vựng. Dữ liệu mới bổ sung **82 mục ngữ pháp, 15 hội thoại gồm 114 lượt nói và 90 bài tập**.

Trong menu **Minna · Học bài 1–15**, mỗi bài có tổng quan học ngắn, ngữ pháp và ví dụ có giọng đọc, hội thoại với nghĩa ẩn từng lượt, bài tập chọn đáp án/điền chỗ trống/dịch Việt → Nhật. Từ vựng dùng lại thẻ và kiểm tra hiện có. Bài Minna từ vựng 1–15 có nút dẫn đến nội dung đầy đủ. Các bài bảng chữ và ngữ pháp nền tảng cũ vẫn giữ nguyên.

Hiragana được lấy từ trường kana của nguồn khi có, chuyển katakana sang hiragana; các đề/đáp án thiếu kana được bổ sung bằng từ điển có sẵn và bảng đọc đã rà tại `content/minna-course-overrides.json`. Build dừng nếu đề, đáp án, ví dụ hoặc lượt hội thoại vẫn thiếu cách đọc. Cả các lựa chọn sai có kanji cũng được đọc đầy đủ để học sinh chưa học kanji sử dụng được.

Rà bài tập: đáp án trắc nghiệm của nguồn đặt ở vị trí đầu, nên ứng dụng trộn vị trí trước khi hiển thị. Một số câu thiếu ngữ cảnh (1-ex1, 3-ex5, 9-ex2, 13-ex5, 15-ex3) được thêm chú thích phạm vi hỏi để tránh loại một lựa chọn đúng ở ngữ cảnh khác. Giữ nguyên các đáp án mẫu của nguồn. Bài dịch chấp nhận hiragana, một số trường hợp có/không chủ ngữ わたしは và に/へ với nơi đến Nhật Bản. Đây là chấm khớp đáp án mẫu và biến thể có giới hạn, không đánh giá ngữ nghĩa tất cả câu dịch; giao diện ghi “chưa khớp đáp án mẫu” và đưa mẫu/giải thích để đối chiếu.

Tiến độ mới `minnaStudy` lưu mẫu ngữ pháp đã đọc, hội thoại đã học và từng câu bài tập (số lần thử, đã từng đúng, kết quả lần gần nhất); có ôn lại các câu lần gần nhất sai. Một bài được xem hoàn thành khi đánh dấu đọc hết ngữ pháp/hội thoại và từng làm đúng mọi bài tập. Tiến độ này vào bản sao lưu JSON và không thay thế tiến độ từ vựng/bảng chữ cũ. Đáp án được lưu ngay sau mỗi câu; khi tải lại trang, vào phần bài tập để chọn lại câu cần ôn, không khôi phục vị trí trong phiên đang làm.

`scripts/import-minna-course.cjs` kiểm tra cấu trúc, số lượng, ID và đáp án trong lựa chọn, rồi sinh `minna-course-data.js`. `npm test` tái tạo dữ liệu và kiểm tra đối chiếu nguồn, loại trùng từ, phủ hiragana, bài dịch nhập kana, lưu/khôi phục tiến độ và ôn lại câu sai. Phát âm dùng giọng tổng hợp của thiết bị, không phải audio gốc giáo trình.
