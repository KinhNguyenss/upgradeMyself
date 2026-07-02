const fs = require('fs');

const navigationData = [
  {
    id: "core-html",
    title: "1. HTML Nền Tảng",
    icon: "Layout",
    topics: [
      { id: "html-dom", title: "Cơ Bản & DOM" },
      { id: "html-tags", title: "Các Thẻ Phổ Biến" },
      { id: "html-forms", title: "Forms & Inputs Chi Tiết" },
      { id: "html-semantic", title: "Semantic & A11y" },
    ],
  },
  {
    id: "core-css",
    title: "2. CSS Cốt Lõi",
    icon: "Type",
    topics: [
      { id: "css-selectors", title: "Selectors Toàn Tập" },
      { id: "css-specificity", title: "Specificity & Kế Thừa" },
      { id: "css-box-model", title: "Box Model & Đơn Vị" },
      { id: "css-typography", title: "Typography Chuyên Sâu" },
    ],
  },
  {
    id: "css-layout",
    title: "3. CSS Bố Cục",
    icon: "Boxes",
    topics: [
      { id: "css-display", title: "Thuộc tính Display" },
      { id: "css-flexbox", title: "Flexbox Chi Tiết" },
      { id: "css-grid", title: "CSS Grid Chi Tiết" },
      { id: "css-position", title: "Position & Z-Index" },
    ],
  },
  {
    id: "css-styling-animation",
    title: "4. Trang Trí & Hoạt Ảnh",
    icon: "Zap",
    topics: [
      { id: "css-backgrounds", title: "Backgrounds & Gradients" },
      { id: "css-effects", title: "Shadows, Filters & Blend Modes" },
      { id: "css-transforms", title: "Transforms (2D/3D)" },
      { id: "css-animations", title: "Transitions & Keyframes" },
    ],
  },
  {
    id: "css-responsive",
    title: "5. Responsive & Tối Ưu",
    icon: "Globe",
    topics: [
      { id: "media-queries", title: "Media Queries & Mobile First" },
      { id: "responsive-images", title: "Hình Ảnh Responsive" },
    ],
  }
];

