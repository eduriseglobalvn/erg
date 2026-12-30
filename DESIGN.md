# Quy tắc giao diện erg.edu.vn

Site lấy màu, họ chữ và hệ mùa lễ từ LMS của ERG (`erg-system`), nhưng đây là site quảng bá chứ không phải bảng điều khiển: chữ lớn, ảnh lớn, nhiều khoảng trống, ít khung. Token và class dùng chung nằm ở `src/styles/global.css`; trang chủ (`src/components/home/`) là trang mẫu. Trang nào cũng dùng lại chúng trước khi viết CSS riêng.

## Màu
- Một màu chính: xanh `--primary` (#0071E3), dùng cho hành động, liên kết, trạng thái đang chọn.
- Trang sáng từ trên xuống: các phần xen kẽ trắng và nền nhạt `--page` (tự động: `main > section` lẻ là nền nhạt). Không có dải đậm trong trang; chỉ footer nền xanh đậm `--ink`, mùa nào cũng vậy trừ Noel.
- Chữ: `--text` cho tiêu đề, `--text-2` cho nội dung, `--text-muted` cho chú thích.
- Đỏ thương hiệu chỉ nằm trong logo. Đỏ `--danger` chỉ cho lỗi thật.
- Không viết mã màu hex trong trang; chỉ dùng biến. Ngoại lệ: chữ trắng trong footer và dòng chúc mùa lễ.
- Không gradient trang trí, không glow. Ngoại lệ: nút liên hệ nhanh (`FloatingContact.astro`) giữ màu riêng của từng kênh để dễ nhận ra.

## Khung và chiều sâu
- Ít khung. Danh sách là các dòng ngăn bằng kẻ mảnh; chỉ thứ thật sự tách rời (khóa học, tin tuyển dụng, form) mới là thẻ.
- Thẻ (`.card`) là ô không viền, lấy nền `--tile`: xám trên dải trắng, trắng trên dải xám. Không lồng thẻ trong thẻ.
- Bóng `--sh-float` chỉ cho vật nổi (menu, thanh liên hệ) và thẻ bấm được khi rê chuột.

## Bo góc theo vai trò
Khung lớn 28 (`--r-shell`), thẻ và ảnh 20 (`--r-card`), ô nhập 12 (`--r-control`), nút và chip bo tròn (`--r-chip`).

## Chữ
- Một họ chữ: Be Vietnam Pro, 400/500/600/700.
- Cỡ: hero 38–54/700 (`.t-hero`), tiêu đề trang (`.t-h1`), tiêu đề phần 28–38/700 (`.t-h2`), tiêu đề thẻ 20–24, dẫn nhập 20 (`.t-lead`), nội dung 17, chú thích 15 và 13. Không chữ dưới 14px trừ dòng pháp lý.
- Tiếng Việt có dấu chồng: tiêu đề line-height ≥ 1.14, nội dung 1.6; không `overflow: hidden` sát chữ.
- Không VIẾT HOA giãn chữ, không nhãn "eyebrow" phía trên tiêu đề. Nút viết thường kiểu câu.
- Số dùng `tabular-nums`. Số liệu quan trọng viết to, tối đa 76px (xem `.big` ở trang chủ).

## Hành động
- Nút là viên thuốc. Nút đặc (`.btn--primary`) cho hành động chính của trang và nút gửi form; nút phụ là `.btn--outline`; còn lại là liên kết `.link`.
- Mỗi phần một tiêu đề, tối đa một liên kết "Xem tất cả" bên phải (`.sec-head`).

## Icon và ảnh
- Icon nét mảnh (`.icon`) 26px, dùng tiết kiệm, không đặt trong ô màu.
- Ảnh to (4/3 hoặc 16/10), bo 20 hoặc 28, không viền. Mỗi phần đổi cách dàn: ảnh + chữ, danh sách dòng, một khối nổi bật, lưới; không lặp ba bốn thẻ nhỏ giống nhau hết phần này sang phần khác.

## Chuyển động
- Chỉ `transform` và `opacity`, 160–320ms, easing `--ease`. Nút nhấn `scale(.98)`. Thẻ bấm được nhấc lên 4px kèm bóng; ảnh phóng nhẹ khi rê chuột.
- Không parallax, không pháo hoa. Mọi chuyển động tắt khi người dùng chọn giảm chuyển động.

## Menu, mở trang, footer
- Menu là thanh viên thuốc trắng nổi trên nền trang.
- Trang chủ mở bằng hai cột: tiêu đề, một đoạn giới thiệu, hai nút; bên kia là một ảnh. Không chiếm trọn màn hình, không nền đậm. Trang con dùng `.hero` nền nhạt.
- Footer có bốn lớp sóng chuyển động, dâng lên trên phần cuối trang (`--wave-h`). Đây là nét riêng của site, không bỏ. Phần tử cuối của `main` tự chừa chỗ cho sóng.
- Kiểm tra bố cục ở cả 2000px, 1366px và 375px.

## Mùa lễ
- `<html data-season>` do `Base.astro` đặt trước khi vẽ, theo ngày (`src/lib/season.ts`). Xem thử: `?season=tet|newyear|noel|…`; `?season=auto` trả về theo ngày.
- Mọi lễ: một thanh mảnh phía trên menu (`SeasonStrip.astro`) lần lượt hiện các lời chúc. Chỉ có lời chúc, không số điện thoại hay liên kết.
- Tết/Năm mới: màu chính đỏ mai, cành mai quấn hai đầu thanh menu trên mọi trang (hai lớp ảnh `assets/seasonal/menu-*`, một sau và một trước thanh menu).
- Noel: màu chính xanh ngọc, ảnh mở trang chủ đổi thành cảnh Noel.
- Bố cục không đổi theo mùa.

## Tương thích
Máy cũ nhất: iPhone 7 / Safari 15. Không dùng `:has()`, `color-mix()`, container query, `@layer`, `text-wrap: balance`, `backdrop-filter`. Vòng focus dùng `box-shadow`. Vùng chạm ≥ 44px; ô nhập 16px trên mobile; không tràn ngang ở 375px; tương phản chữ ≥ 4.5:1.
