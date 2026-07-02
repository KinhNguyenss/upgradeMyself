// ============================================================
//  HTML & CSS Guide — Exhaustive Detailed Content Data (Ultimate 100%)
// ============================================================

export const navigationData = [
  {
    "id": "core-html",
    "title": "1. HTML Nền Tảng",
    "icon": "Layout",
    "topics": [
      { "id": "html-dom", "title": "Cơ Bản & DOM" },
      { "id": "html-tags", "title": "Các Thẻ Phổ Biến" },
      { "id": "html-forms", "title": "Forms & Inputs Chi Tiết" },
      { "id": "html-tables", "title": "Bảng Dữ Liệu (Tables)" },
      { "id": "html-embeds", "title": "Media, Iframe & Canvas" },
      { "id": "html-semantic", "title": "Semantic & A11y" }
    ]
  },
  {
    "id": "core-css",
    "title": "2. CSS Cốt Lõi",
    "icon": "Type",
    "topics": [
      { "id": "css-selectors", "title": "Selectors Toàn Tập & Hiện Đại" },
      { "id": "css-specificity", "title": "Specificity & Kế Thừa" },
      { "id": "css-box-model", "title": "Box Model & CSS Reset" },
      { "id": "css-typography", "title": "Typography Chuyên Sâu" },
      { "id": "css-variables-math", "title": "Biến CSS & Hàm Toán Học" }
    ]
  },
  {
    "id": "css-layout",
    "title": "3. CSS Bố Cục",
    "icon": "Boxes",
    "topics": [
      { "id": "css-display", "title": "Thuộc tính Display" },
      { "id": "css-flexbox", "title": "Flexbox (Real-world Patterns)" },
      { "id": "css-grid", "title": "CSS Grid (Holy Grail Layout)" },
      { "id": "css-position", "title": "Position & Modal Overlay" },
      { "id": "css-scroll-snap", "title": "Scroll Snap (Cuộn Băng Chuyền)" }
    ]
  },
  {
    "id": "css-styling-animation",
    "title": "4. Trang Trí & Hoạt Ảnh",
    "icon": "Zap",
    "topics": [
      { "id": "css-backgrounds", "title": "Backgrounds & Gradients" },
      { "id": "css-effects", "title": "Shadows, Filters & Blend Modes" },
      { "id": "css-transforms", "title": "Transforms (2D/3D)" },
      { "id": "css-animations", "title": "Transitions & Keyframes" }
    ]
  },
  {
    "id": "css-responsive",
    "title": "5. Responsive & Tối Ưu",
    "icon": "Globe",
    "topics": [
      { "id": "media-queries", "title": "Media Queries & Mobile First" },
      { "id": "responsive-images", "title": "Xử Lý Ảnh (Avatar, Thumbnails)" }
    ]
  }
];