const sections = {
  // ==========================================
  // 1. HTML
  // ==========================================
  "html-dom": {
    title: "Cơ Bản & DOM",
    content: [
      { type: "concept", text: "**HTML (HyperText Markup Language)** là bộ xương của trang web. Nó sử dụng các thẻ (tags) để bao bọc nội dung, giúp trình duyệt hiểu đây là tiêu đề, đây là đoạn văn. Khi trình duyệt đọc HTML, nó tạo ra cấu trúc cây **DOM (Document Object Model)**. JavaScript sẽ tương tác với cây DOM này để làm web chuyển động." },
      { type: "paragraph", text: "Cấu trúc cơ bản bắt buộc của một file HTML chuẩn:" },
      { type: "code", language: "html", code: `<!DOCTYPE html> <!-- Khai báo chuẩn HTML5 -->\n<html lang="vi">\n<head>\n  <meta charset="UTF-8"> <!-- Hỗ trợ gõ tiếng Việt -->\n  <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- Responsive cơ bản -->\n  <title>Tiêu Đề Trang</title>\n</head>\n<body>\n  <!-- Mọi thứ người dùng thấy nằm ở đây -->\n  <h1>Xin chào</h1>\n</body>\n</html>` }
    ]
  },
  "html-tags": {
    title: "Các Thẻ Phổ Biến Chi Tiết",
    content: [
      { type: "concept", text: "HTML cung cấp hàng chục thẻ khác nhau. Việc nắm rõ chức năng của từng thẻ giúp bạn xây dựng nội dung chính xác. Một số thẻ cần thuộc tính (attributes) đi kèm để hoạt động, ví dụ thẻ `<a>` cần `href`." },
      { type: "table", headers: ["Loại", "Thẻ", "Giải Thích Chi Tiết", "Ví Dụ"], rows: [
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
    title: "Forms & Inputs Chi Tiết",
    content: [
      { type: "concept", text: "**Forms** là cách người dùng giao tiếp với server. Thẻ `<form>` bao bọc mọi trường nhập liệu. Mỗi trường nhập liệu `<input>` có một thuộc tính `type` để thay đổi giao diện và hành vi. Thuộc tính `name` là cái tên server sẽ nhận, còn `id` dùng để liên kết với thẻ `<label>` giúp người dùng dễ click." },
      { type: "table", headers: ["Type", "Chức Năng", "Thuộc Tính Hỗ Trợ Phổ Biến"], rows: [
        ["`text`", "Nhập văn bản thông thường", "`placeholder`, `maxlength`, `required`"],
        ["`email`", "Nhập email, tự động kiểm tra cú pháp có chữ @", "`required`, `pattern`"],
        ["`password`", "Nhập mật khẩu (hiện dấu sao/chấm đen)", "`minlength`"],
        ["`radio`", "Nút bấm tròn, chọn 1 trong nhiều cái", "Các nút phải **cùng name** để tạo nhóm."],
        ["`checkbox`", "Nút tích vuông, chọn nhiều cái", "`checked` (mặc định được tích)"],
        ["`file`", "Nút chọn tệp từ máy tính", "`accept=\"image/*\"` (chỉ cho phép chọn ảnh)"],
        ["`date`, `color`", "Hiện bảng chọn ngày hoặc bảng màu", "`min`, `max` (giới hạn ngày)"]
      ]},
      { type: "code", language: "html", code: `<form action="/submit" method="POST">\n  <!-- Nhóm Text -->\n  <div>\n    <label for="usr">Tên:</label>\n    <input type="text" id="usr" name="username" placeholder="Nhập tên..." required>\n  </div>\n\n  <!-- Nhóm Radio (chọn 1 trong 2 do cùng name="gender") -->\n  <div>\n    <input type="radio" id="male" name="gender" value="nam" checked>\n    <label for="male">Nam</label>\n    \n    <input type="radio" id="female" name="gender" value="nu">\n    <label for="female">Nữ</label>\n  </div>\n\n  <!-- Dropdown Select -->\n  <div>\n    <label for="city">Thành phố:</label>\n    <select id="city" name="city">\n      <option value="hn">Hà Nội</option>\n      <option value="hcm">TP.HCM</option>\n    </select>\n  </div>\n\n  <button type="submit">Gửi</button>\n</form>` }
    ]
  },
  "html-semantic": {
    title: "Semantic & A11y",
    content: [
      { type: "concept", text: "**Semantic HTML** nghĩa là thẻ mang ý nghĩa. Việc dùng Semantic giúp Google hiểu trang của bạn (SEO tốt hơn) và giúp phần mềm đọc màn hình cho người khiếm thị (A11y - Accessibility) hoạt động chính xác." },
      { type: "table", headers: ["Thẻ Không Semantic", "Thẻ Semantic Nên Dùng", "Ý Nghĩa"], rows: [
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
    title: "Selectors Toàn Tập",
    content: [
      { type: "concept", text: "Selectors là cách bạn \"nhắm mục tiêu\" tới các phần tử HTML để trang trí. Ngoài việc nhắm bằng `tag`, `class`, hay `id`, CSS có hệ thống **Pseudo-classes** (Trạng thái) và **Pseudo-elements** (Phần tử ảo) cực kỳ quyền năng." },
      { type: "table", headers: ["Cú Pháp", "Tên Gọi", "Mô Tả"], rows: [
        ["`.box`", "Class Selector", "Chọn mọi phần tử có `class=\"box\"`."],
        ["`#nav`", "ID Selector", "Chọn phần tử DUY NHẤT có `id=\"nav\"`."],
        ["`div p`", "Descendant", "Chọn mọi thẻ `<p>` nằm **bên trong** `<div>` (dù sâu bao nhiêu cấp)."],
        ["`div > p`", "Child", "Chọn thẻ `<p>` là **con trực tiếp** của `<div>`."],
        ["`:hover`, `:active`", "Pseudo-class", "Trạng thái khi chuột lướt qua hoặc đang bấm chuột."],
        ["`:first-child`", "Pseudo-class", "Chọn phần tử đầu tiên trong danh sách anh em của nó."],
        ["`:nth-child(2n)`", "Pseudo-class", "Chọn các phần tử ở vị trí chẵn (2, 4, 6...)."],
        ["`::before`, `::after`", "Pseudo-element", "Tạo một phần tử ảo ngay trước/sau nội dung thực tế. **Bắt buộc** phải có thuộc tính `content`."]
      ]},
      { type: "code", language: "css", code: `/* Chọn tất cả thẻ li ở vị trí lẻ và đổi màu nền */\nli:nth-child(odd) {\n  background-color: #f1f5f9;\n}\n\n/* Tạo một dấu mũi tên ảo trước các đường link */\na::before {\n  content: "→ ";\n  color: blue;\n}` }
    ]
  },
  "css-specificity": {
    title: "Specificity & Kế Thừa",
    content: [
      { type: "concept", text: "**Specificity (Độ ưu tiên)** quyết định quy tắc CSS nào sẽ thắng khi có sự xung đột. Nguyên tắc tính điểm: ID (100) > Class/Pseudo-class (10) > Thẻ/Pseudo-element (1). Nắm vững Specificity giúp bạn không phải lạm dụng `!important`." },
      { type: "table", headers: ["Selector", "Công thức tính điểm", "Tổng Điểm"], rows: [
        ["`p`", "0 ID, 0 Class, 1 Tag", "1"],
        ["`.btn.primary`", "0 ID, 2 Class, 0 Tag", "20"],
        ["`#header .nav li`", "1 ID, 1 Class, 1 Tag", "111 (Rất mạnh)"],
        ["`style=\"color: red\"`", "Inline Style", "1000 (Vô địch)"]
      ]},
      { type: "paragraph", text: "Nếu hai selector bằng điểm nhau, cái nào viết bên dưới trong file CSS sẽ chiến thắng (Tính chất Cascading - Xếp tầng). Tránh dùng ID trong CSS để việc ghi đè dễ dàng hơn." }
    ]
  },
  "css-box-model": {
    title: "Box Model & Đơn Vị",
    content: [
      { type: "concept", text: "**Box Model** là lõi của layout CSS. Mọi phần tử HTML là một cái hộp gồm 4 lớp từ trong ra: Content, Padding (Đệm trong), Border (Viền), Margin (Lề ngoài)." },
      { type: "paragraph", text: "Mặc định, khi bạn set `width: 200px` và `padding: 20px`, tổng chiều rộng cái hộp sẽ biến thành 240px. Để ép hộp luôn đúng 200px bất chấp có thêm padding hay viền, ta dùng **`box-sizing: border-box`**." },
      { type: "table", headers: ["Đơn Vị", "Ý Nghĩa", "Khi Nào Dùng?"], rows: [
        ["`px` (Pixel)", "Kích thước tuyệt đối trên màn hình.", "Viền (border), đổ bóng (shadow). Tránh dùng cho width/height."],
        ["`%` (Percent)", "Phần trăm so với kích thước phần tử cha.", "Chia cột, thiết lập chiều rộng tương đối (VD: `width: 50%`)."],
        ["`rem`", "Dựa trên kích thước chữ của root (thẻ html, thường là 16px). 1rem = 16px.", "Dùng cho font-size, padding, margin. Là đơn vị chuẩn mực hiện đại."],
        ["`vw`, `vh`", "Phần trăm chiều rộng/cao của màn hình (Viewport). 100vh = full màn hình.", "Làm các Hero Banner chiếm trọn màn hình đầu tiên."]
      ]}
    ]
  },
  "css-typography": {
    title: "Typography Chuyên Sâu",
    content: [
      { type: "concept", text: "Trong thiết kế Web, 90% thông tin là văn bản. Làm chủ các thuộc tính Typography giúp web của bạn dễ đọc và sang trọng hơn." },
      { type: "table", headers: ["Thuộc Tính", "Giải Thích", "Ví Dụ Giá Trị"], rows: [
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

  // ==========================================
  // 3. LAYOUT
  // ==========================================
  "css-display": {
    title: "Thuộc tính Display",
    content: [
      { type: "concept", text: "Display quyết định bản chất \"chiếm không gian\" của phần tử. Nó là bước đầu tiên để dựng layout." },
      { type: "table", headers: ["Giá Trị", "Đặc Điểm Cơ Bản", "Thuộc tính hỗ trợ width/height?", "Có đẩy thẻ khác xuống dòng?"], rows: [
        ["`block`", "Mặc định của `<div>`, `<p>`, `<h1>`.", "CÓ", "CÓ (Chiếm 100% bề ngang)"],
        ["`inline`", "Mặc định của `<span>`, `<a>`. Dài tới đâu chiếm tới đó.", "KHÔNG (Bỏ qua width/height)", "KHÔNG"],
        ["`inline-block`", "Sự kết hợp hoàn hảo.", "CÓ", "KHÔNG (Nằm cùng hàng)"],
        ["`none`", "Ẩn hoàn toàn phần tử khỏi màn hình và **xóa luôn không gian** nó từng chiếm.", "-", "-"]
      ]}
    ]
  },
  "css-flexbox": {
    title: "Flexbox Chi Tiết",
    content: [
      { type: "concept", text: "**Flexbox** là công cụ tối thượng để sắp xếp phần tử theo 1 chiều (hoặc là chiều ngang, hoặc là chiều dọc). Trong Flexbox, luôn có Container (hộp chứa) và Items (các phần tử bên trong)." },
      { type: "paragraph", text: "Toàn bộ sức mạnh của Flexbox nằm ở sự điều khiển Trục Chính (Main Axis) và Trục Phụ (Cross Axis)." },
      { type: "table", headers: ["Thuộc Tính (Container)", "Giá Trị Phổ Biến", "Tác Dụng Dàn Trang"], rows: [
        ["`flex-direction`", "`row` (ngang), `column` (dọc)", "Định hình trục chính là dọc hay ngang."],
        ["`justify-content`", "`flex-start` (đầu), `center` (giữa), `flex-end` (cuối)", "Căn chỉnh các items theo **TRỤC CHÍNH**."],
        ["`justify-content`", "`space-between` (dãn ra mép), `space-around`", "Phân bổ khoảng trống thừa trên trục chính."],
        ["`align-items`", "`stretch` (kéo giãn), `center`, `flex-start`", "Căn chỉnh các items theo **TRỤC PHỤ** (thường là dọc)."],
        ["`flex-wrap`", "`nowrap`, `wrap`", "Cho phép các items rớt xuống dòng nếu hết chỗ trống."],
        ["`gap`", "`10px`, `1rem`", "Tạo khe hở giữa các items (thay thế margin hoàn hảo)."]
      ]},
      { type: "paragraph", text: "Các thuộc tính áp dụng lên từng **Item cụ thể**:" },
      { type: "table", headers: ["Thuộc Tính (Item)", "Giá Trị", "Ý Nghĩa"], rows: [
        ["`align-self`", "`center`, `flex-end`...", "Ghi đè `align-items` của cha cho riêng item này."],
        ["`flex-grow`", "`1`, `2`...", "Nếu có khoảng trống, item này sẽ phình to ra bao nhiêu phần."],
        ["`flex-shrink`", "`0`, `1`...", "Nếu thiếu chỗ, item này có được phép thu nhỏ lại không? (`0` là không)."],
        ["`order`", "Số nguyên (VD: `1`, `-1`)", "Đổi vị trí hiển thị của item mà không cần đổi mã HTML."]
      ]},
      { type: "code", language: "css", code: `/* Mẫu thiết kế Navigation Bar phổ biến bằng Flexbox */\n.navbar {\n  display: flex;\n  justify-content: space-between; /* Logo bên trái, Menu bên phải */\n  align-items: center; /* Căn giữa chiều dọc */\n  padding: 0 20px;\n}\n\n/* Mẫu thiết kế Đưa một đối tượng vào chính giữa màn hình (Center Everything) */\n.center-box {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}` }
    ]
  },
  "css-grid": {
    title: "CSS Grid Chi Tiết",
    content: [
      { type: "concept", text: "**CSS Grid** mạnh hơn Flexbox ở chỗ nó thiết kế theo 2 chiều (Cả dòng lẫn cột cùng lúc). Nó chia giao diện thành một mạng lưới kẻ ô. Cực kỳ phù hợp cho cấu trúc layout tổng thể của cả trang web." },
      { type: "table", headers: ["Thuộc Tính (Container)", "Ý Nghĩa", "Ví Dụ Cú Pháp"], rows: [
        ["`grid-template-columns`", "Khai báo số cột và độ rộng từng cột. Đơn vị `fr` là 1 phân số khoảng trống.", "`1fr 2fr 1fr` (3 cột, cột giữa rộng gấp đôi)"],
        ["`grid-template-rows`", "Khai báo số hàng và chiều cao.", "`100px auto` (Hàng 1 cao 100px, hàng 2 tự giãn)"],
        ["`gap`", "Khoảng hở giữa các ô lưới.", "`20px`"],
        ["`grid-template-areas`", "Xếp layout bằng chữ nghệ thuật trực quan.", "`\"header header\" \"sidebar main\"`"]
      ]},
      { type: "paragraph", text: "Thay vì để trình duyệt tự xếp, bạn có thể ép một ô lưới kéo dài nhiều cột hoặc dòng:" },
      { type: "table", headers: ["Thuộc Tính (Item)", "Chức Năng", "Ví Dụ"], rows: [
        ["`grid-column`", "Item bắt đầu từ đường kẻ lưới số mấy, kết thúc ở số mấy.", "`grid-column: 1 / 4;` (Kéo dài 3 cột)"],
        ["`grid-row`", "Kéo dài bao nhiêu hàng dọc.", "`grid-row: span 2;` (Ăn 2 hàng)"],
        ["`grid-area`", "Gắn item vào tên khu vực đã định nghĩa ở vùng cha.", "`grid-area: header;`"]
      ]},
      { type: "code", language: "css", code: `/* Tạo Lưới Responsive tự co giãn không cần Media Query */\n.product-grid {\n  display: grid;\n  /* Tự động tạo càng nhiều cột càng tốt, mỗi cột tối thiểu 250px, tối đa 1fr */\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 1.5rem;\n}` }
    ]
  },
  "css-position": {
    title: "Position & Z-Index",
    content: [
      { type: "concept", text: "**Position** xé phần tử khỏi luồng hiển thị HTML tĩnh để bạn tự do đặt nó bằng tọa độ `top`, `bottom`, `left`, `right`. Kéo theo đó là `z-index` để định đoạt ai nằm trên ai trong không gian 3D." },
      { type: "table", headers: ["Giá Trị Position", "Đặc Điểm Hoạt Động"], rows: [
        ["`static` (Mặc định)", "Nằm trật tự theo luồng HTML. Bỏ qua top/left/z-index."],
        ["`relative`", "Di chuyển bằng top/left so với **vị trí cũ của nó**. Chừa lại hố đen tại chỗ cũ. Thường làm vỏ bọc (mốc tọa độ) cho absolute."],
        ["`absolute`", "Bay lơ lửng, dò ngược lên tìm phần tử cha gần nhất có position khác static để làm gốc tọa độ. Nếu không thấy, lấy màn hình làm gốc."],
        ["`fixed`", "Dính chặt vào màn hình trình duyệt, bất chấp người dùng cuộn chuột (VD: Menu cố định, nút chat)."],
        ["`sticky`", "Lai giữa relative và fixed. Chạy bình thường cho đến khi cuộn tới vị trí top khai báo thì dính lại luôn."]
      ]},
      { type: "code", language: "css", code: `/* Kỹ thuật canh giữa một phần tử bằng absolute */\n.parent {\n  position: relative; /* Làm gốc tọa độ */\n  height: 300px;\n}\n\n.child {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  /* Kéo nó lùi lại bằng 50% kích thước của chính nó */\n  transform: translate(-50%, -50%);\n}` }
    ]
  },

  // ==========================================
  // 4. TRANG TRÍ & HOẠT ẢNH
  // ==========================================
  "css-backgrounds": {
    title: "Backgrounds & Gradients",
    content: [
      { type: "concept", text: "Background (Hình nền) có thể chứa màu trơn, hình ảnh URL, dải màu gradient, và bạn có thể chồng vô hạn lớp nền lên nhau, lớp viết đầu tiên sẽ nằm trên cùng." },
      { type: "table", headers: ["Thuộc Tính", "Ý Nghĩa"], rows: [
        ["`background-color`", "Màu nền (`#ff0000`, `rgb()`, `rgba()` có độ trong suốt)."],
        ["`background-image`", "`url('...')`, `linear-gradient(...)`, `radial-gradient(...)`."],
        ["`background-size`", "`cover` (Phóng to kín hộp, bị cắt xén), `contain` (Nằm trọn trong hộp, dư khoảng trống)."],
        ["`background-position`", "`center`, `top left`, `50% 50%`... (Điểm neo của ảnh nền)."],
        ["`background-attachment`", "`fixed` (Ảnh nền đứng im khi cuộn chuột - Hiệu ứng Parallax ảo)."]
      ]},
      { type: "code", language: "css", code: `/* Tạo nền dải màu từ xanh dương sang tím băm nghiêng 45 độ */\n.gradient-box {\n  background: linear-gradient(45deg, #3b82f6, #8b5cf6);\n}\n\n/* Cú pháp gộp (Shorthand): Hình ảnh + Căn Giữa + Phủ Cover + Không Lặp */\n.hero-banner {\n  background: url('hero.jpg') center/cover no-repeat;\n}` }
    ]
  },
  "css-effects": {
    title: "Shadows, Filters & Blend Modes",
    content: [
      { type: "concept", text: "Đây là các thuộc tính mang lại độ tinh tế (depth & polish) cực cao cho trang web, biến giao diện phẳng thành 3D hoặc áp dụng hiệu ứng thị giác như Photoshop." },
      { type: "table", headers: ["Thuộc Tính", "Cú Pháp & Ý Nghĩa", "Ứng Dụng"], rows: [
        ["`box-shadow`", "`X Y blur spread color`", "Tạo bóng đổ cho thẻ. Tăng blur để bóng nhòe mượt, thêm `inset` để làm bóng chìm vào trong."],
        ["`filter`", "`blur()`, `brightness()`, `grayscale()`, `drop-shadow()`", "Áp dụng bộ lọc quang học. `drop-shadow` khôn ngoan hơn `box-shadow` vì nó đổ bóng theo viền thật của ảnh PNG trong suốt."],
        ["`backdrop-filter`", "`blur(10px)`", "Hiệu ứng **Glassmorphism** (Kính mờ). Nó làm nhòe tất cả những gì nằm PHÍA SAU cái hộp này."],
        ["`mix-blend-mode`", "`multiply`, `screen`, `overlay`...", "Trộn màu của chữ hoặc ảnh với màu nền đằng sau nó."]
      ]}
    ]
  },
  "css-transforms": {
    title: "Transforms (2D/3D)",
    content: [
      { type: "concept", text: "**Transform** biến đổi hình dáng hình học của phần tử. Nó không gây ra Reflow (trình duyệt không phải tính toán lại kích thước, vị trí của các phần tử khác) nên rất nhẹ và mượt mà." },
      { type: "table", headers: ["Hàm Transform", "Tác Dụng"], rows: [
        ["`translate(x, y)`", "Dịch chuyển phần tử ngang/dọc so với vị trí hiện tại của nó."],
        ["`scale(n)`", "Phóng to (n > 1) hoặc thu nhỏ (n < 1)."],
        ["`rotate(deg)`", "Xoay phần tử (Ví dụ `rotate(45deg)` xoay 45 độ theo chiều kim đồng hồ)."],
        ["`skew(deg, deg)`", "Bóp méo, làm nghiêng phần tử."],
        ["`transform-origin`", "Đổi điểm neo tâm xoay (Mặc định là 50% 50% - ở chính giữa hộp)."]
      ]}
    ]
  },
  "css-animations": {
    title: "Transitions & Keyframes",
    content: [
      { type: "concept", text: "Nếu CSS tĩnh là bức ảnh chụp, thì Transitions và Animations là thước phim. **Transition** nội suy sự mượt mà khi đổi từ trạng thái tĩnh A sang B (ví dụ hover chuột). **Animation (Keyframes)** mạnh mẽ hơn, chạy ngay khi tải trang và diễn theo một kịch bản nhiều giai đoạn phức tạp." },
      { type: "table", headers: ["Transition Properties", "Ý Nghĩa"], rows: [
        ["`transition-property`", "Thuộc tính muốn làm mượt (`all`, `background-color`, `transform`)."],
        ["`transition-duration`", "Thời gian chuyển động (`0.3s`, `300ms`)."],
        ["`transition-timing-function`", "Gia tốc: `ease` (nhanh ở giữa, chậm hai đầu), `linear` (đều), `ease-in` (chậm ở đầu)."]
      ]},
      { type: "paragraph", text: "Với **@keyframes**, bạn tự viết kịch bản phần trăm thời lượng:" },
      { type: "code", language: "css", code: `/* Khai báo kịch bản trôi nổi */\n@keyframes float {\n  0%   { transform: translateY(0); }\n  50%  { transform: translateY(-15px); }\n  100% { transform: translateY(0); }\n}\n\n.avatar {\n  /* Tên kịch bản | Thời gian 3s | Chậm đều | Lặp vô hạn */\n  animation: float 3s ease-in-out infinite;\n}` }
    ]
  },

  // ==========================================
  // 5. RESPONSIVE
  // ==========================================
  "media-queries": {
    title: "Media Queries & Mobile First",
    content: [
      { type: "concept", text: "**Responsive Design** là phương pháp thiết kế một website duy nhất nhưng tự co giãn, sắp xếp lại để đẹp trên cả điện thoại 4 inch lẫn tivi 50 inch. Cốt lõi là dùng biến số `@media` để kiểm tra độ rộng màn hình (Viewport)." },
      { type: "paragraph", text: "**Tư duy Mobile First**: Viết CSS gốc cho Điện thoại trước (vì điện thoại yếu, thiết kế đơn giản). Sau đó dùng `min-width` để bổ sung CSS phức tạp hơn cho Desktop. Điều này giúp tối ưu hiệu năng." },
      { type: "code", language: "css", code: `/* CSS gốc: Code cho Điện thoại (Ví dụ: cột xếp chồng dọc) */\n.card-container {\n  display: grid;\n  grid-template-columns: 1fr;\n}\n\n/* Nếu màn hình >= 768px (Tablet), viết đè lại CSS mới */\n@media (min-width: 768px) {\n  .card-container {\n    grid-template-columns: 1fr 1fr; /* Chia 2 cột */\n  }\n}\n\n/* Nếu màn hình >= 1024px (Laptop) */\n@media (min-width: 1024px) {\n  .card-container {\n    grid-template-columns: repeat(4, 1fr); /* Chia 4 cột */\n  }\n}` }
    ]
  },
  "responsive-images": {
    title: "Hình Ảnh Responsive",
    content: [
      { type: "concept", text: "Hình ảnh thường là tài nguyên nặng nhất trang. Responsive Images giúp tiết kiệm dung lượng bằng cách ra lệnh cho trình duyệt: 'Màn hình nhỏ thì tải ảnh nhỏ, màn hình 4K thì tải ảnh to'." },
      { type: "table", headers: ["Thuộc Tính / Thẻ", "Cách Thức Hoạt Động"], rows: [
        ["`max-width: 100%`", "CSS cơ bản nhất: Ảnh tự co lại nếu phần tử cha bé hơn nó, nhưng không bao giờ phóng to quá kích thước thực làm vỡ hạt ảnh."],
        ["`object-fit`", "CSS: Giống background-size. Khai báo `cover` sẽ giúp ảnh tự cắt gọn (crop) vừa khít khung mà không bị bóp méo tỉ lệ."],
        ["`srcset`", "HTML: Khai báo 1 mảng các ảnh có sẵn. Trình duyệt sẽ tự tính toán màn hình và mạng để bốc cái ảnh nhẹ nhất phù hợp."],
        ["`<picture>`", "HTML: Cung cấp các <source> khác nhau (Ví dụ: ảnh ngang cho Laptop, ảnh đứng cắt cúp nghệ thuật cho Mobile)."]
      ]},
      { type: "code", language: "html", code: `<picture>\n  <!-- Nếu màn hình < 768px, tải ảnh dọc -->\n  <source media="(max-width: 768px)" srcset="anh-doc.jpg">\n  <!-- Mặc định tải ảnh ngang -->\n  <img src="anh-ngang.jpg" alt="Phong cảnh" style="max-width: 100%; height: auto;">\n</picture>` }
    ]
  }
};

const output = \`// ============================================================
//  HTML & CSS Guide — Comprehensive Content Data
// ============================================================

export const navigationData = \${JSON.stringify(navigationData, null, 2)};

export const sections = \${JSON.stringify(sections, null, 2)};
\`;

fs.writeFileSync('src/data/htmlCssContent.js', output, 'utf-8');
console.log('Successfully generated complete detailed htmlCssContent.js');