export const sections = {
  // ==========================================
  // 1. HTML
  // ==========================================
  "html-dom": {
    "title": "Cơ Bản & DOM",
    "content": [
      { "type": "concept", "text": "**HTML (HyperText Markup Language)** là bộ xương của trang web. Nó sử dụng các thẻ (tags) để bao bọc nội dung, giúp trình duyệt hiểu đây là tiêu đề, đây là đoạn văn. Khi trình duyệt đọc HTML, nó tạo ra cấu trúc cây **DOM (Document Object Model)**. JavaScript sẽ tương tác với cây DOM này để làm web chuyển động." },
      { "type": "paragraph", "text": "Cấu trúc cơ bản bắt buộc của một file HTML chuẩn:" },
      { "type": "code", "language": "html", "code": "<!-- PATTERN 1: Boilerplate Chuẩn SEO & Mạng Xã Hội (2026) -->\n<!DOCTYPE html>\n<html lang=\"vi\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Tiêu Đề Trang Chuyên Nghiệp</title>\n  \n  <!-- Tối ưu SEO cơ bản -->\n  <meta name=\"description\" content=\"Mô tả trang web dài khoảng 150 ký tự, chứa từ khóa để Google index.\">\n  \n  <!-- Open Graph: Tối ưu khi share link lên Facebook, Zalo, Telegram -->\n  <meta property=\"og:title\" content=\"Tiêu Đề Hiển Thị Khi Share\">\n  <meta property=\"og:description\" content=\"Mô tả hấp dẫn hiển thị bên dưới tiêu đề khi share link\">\n  <meta property=\"og:image\" content=\"https://domain.com/anh-bia-share.jpg\">\n  \n  <!-- Favicon (Icon nhỏ xíu hiển thị trên tab trình duyệt) -->\n  <link rel=\"icon\" href=\"/favicon.ico\" type=\"image/x-icon\">\n</head>\n<body>\n  <h1>Xin chào thế giới Web</h1>\n</body>\n</html>" }
    ]
  },
  "html-tags": {
    "title": "Các Thẻ Phổ Biến Chi Tiết",
    "content": [
      { "type": "concept", "text": "HTML cung cấp hàng chục thẻ khác nhau. Việc nắm rõ chức năng của từng thẻ giúp bạn xây dựng nội dung chính xác. Một số thẻ cần thuộc tính (attributes) đi kèm để hoạt động, ví dụ thẻ `<a>` cần `href`." },
      { "type": "table", "headers": ["Loại", "Thẻ", "Giải Thích Chi Tiết", "Ví Dụ"], "rows": [
        ["Tiêu đề", "`<h1>` tới `<h6>`", "Tạo các tiêu đề từ lớn nhất (h1) đến nhỏ nhất (h6). Chỉ nên có duy nhất một `<h1>` trên một trang cho mục đích SEO.", "`<h1>Tiêu đề chính</h1>`"],
        ["Văn bản", "`<p>`, `<span>`, `<br>`", "`<p>` tạo đoạn văn mới. `<span>` là thẻ inline dùng để bọc một cụm từ cần style riêng. `<br>` ngắt dòng.", "`<p>Đoạn <span style='color:red'>đỏ</span></p>`"],
        ["Định dạng", "`<strong>`, `<em>`", "`<strong>` in đậm và nhấn mạnh ý nghĩa. `<em>` in nghiêng và nhấn giọng.", "`<strong>Quan trọng</strong>`"],
        ["Danh sách", "`<ul>`, `<ol>`, `<li>`", "`<ul>` danh sách chấm bi, `<ol>` danh sách đánh số. `<li>` là phần tử con của danh sách.", "`<ul><li>Mục 1</li></ul>`"],
        ["Liên kết", "`<a>`", "Chuyển hướng trang. Thuộc tính `target=\"_blank\"` dùng để mở tab mới.", "`<a href=\"url\" target=\"_blank\">Click</a>`"],
        ["Hình ảnh", "`<img>`", "Thẻ tự đóng. Bắt buộc có `src` (nguồn ảnh) và `alt` (văn bản thay thế nếu lỗi tải).", "`<img src=\"a.jpg\" alt=\"Hình ảnh\" />`"]
      ]}
    ]
  },
  "html-forms": {
    "title": "Forms & Inputs Chi Tiết",
    "content": [
      { "type": "concept", "text": "**Forms** là cách người dùng giao tiếp với server. Thẻ `<form>` bao bọc mọi trường nhập liệu. Ngoài các input cơ bản, HTML5 cung cấp các thẻ nâng cao giúp gom nhóm thông tin và cung cấp gợi ý thông minh." },
      { "type": "table", "headers": ["Thẻ / Type nâng cao", "Chức Năng", "Ví Dụ Hỗ Trợ"], "rows": [
        ["`<fieldset>` & `<legend>`", "Đóng khung và đặt tên cho một nhóm các input liên quan (ví dụ: Địa chỉ).", "`<fieldset><legend>Cá nhân</legend>...</fieldset>`"],
        ["`<datalist>`", "Tạo một danh sách thả xuống kết hợp tìm kiếm (Autocomplete) cho thẻ `<input>` thông thường.", "`<input list=\"browsers\"> <datalist id=\"browsers\">...`"],
        ["`<textarea>`", "Nhập văn bản dài nhiều dòng (như bình luận).", "`<textarea rows=\"4\" cols=\"50\"></textarea>`"],
        ["`type=\"email\"`, `type=\"url\"`", "Nhập email/url, tự động kiểm tra cú pháp hợp lệ.", "`<input type=\"email\" required>`"],
        ["`type=\"radio\"`, `type=\"checkbox\"`", "Radio (chọn 1 trong nhóm cùng name), Checkbox (chọn nhiều).", "`<input type=\"radio\" name=\"gender\" value=\"nam\">`"],
        ["`type=\"file\"`", "Nút chọn tệp từ máy tính.", "`<input type=\"file\" accept=\"image/*\">`"],
        ["`type=\"date\"`, `type=\"color\"`", "Hiện bảng chọn ngày hoặc bảng màu hệ điều hành.", "`<input type=\"color\">`"]
      ]},
      { "type": "code", "language": "html", "code": "<!-- PATTERN 2: Form Đăng Nhập Tiêu Chuẩn Thực Tế (Không cần JS vẫn chặn được lỗi) -->\n<form class=\"login-form\" action=\"/api/login\" method=\"POST\">\n  <div class=\"form-group\">\n    <label for=\"email\">Email</label>\n    <!-- Input loại email tự động kiểm tra cú pháp có chữ @, thuộc tính required bắt buộc nhập -->\n    <input type=\"email\" id=\"email\" name=\"email\" placeholder=\"nhap@email.com\" required>\n  </div>\n\n  <div class=\"form-group\">\n    <label for=\"pwd\">Mật khẩu</label>\n    <!-- Input password tự động ẩn chữ. minlength=\"8\" bắt buộc nhập đủ 8 ký tự -->\n    <input type=\"password\" id=\"pwd\" name=\"password\" placeholder=\"Tối thiểu 8 ký tự\" minlength=\"8\" required>\n  </div>\n\n  <!-- Nút Checkbox: Ghi nhớ đăng nhập -->\n  <div class=\"form-checkbox\">\n    <input type=\"checkbox\" id=\"remember\" name=\"remember\">\n    <label for=\"remember\">Ghi nhớ đăng nhập</label>\n  </div>\n\n  <!-- Nếu input trống hoặc email sai, nút submit tự động bị trình duyệt chặn lại -->\n  <button type=\"submit\" class=\"btn-submit\">Đăng Nhập</button>\n</form>" }
    ]
  },
  "html-tables": {
    "title": "Bảng Dữ Liệu (Tables)",
    "content": [
      { "type": "concept", "text": "**Tables (Bảng)** được sinh ra để hiển thị dữ liệu dạng lưới (ví dụ: bảng lương, danh sách khách hàng). HTML Table rất chặt chẽ về ngữ nghĩa." },
      { "type": "table", "headers": ["Thẻ", "Mô tả"], "rows": [
        ["`<table>`", "Thẻ bao bọc toàn bộ bảng."],
        ["`<thead>`, `<tbody>`, `<tfoot>`", "Chia bảng thành 3 khu vực: Tiêu đề trên cùng, Thân chứa dữ liệu, và Chân bảng (tổng kết)."],
        ["`<tr>` (Table Row)", "Định nghĩa một hàng (dòng) trong bảng."],
        ["`<th>` (Table Head)", "Định nghĩa một ô tiêu đề cột (mặc định sẽ in đậm và ra giữa)."],
        ["`<td>` (Table Data)", "Định nghĩa một ô chứa dữ liệu bình thường."],
        ["Thuộc tính `colspan` / `rowspan`", "Dùng để gộp các cột hoặc các dòng lại với nhau (giống Merge Cells trong Excel)."]
      ]},
      { "type": "code", "language": "html", "code": "<!-- PATTERN 3: Bảng Dữ Liệu Responsive (Không bao giờ vỡ giao diện trên Mobile) -->\n\n<!-- Bao bọc bảng bằng 1 div có overflow-x: auto để tự có thanh cuộn ngang khi màn hình nhỏ -->\n<div class=\"table-responsive\" style=\"overflow-x: auto; width: 100%;\">\n  \n  <!-- Ép bảng có độ rộng tối thiểu, nếu màn hình hẹp hơn thì thanh cuộn của thẻ cha sẽ xuất hiện -->\n  <table style=\"min-width: 600px; width: 100%; border-collapse: collapse;\">\n    <thead>\n      <tr style=\"background-color: #f3f4f6;\">\n        <th style=\"padding: 12px; text-align: left;\">Mã SP</th>\n        <th style=\"padding: 12px; text-align: left;\">Tên Sản Phẩm</th>\n        <th style=\"padding: 12px; text-align: right;\">Giá Tiền</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr style=\"border-bottom: 1px solid #e5e7eb;\">\n        <td style=\"padding: 12px;\">#SP01</td>\n        <td style=\"padding: 12px;\">Bàn phím cơ Logitech</td>\n        <td style=\"padding: 12px; text-align: right;\">2,500,000đ</td>\n      </tr>\n    </tbody>\n  </table>\n</div>" }
    ]
  },
  "html-embeds": {
    "title": "Media, Iframe & Canvas",
    "content": [
      { "type": "concept", "text": "Thế giới Web không chỉ có chữ. HTML cung cấp khả năng nhúng (embed) các tài nguyên đa phương tiện tĩnh hoặc tương tác vào trang web." },
      { "type": "table", "headers": ["Thẻ", "Ứng dụng", "Ví dụ Cú Pháp"], "rows": [
        ["`<audio>` & `<video>`", "Phát nhạc, phim trực tiếp trên web. Thuộc tính `controls` bật thanh công cụ.", "`<video src=\"phim.mp4\" controls></video>`"],
        ["`<iframe>`", "Nhúng nguyên 1 trang web khác vào trang của bạn (Google Maps, YouTube). Cực kỳ hữu dụng.", "`<iframe src=\"https://youtube.com/...\"></iframe>`"],
        ["`<canvas>`", "Một 'bức vẽ' trống rỗng. Lập trình viên phải dùng JavaScript để vẽ điểm ảnh (pixel) lên đó. Dùng làm game hoặc biểu đồ động.", "`<canvas id=\"myChart\" width=\"400\"></canvas>`"],
        ["`<svg>`", "Vẽ hình học vector (không vỡ hạt khi phóng to) bằng mã nguồn, thay vì dùng file ảnh .png", "`<svg><circle cx=\"50\" cy=\"50\" r=\"40\"/></svg>`"]
      ]},
      { "type": "code", "language": "html", "code": "<!-- PATTERN 4: Nhúng Video YouTube Tỉ lệ 16:9 Chuẩn Responsive -->\n<!-- Dù thu phóng màn hình cỡ nào, video vẫn giữ nguyên tỉ lệ 16:9 mà không bị viền đen -->\n\n<div class=\"video-wrapper\" style=\"position: relative; width: 100%; padding-bottom: 56.25%; /* 9/16 = 56.25% */\">\n  <iframe \n    style=\"position: absolute; top: 0; left: 0; width: 100%; height: 100%;\"\n    src=\"https://www.youtube.com/embed/dQw4w9WgXcQ\" \n    title=\"YouTube video player\" \n    frameborder=\"0\" \n    allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture\" \n    allowfullscreen>\n  </iframe>\n</div>" }
    ]
  },
  "html-semantic": {
    "title": "Semantic & A11y",
    "content": [
      { "type": "concept", "text": "**Semantic HTML** nghĩa là thẻ mang ý nghĩa. Việc dùng Semantic giúp Google hiểu trang của bạn (SEO tốt hơn) và giúp phần mềm đọc màn hình cho người khiếm thị (A11y - Accessibility) hoạt động chính xác." },
      { "type": "table", "headers": ["Thẻ Không Semantic", "Thẻ Semantic Nên Dùng", "Ý Nghĩa"], "rows": [
        ["`<div id=\"header\">`", "`<header>`", "Phần đầu trang (chứa logo, menu chính)."],
        ["`<div class=\"nav\">`", "`<nav>`", "Thanh điều hướng chính của trang."],
        ["`<div id=\"main\">`", "`<main>`", "Nội dung trọng tâm duy nhất của trang."],
        ["`<div class=\"article\">`", "`<article>`", "Một nội dung có thể đứng độc lập (như 1 bài báo, 1 thẻ sản phẩm)."],
        ["`<div class=\"sidebar\">`", "`<aside>`", "Nội dung phụ trợ, thanh bên (ví dụ: quảng cáo, link liên quan)."],
        ["`<div id=\"footer\">`", "`<footer>`", "Chân trang (bản quyền, liên hệ)."]
      ]}
    ]
  },

  // ==========================================
  // 2. CSS
  // ==========================================
  "css-selectors": {
    "title": "Selectors Toàn Tập & Hiện Đại",
    "content": [
      { "type": "concept", "text": "Selectors là cách nhắm mục tiêu để trang trí. Ngoài Selector cơ bản (`tag`, `.class`, `#id`), CSS hiện đại sở hữu những Pseudo-classes siêu việt giúp bạn viết ít code JS lại." },
      { "type": "table", "headers": ["Pseudo-class", "Chức Năng", "Ví dụ Cực Hay"], "rows": [
        ["`:not(selector)`", "Áp dụng CSS cho mọi phần tử **NGOẠI TRỪ** selector đó.", "`li:not(.active)`: Xám đi tất cả mục trừ mục đang active."],
        ["`:focus-within`", "Kích hoạt khi chính nó HOẶC bất kỳ phần tử con nào bên trong nó đang được focus (click vào).", "Tạo viền xanh cho cả cụm `<form>` khi user đang click vào ô input."],
        ["`:has(selector)`", "(Mới) Chọn phần tử cha NẾU nó chứa phần tử con đó. Cực kỳ đột phá.", "`a:has(img)`: Chọn thẻ a nếu bên trong a là cái hình (chứ không phải chữ)."]
      ]},
      { "type": "code", "language": "html", "code": "<!-- PATTERN 5: Làm Nút Gạt (Toggle Switch iOS) Bằng CSS Thuần (Không cần JavaScript) -->\n\n<!-- Cấu trúc HTML: Input checkbox giấu đi, nhãn Label bọc lấy nó -->\n<label class=\"toggle-switch\">\n  <!-- Input thật bị ẩn bằng CSS -->\n  <input type=\"checkbox\" class=\"toggle-input\">\n  <!-- Cái nút ảo vẽ bằng CSS (kế thừa trạng thái bấm của Label) -->\n  <span class=\"toggle-slider\"></span>\n</label>\n\n<style>\n/* 1. Giấu checkbox thật đi */\n.toggle-input {\n  display: none;\n}\n\n/* 2. Vẽ cái nền xám của nút gạt */\n.toggle-slider {\n  display: inline-block;\n  width: 50px;\n  height: 26px;\n  background-color: #ccc;\n  border-radius: 34px;\n  position: relative;\n  cursor: pointer;\n  transition: 0.3s;\n}\n\n/* 3. Vẽ cái chấm tròn màu trắng nằm bên trong nút gạt */\n.toggle-slider::before {\n  content: \"\";\n  position: absolute;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background-color: white;\n  left: 3px;\n  bottom: 3px;\n  transition: 0.3s;\n}\n\n/* 4. PHÉP THUẬT: KHI CHECKBOX ĐƯỢC CHECK (BẬT) */\n/* Dùng toán tử (~) để đổi màu nền sang Xanh khi bật */\n.toggle-input:checked ~ .toggle-slider {\n  background-color: #4cd964;\n}\n\n/* Khi bật, đẩy chấm tròn trắng dịch sang phải 24px */\n.toggle-input:checked ~ .toggle-slider::before {\n  transform: translateX(24px);\n}\n</style>" }
    ]
  },
  "css-specificity": {
    "title": "Specificity & Kế Thừa",
    "content": [
      { "type": "concept", "text": "**Specificity (Độ ưu tiên)** quyết định quy tắc CSS nào sẽ thắng khi có sự xung đột. Nguyên tắc tính điểm: ID (100) > Class/Pseudo-class (10) > Thẻ/Pseudo-element (1). Nắm vững Specificity giúp bạn không phải lạm dụng `!important`." },
      { "type": "table", "headers": ["Selector", "Công thức tính điểm", "Tổng Điểm"], "rows": [
        ["`p`", "0 ID, 0 Class, 1 Tag", "1"],
        ["`.btn.primary`", "0 ID, 2 Class, 0 Tag", "20"],
        ["`#header .nav li`", "1 ID, 1 Class, 1 Tag", "111 (Rất mạnh)"],
        ["`style=\"color: red\"`", "Inline Style", "1000 (Vô địch)"]
      ]},
      { "type": "paragraph", "text": "Nếu hai selector bằng điểm nhau, cái nào viết bên dưới trong file CSS sẽ chiến thắng (Tính chất Cascading - Xếp tầng). Tránh dùng ID trong CSS để việc ghi đè dễ dàng hơn." }
    ]
  },
  "css-box-model": {
    "title": "Box Model & CSS Reset",
    "content": [
      { "type": "concept", "text": "**Box Model** là lõi của layout CSS. Mọi phần tử HTML là một cái hộp gồm 4 lớp từ trong ra: Content, Padding, Border, Margin. Tuy nhiên, mặc định của trình duyệt tính toán kích thước rất khó chịu. Giải pháp là **CSS Reset** chuẩn công nghiệp." },
      { "type": "paragraph", "text": "Khai báo `box-sizing: border-box` giúp ép chiều rộng (width) của một thẻ sẽ bao gồm luôn cả Padding và Border, không làm thẻ bị phình to ra làm vỡ layout." },
      { "type": "code", "language": "css", "code": "/* PATTERN 6: CSS Reset Chuẩn Công Nghiệp (Luôn đặt ở đầu file) */\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\n/* Set lại mặc định cho chữ dễ nhìn */\nbody {\n  line-height: 1.5;\n  -webkit-font-smoothing: antialiased;\n}\n\n/* Fix lỗi hình ảnh hay bị vỡ layout */\nimg, picture, video, canvas, svg {\n  display: block;\n  max-width: 100%;\n}\n\n/* Form input kế thừa font chữ thay vì dùng font xấu mặc định của OS */\ninput, button, textarea, select {\n  font: inherit;\n}" }
    ]
  },
  "css-typography": {
    "title": "Typography Chuyên Sâu",
    "content": [
      { "type": "concept", "text": "Trong thiết kế Web, 90% thông tin là văn bản. Làm chủ các thuộc tính Typography giúp web của bạn dễ đọc và sang trọng hơn." },
      { "type": "table", "headers": ["Thuộc Tính", "Giải Thích", "Ví Dụ Giá Trị"], "rows": [
        ["`font-family`", "Họ font chữ (Cần cung cấp font dự phòng).", "`'Open Sans', sans-serif`"],
        ["`font-weight`", "Độ đậm nhạt (từ 100 đến 900). 400 là thường, 700 là đậm.", "`700` hoặc `bold`"],
        ["`line-height`", "Khoảng cách giữa các dòng chữ. Nên > 1.5 để dễ đọc.", "`1.6` (gấp 1.6 lần cỡ chữ)"],
        ["`letter-spacing`", "Khoảng cách giữa từng ký tự. Dùng cho chữ IN HOA.", "`0.05em` hoặc `1px`"],
        ["`text-transform`", "Biến đổi chữ (in hoa, in thường, viết hoa chữ cái đầu).", "`uppercase`, `lowercase`, `capitalize`"],
        ["`text-decoration`", "Đường gạch dưới, gạch ngang chữ.", "`none` (xóa gạch chân của link), `underline`"],
        ["`text-align`", "Căn lề văn bản.", "`left`, `center`, `right`, `justify`"]
      ]}
    ]
  },
  "css-variables-math": {
    "title": "Biến CSS & Hàm Toán Học",
    "content": [
      { "type": "concept", "text": "**Biến CSS (Custom Properties)** cho phép bạn khai báo 1 màu và dùng lại hàng trăm lần. Đây là nền tảng để các doanh nghiệp xây dựng **Design System** (Hệ thống thiết kế) nhất quán từ đầu đến cuối." },
      { "type": "code", "language": "css", "code": "/* PATTERN 7: Cấu trúc Design System Thực Tế của Doanh Nghiệp */\n:root {\n  /* 1. Hệ thống Màu (Colors) */\n  --color-primary: #3b82f6;\n  --color-primary-hover: #2563eb;\n  --color-text-main: #1f2937;\n  --color-text-muted: #6b7280;\n  --color-bg-body: #f3f4f6;\n\n  /* 2. Hệ thống Khoảng cách (Spacing) */\n  --space-sm: 8px;\n  --space-md: 16px;\n  --space-lg: 24px;\n  --space-xl: 32px;\n\n  /* 3. Hệ thống Typography */\n  --font-sans: 'Inter', system-ui, sans-serif;\n  --radius-md: 6px;\n}\n\n/* Áp dụng chuẩn vào thân trang */\nbody {\n  background-color: var(--color-bg-body);\n  color: var(--color-text-main);\n  font-family: var(--font-sans);\n}\n\n.btn-primary {\n  background-color: var(--color-primary);\n  padding: var(--space-sm) var(--space-md);\n  border-radius: var(--radius-md);\n  /* Hàm tính toán siêu đẳng: Rộng 50% màn hình, nhưng ít nhất 120px và tối đa 300px */\n  width: clamp(120px, 50%, 300px);\n}" }
    ]
  },

  // ==========================================
  // 3. LAYOUT
  // ==========================================
  "css-display": {
    "title": "Thuộc tính Display",
    "content": [
      { "type": "concept", "text": "Display quyết định bản chất \"chiếm không gian\" của phần tử. Nó là bước đầu tiên để dựng layout." },
      { "type": "table", "headers": ["Giá Trị", "Đặc Điểm Cơ Bản", "Thuộc tính hỗ trợ width/height?", "Có đẩy thẻ khác xuống dòng?"], "rows": [
        ["`block`", "Mặc định của `<div>`, `<p>`, `<h1>`.", "CÓ", "CÓ (Chiếm 100% bề ngang)"],
        ["`inline`", "Mặc định của `<span>`, `<a>`. Dài tới đâu chiếm tới đó.", "KHÔNG (Bỏ qua width/height)", "KHÔNG"],
        ["`inline-block`", "Sự kết hợp hoàn hảo.", "CÓ", "KHÔNG (Nằm cùng hàng)"],
        ["`none`", "Ẩn hoàn toàn phần tử khỏi màn hình và **xóa luôn không gian** nó từng chiếm.", "-", "-"]
      ]}
    ]
  },
  "css-flexbox": {
    "title": "Flexbox (Real-world Patterns)",
    "content": [
      { "type": "concept", "text": "**Flexbox** là công cụ tối thượng để sắp xếp phần tử theo 1 chiều. Thay vì học lý thuyết chay, chúng ta hãy xem 2 mẫu giao diện (patterns) được dùng nhiều nhất thế giới bằng Flexbox." },
      { "type": "code", "language": "css", "code": "/* PATTERN 8: Header / Navbar Thực Tế (Logo trái, Menu phải) */\n.header {\n  display: flex;\n  align-items: center;            /* Căn giữa chiều dọc */\n  justify-content: space-between; /* Đẩy Logo và Menu ra 2 mép */\n  padding: 16px 24px;\n  background-color: #fff;\n  box-shadow: 0 1px 3px rgba(0,0,0,0.1);\n}\n\n.header-nav {\n  display: flex;\n  gap: 24px; /* Khoảng cách giữa các link menu, thay thế hoàn toàn cho margin */\n}\n\n/* PATTERN 9: Card Component có nút luôn ép chặt ở đáy */\n.card {\n  display: flex;\n  flex-direction: column; /* Đảo trục Flex thành xếp dọc */\n  min-height: 350px;\n  border-radius: 8px;\n  border: 1px solid #eee;\n}\n\n.card-content {\n  flex-grow: 1; /* Điểm mấu chốt: Phần nội dung chữ tự phình to chiếm hết phần không gian thừa còn lại */\n  padding: 16px;\n}\n\n.card-button {\n  /* Do .card-content phình to đẩy xuống, nút này sẽ luôn bị ép dính chặt dưới đáy Card */\n  width: 100%;\n}" }
    ]
  },
  "css-grid": {
    "title": "CSS Grid (Holy Grail Layout)",
    "content": [
      { "type": "concept", "text": "**CSS Grid** mạnh hơn Flexbox ở chỗ nó thiết kế theo 2 chiều. Nó đặc biệt hữu dụng cho việc dựng bộ khung (Skeleton) tổng thể của một trang web (ví dụ: Trang Admin, Báo chí)." },
      { "type": "code", "language": "css", "code": "/* PATTERN 10: Holy Grail Layout Kinh Điển (Gồm Header, Sidebar, Main, Footer) */\n.layout {\n  display: grid;\n  min-height: 100vh;\n  \n  /* 3 Hàng: Header tự độ cao, Main giãn hết cỡ (1fr), Footer tự độ cao */\n  grid-template-rows: auto 1fr auto; \n  \n  /* 2 Cột: Sidebar 250px cố định, Nội dung tự giãn hết cỡ (1fr) */\n  grid-template-columns: 250px 1fr; \n  \n  /* Thiết kế trực quan cực mạnh bằng nghệ thuật vẽ chữ */\n  grid-template-areas:\n    \"header header\"\n    \"sidebar main\"\n    \"footer footer\";\n}\n\n/* Gắn HTML vào từng vùng lưới đã vẽ ở trên */\n.header { grid-area: header; }\n.sidebar { grid-area: sidebar; }\n.main { grid-area: main; }\n.footer { grid-area: footer; }\n\n/* Chuyển qua giao diện Mobile (Dưới 740px): Đẩy tất cả thành 1 cột xếp dọc */\n@media (max-width: 739px) {\n  .layout {\n    grid-template-columns: 1fr;\n    grid-template-areas:\n      \"header\"\n      \"main\"\n      \"sidebar\"\n      \"footer\";\n  }\n}" }
    ]
  },
  "css-position": {
    "title": "Position & Modal Overlay",
    "content": [
      { "type": "concept", "text": "**Position** xé phần tử khỏi luồng hiển thị bình thường. Ứng dụng thực tế lớn nhất của nó là làm các Modal, Dialog, và Popup thông báo trùm kín màn hình." },
      { "type": "code", "language": "css", "code": "/* PATTERN 11: Modal / Popup Overlay (Lớp phủ mờ nền trang web) */\n.modal-overlay {\n  /* 1. Xé nó khỏi trang và làm nó cố định trên màn hình, bất chấp cuộn chuột */\n  position: fixed;\n  \n  /* 2. Ép nó giãn ra 4 góc bằng 0, tương đương top:0, left:0, width:100%, height:100% */\n  inset: 0; \n  \n  /* 3. Phủ nền đen bán trong suốt */\n  background-color: rgba(0, 0, 0, 0.6);\n  \n  /* 4. Đảm bảo lớp này nổi lên trên tất cả mọi thứ khác (Header, Slider...) */\n  z-index: 9999;\n  \n  /* 5. Căn giữa tuyệt đối cái hộp Modal Trắng bên trong */\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.modal-box {\n  background: white;\n  padding: 24px;\n  border-radius: 8px;\n  width: min(90%, 500px); /* Tối đa rộng 500px, nhưng trên màn nhỏ thì co lại còn 90% */\n}" }
    ]
  },
  "css-scroll-snap": {
    "title": "Scroll Snap (Cuộn Băng Chuyền)",
    "content": [
      { "type": "concept", "text": "**Scroll Snap** là kỹ thuật CSS hiện đại giúp bạn tạo ra các Carousel (băng chuyền ảnh) hoặc các trang web cuộn toàn màn hình (như kiểu lướt TikTok). Khi bạn cuộn dở chừng, CSS sẽ tự động 'hút' (snap) màn hình vào cho vừa khít với phần tử." },
      { "type": "table", "headers": ["Thuộc Tính", "Khai báo ở đâu", "Ý Nghĩa"], "rows": [
        ["`scroll-snap-type`", "Container (Thằng cha)", "`x mandatory` (cuộn ngang bắt buộc), `y proximity` (cuộn dọc hút nhẹ)."],
        ["`scroll-snap-align`", "Item (Thằng con)", "`start`, `center`, `end`. (Ví dụ `center` sẽ hút item vào đúng giữa màn hình)."],
        ["`scroll-behavior: smooth`", "Thẻ HTML gốc", "Cuộn mượt mà thay vì giật cục khi bấm vào các liên kết neo (anchor)."]
      ]},
      { "type": "code", "language": "css", "code": "/* PATTERN 12: Băng Chuyền Hình Ảnh (Carousel) Không Dùng JS */\n.carousel-container {\n  display: flex;\n  overflow-x: auto;\n  /* Kích hoạt chế độ Snap ngang, bắt buộc hút khít */\n  scroll-snap-type: x mandatory;\n  /* Giấu thanh cuộn ngang cho đẹp (ẩn Scrollbar) */\n  scrollbar-width: none;\n}\n\n.carousel-item {\n  flex-shrink: 0;\n  width: 100vw;\n  /* Khi cuộn, mỗi ảnh sẽ luôn dừng khít ở giữa màn hình */\n  scroll-snap-align: center;\n}" }
    ]
  },

  // ==========================================
  // 4. TRANG TRÍ & HOẠT ẢNH
  // ==========================================
  "css-backgrounds": {
    "title": "Backgrounds & Gradients",
    "content": [
      { "type": "concept", "text": "Background (Hình nền) có thể chứa màu trơn, hình ảnh URL, dải màu gradient, và bạn có thể chồng vô hạn lớp nền lên nhau." },
      { "type": "code", "language": "css", "code": "/* PATTERN 13: Hero Banner Có Lớp Phủ (Overlay) Chuyên Nghiệp */\n/* Khi bạn chèn chữ trắng lên 1 tấm ảnh, nếu ảnh quá sáng chữ sẽ bị chìm. \n   Giải pháp: Phủ thêm 1 lớp gradient đen trong suốt đè lên trên tấm ảnh! */\n\n.hero-banner {\n  height: 100vh;\n  \n  /* Cú pháp nhiều lớp nền: Gradient đen mờ viết TRƯỚC, URL ảnh viết SAU */\n  background-image: \n    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.8)), \n    url('banner.jpg');\n    \n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n  \n  /* Flexbox để căn giữa nội dung chữ trắng bên trong */\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: white;\n}" }
    ]
  },
  "css-effects": {
    "title": "Shadows, Filters & Blend Modes",
    "content": [
      { "type": "concept", "text": "Đây là các thuộc tính mang lại độ tinh tế (depth & polish) cực cao cho trang web, biến giao diện phẳng thành 3D hoặc áp dụng hiệu ứng thị giác như Photoshop." },
      { "type": "code", "language": "css", "code": "/* PATTERN 14: Thẻ Kính Mờ (Glassmorphism) - Trend UI của iOS và Windows 11 */\n/* Kỹ thuật này làm mờ các chi tiết NẰM SAU cái thẻ này, tạo cảm giác thẻ làm bằng kính mờ */\n\n.glass-card {\n  /* 1. Nền trắng cực kỳ trong suốt (chỉ 10% độ đục) */\n  background: rgba(255, 255, 255, 0.1);\n  \n  /* 2. HIỆU ỨNG CỐT LÕI: Làm nhòe vạn vật ở phía sau tấm thẻ này (nhòe 10px) */\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px); /* Hỗ trợ Safari */\n  \n  /* 3. Viền thẻ trắng siêu mỏng để tạo độ sáng cạnh kính */\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  \n  /* 4. Đổ bóng mềm tạo chiều sâu */\n  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);\n  \n  padding: 24px;\n  border-radius: 16px;\n  color: white;\n}" }
    ]
  },
  "css-transforms": {
    "title": "Transforms (2D/3D)",
    "content": [
      { "type": "concept", "text": "**Transform** biến đổi hình dáng hình học của phần tử. Nó không gây ra Reflow (trình duyệt không phải tính toán lại kích thước, vị trí của các phần tử khác) nên rất nhẹ và mượt mà." },
      { "type": "code", "language": "css", "code": "/* PATTERN 15: Image Hover Zoom (Phóng To Ảnh Khi Rê Chuột) */\n/* Thường gặp trên các thẻ bài viết (Card) của báo chí hay sàn thương mại điện tử */\n\n.card-image-wrapper {\n  width: 100%;\n  height: 200px;\n  border-radius: 8px;\n  \n  /* BẮT BUỘC: Giấu đi phần viền ảnh bị phình to ra ngoài khung khi zoom */\n  overflow: hidden; \n}\n\n.card-image {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  \n  /* Thiết lập transition cho thuộc tính transform để tạo hiệu ứng phóng to mượt mà */\n  transition: transform 0.5s ease;\n}\n\n/* Khi người dùng hover chuột vào KHUNG BỌC, hãy phóng to CÁI ẢNH lên 1.1 lần */\n.card-image-wrapper:hover .card-image {\n  transform: scale(1.1);\n}" }
    ]
  },
  "css-animations": {
    "title": "Transitions & Keyframes",
    "content": [
      { "type": "concept", "text": "Nếu CSS tĩnh là bức ảnh chụp, thì Transitions và Animations là thước phim. **Transition** nội suy sự mượt mà khi đổi từ trạng thái tĩnh A sang B. **Animation (Keyframes)** mạnh mẽ hơn, chạy ngay khi tải trang." },
      { "type": "code", "language": "css", "code": "/* PATTERN 16: Vòng Tròn Tải Dữ Liệu (Loading Spinner) Bằng CSS Thuần */\n/* Không cần dùng ảnh GIF hay SVG, chỉ cần 1 thẻ <div class=\"spinner\"></div> rỗng */\n\n.spinner {\n  /* 1. Tạo 1 hình vuông */\n  width: 40px;\n  height: 40px;\n  \n  /* 2. Biến hình vuông thành hình tròn */\n  border-radius: 50%;\n  \n  /* 3. Tô viền màu xám nhạt cho cả 4 cạnh */\n  border: 4px solid #f3f3f3;\n  \n  /* 4. Tô đè màu xanh đậm lên riêng cạnh TRÊN CÙNG */\n  border-top: 4px solid #3b82f6;\n  \n  /* 5. Gắn kịch bản animation quay tròn (chậm đều, lặp vô hạn) */\n  animation: spin 1s linear infinite;\n}\n\n/* Kịch bản quay: Từ 0 độ quay tới 360 độ (1 vòng tròn) */\n@keyframes spin {\n  0% { transform: rotate(0deg); }\n  100% { transform: rotate(360deg); }\n}" }
    ]
  },

  // ==========================================
  // 5. RESPONSIVE
  // ==========================================
  "media-queries": {
    "title": "Media Queries & Mobile First",
    "content": [
      { "type": "concept", "text": "**Responsive Design** là phương pháp thiết kế một website duy nhất nhưng tự co giãn, sắp xếp lại để đẹp trên cả điện thoại 4 inch lẫn tivi 50 inch. Cốt lõi là dùng biến số `@media` để kiểm tra độ rộng màn hình (Viewport)." },
      { "type": "paragraph", "text": "**Tư duy Mobile First**: Viết CSS gốc cho Điện thoại trước (vì điện thoại yếu, thiết kế đơn giản). Sau đó dùng `min-width` để bổ sung CSS phức tạp hơn cho Desktop. Điều này giúp tối ưu hiệu năng." },
      { "type": "code", "language": "css", "code": "/* Lập trình theo 3 điểm bẻ gãy (Breakpoints) tiêu chuẩn */\n\n/* 1. MOBILE (Điện thoại: Dưới 740px) */\n@media (max-width: 739px) {\n  .card-container {\n    grid-template-columns: 1fr; /* 1 cột xếp dọc */\n  }\n}\n\n/* 2. TABLET (Máy tính bảng: Từ 740px đến 1023px) */\n@media (min-width: 740px) and (max-width: 1023px) {\n  .card-container {\n    grid-template-columns: 1fr 1fr; /* 2 cột */\n  }\n}\n\n/* 3. PC (Desktop: Từ 1024px trở lên) */\n@media (min-width: 1024px) {\n  .card-container {\n    grid-template-columns: repeat(4, 1fr); /* 4 cột */\n  }\n}" }
    ]
  },
  "responsive-images": {
    "title": "Xử Lý Ảnh (Avatar, Thumbnails)",
    "content": [
      { "type": "concept", "text": "Hình ảnh rất dễ làm vỡ layout nếu người dùng up lên ảnh có kích thước kỳ dị. Bí kíp của Frontend Dev là dùng thuộc tính `object-fit: cover` kết hợp với `aspect-ratio` để ép mọi hình ảnh vào khuôn đúc chuẩn." },
      { "type": "code", "language": "css", "code": "/* PATTERN 17: Cắt Ảnh Avatar & Thumbnail Tỉ Lệ Chuẩn Bất Chấp Ảnh Gốc Méo Mó */\n\n/* 1. Avatar luôn tròn xoe hoàn hảo */\n.avatar {\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n  /* Điểm mấu chốt: Ảnh vuông/chữ nhật tự động crop ở giữa, không bóp méo mặt người */\n  object-fit: cover; \n}\n\n/* 2. Thumbnail phim/bài viết luôn giữ chuẩn tỉ lệ 16:9 giống YouTube */\n.thumbnail {\n  width: 100%;\n  /* Ép buộc tỉ lệ khung hình bất chấp chiều cao tự nhiên của ảnh */\n  aspect-ratio: 16 / 9; \n  object-fit: cover;    /* Lấp đầy khung hình mà không méo */\n  border-radius: 8px;\n}" },
      { "type": "paragraph", "text": "Ngoài ra, để tối ưu tốc độ tải trang, HTML5 cung cấp thẻ `<picture>` giúp trình duyệt tự chọn ảnh phù hợp theo màn hình (Art Direction)." },
      { "type": "code", "language": "html", "code": "<!-- Kỹ thuật tải ảnh theo ngữ cảnh (Art Direction) -->\n<picture>\n  <!-- Nếu màn hình < 740px (Mobile), bắt trình duyệt tải tấm ảnh dọc (nhẹ hơn) -->\n  <source media=\"(max-width: 739px)\" srcset=\"anh-doc-cho-mobile.jpg\">\n  \n  <!-- Mặc định tải tấm ảnh ngang sắc nét cho PC -->\n  <img class=\"thumbnail\" src=\"anh-ngang-cho-desktop.jpg\" alt=\"Phong cảnh\">\n</picture>" }
    ]
  }
};
