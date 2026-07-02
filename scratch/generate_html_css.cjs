const fs = require('fs');

const navigationData = [
  {
    id: "core-html",
    title: "1. HTML Nền Tảng (Core HTML)",
    icon: "Layout",
    topics: [
      { id: "html-dom", title: "Khái Niệm HTML & DOM" },
      { id: "html-meta-seo", title: "Thẻ Meta, SEO & Favicon" },
      { id: "html-semantic-a11y", title: "Semantic HTML & Khả Năng Tiếp Cận (A11y)" },
      { id: "html-media-iframe", title: "Hình Ảnh, Audio, Video & Iframe" },
      { id: "html-forms-advanced", title: "Biểu Mẫu (Forms) Nâng Cao" },
    ],
  },
  {
    id: "core-css",
    title: "2. CSS Cốt Lõi (Core CSS)",
    icon: "Type",
    topics: [
      { id: "css-selectors-advanced", title: "Selectors & Pseudo-classes/elements" },
      { id: "css-specificity-inheritance", title: "Specificity (Độ Ưu Tiên) & Inheritance" },
      { id: "css-box-model-advanced", title: "Box Model & Box Sizing Nâng Cao" },
      { id: "css-typography-webfonts", title: "Typography & Web Fonts" },
      { id: "css-variables", title: "CSS Variables (Custom Properties)" },
    ],
  },
  {
    id: "css-layout",
    title: "3. CSS Bố Cục (Layout)",
    icon: "Boxes",
    topics: [
      { id: "css-display", title: "Display: Block, Inline, Inline-block" },
      { id: "css-flexbox-mastery", title: "Flexbox Toàn Tập" },
      { id: "css-grid-mastery", title: "CSS Grid Toàn Tập" },
      { id: "css-position-zindex", title: "Position & Z-Index (Stacking Context)" },
      { id: "css-float-clear", title: "Float & Clear (Lịch sử)" },
    ],
  },
  {
    id: "css-styling-animation",
    title: "4. Trang Trí & Hoạt Ảnh",
    icon: "Zap",
    topics: [
      { id: "css-backgrounds-gradients", title: "Backgrounds & Gradients" },
      { id: "css-shadows-filters", title: "Shadows & Filters" },
      { id: "css-transforms", title: "Transforms (2D, 3D)" },
      { id: "css-transitions", title: "Transitions (Chuyển đổi trạng thái)" },
      { id: "css-animations", title: "Keyframe Animations" },
    ],
  },
  {
    id: "css-responsive-optimization",
    title: "5. Responsive & Tối Ưu Hóa",
    icon: "Globe",
    topics: [
      { id: "css-units-viewport", title: "Viewport & Đơn Vị (vw, vh, rem, em)" },
      { id: "css-media-queries-advanced", title: "Media Queries Nâng Cao" },
      { id: "html-responsive-images", title: "Responsive Images (picture, srcset)" },
    ],
  }
];

const sections = {
  // ====================================================
  // 1. HTML Nền Tảng (Core HTML)
  // ====================================================
  "html-dom": {
    title: "Khái Niệm HTML & DOM",
    content: [
      { type: "concept", text: "**HTML (HyperText Markup Language)** không phải là ngôn ngữ lập trình, nó là ngôn ngữ đánh dấu. Bản chất của HTML là cung cấp một bản vẽ (blueprint) thô sơ để trình duyệt biết phần nào là tiêu đề, đoạn văn, hay nút bấm. Khi trình duyệt đọc HTML, nó sẽ dựng lên một cây cấu trúc đối tượng gọi là **DOM (Document Object Model)**. Mọi thứ bạn thấy trên màn hình đều là kết quả của việc trình duyệt 'vẽ' lại cái cây DOM này." },
      { type: "paragraph", text: "DOM chính là cầu nối để CSS (trang trí) và JavaScript (tương tác) có thể bám vào và thao tác với trang web." },
      { type: "code", language: "html", code: `<!DOCTYPE html>\n<html>\n  <head>\n    <!-- Thông tin ẩn -->\n  </head>\n  <body>\n    <!-- Nội dung hiển thị (DOM Tree bắt nguồn từ đây) -->\n    <h1>Tiêu đề</h1>\n    <div>\n      <p>Nội dung</p>\n    </div>\n  </body>\n</html>` }
    ]
  },
  "html-meta-seo": {
    title: "Thẻ Meta, SEO & Favicon",
    content: [
      { type: "concept", text: "**Thẻ Meta** là các thẻ ẩn nằm trong `<head>`, chứa siêu dữ liệu (metadata) báo cho trình duyệt và các cỗ máy tìm kiếm (Google, Bing) biết trang web của bạn nói về cái gì, dùng ngôn ngữ nào, hiển thị ra sao trên thiết bị di động. SEO (Search Engine Optimization) cơ bản bắt nguồn từ việc viết thẻ Meta chuẩn xác." },
      {
        type: "table", headers: ["Thẻ", "Công Dụng", "Ví Dụ"], rows: [
          ["`<meta charset=\"...\">`", "Định dạng bộ gõ (thường là UTF-8 để gõ tiếng Việt).", "`<meta charset=\"UTF-8\">`"],
          ["`<meta name=\"viewport\">`", "Vô cùng quan trọng để web hiển thị đúng tỷ lệ trên điện thoại.", "`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`"],
          ["`<meta name=\"description\">`", "Đoạn mô tả ngắn hiện trên Google Search.", "`<meta name=\"description\" content=\"Học lập trình Web...\">`"],
          ["`<link rel=\"icon\">`", "Favicon: cái icon nhỏ trên tab trình duyệt.", "`<link rel=\"icon\" href=\"favicon.ico\">`"]
        ]
      }
    ]
  },
  "html-semantic-a11y": {
    title: "Semantic HTML & Khả Năng Tiếp Cận (A11y)",
    content: [
      { type: "concept", text: "**Semantic HTML** là việc dùng đúng thẻ đúng nghĩa. Đừng dùng `<div>` cho mọi thứ. Khi dùng đúng thẻ (như `<button>`, `<nav>`, `<article>`), trình duyệt sẽ tự tối ưu hóa nó. Đặc biệt, nó giúp **A11y (Accessibility - Khả năng tiếp cận)** hoạt động: các phần mềm đọc màn hình cho người khiếm thị dựa vào thẻ semantic để đọc đúng chức năng của nút bấm hay menu." },
      { type: "paragraph", text: "Bên cạnh thẻ semantic, các thuộc tính `aria-*` (Accessible Rich Internet Applications) được dùng để bổ sung ngữ nghĩa khi HTML gốc không đủ." },
      { type: "code", language: "html", code: `<!-- TỒI: Dùng div cho nút bấm. Trình đọc màn hình không biết đây là nút! -->\n<div class="button" onclick="submit()">Gửi</div>\n\n<!-- TỐT: Semantic HTML -->\n<button type="submit" aria-label="Gửi biểu mẫu">Gửi</button>\n\n<!-- Cấu trúc Semantic toàn trang -->\n<header>Logo và Menu</header>\n<main>\n  <article>Nội dung bài viết độc lập</article>\n  <aside>Cột quảng cáo / thanh bên</aside>\n</main>\n<footer>Bản quyền 2026</footer>` }
    ]
  },
  "html-media-iframe": {
    title: "Hình Ảnh, Audio, Video & Iframe",
    content: [
      { type: "concept", text: "**Media Elements** cho phép nhúng nội dung đa phương tiện. Logic cốt lõi: Hầu hết chúng yêu cầu thuộc tính `src` (để biết lấy file ở đâu). Điểm đặc biệt của Audio và Video là bạn cần thêm thuộc tính `controls` thì trình duyệt mới hiện nút Play/Pause." },
      { type: "paragraph", text: "`<iframe>` (Inline Frame) là một kỹ thuật mạnh mẽ để nhúng nguyên một trang web khác (ví dụ: YouTube, Google Maps) vào bên trong trang web của bạn." },
      { type: "code", language: "html", code: `<!-- Hình ảnh (luôn cần alt để dự phòng và SEO) -->\n<img src="anh.jpg" alt="Mô tả ảnh" loading="lazy" />\n\n<!-- Audio và Video -->\n<audio controls src="nhac.mp3"></audio>\n\n<video controls width="500">\n  <source src="phim.mp4" type="video/mp4">\n  Trình duyệt của bạn không hỗ trợ video.\n</video>\n\n<!-- Iframe nhúng web khác -->\n<iframe src="https://example.com" width="100%" height="400"></iframe>` }
    ]
  },
  "html-forms-advanced": {
    title: "Biểu Mẫu (Forms) Nâng Cao",
    content: [
      { type: "concept", text: "**Forms Nâng Cao** bao gồm các loại `input` mới của HTML5 (như date, color, range) và khả năng **Form Validation** (Kiểm tra tính hợp lệ của dữ liệu) ngay trên trình duyệt mà chưa cần dùng JavaScript. Mọi form đều gom nhóm dữ liệu dựa trên thuộc tính `name` của input." },
      {
        type: "table", headers: ["Thuộc tính / Type", "Công Dụng"], rows: [
          ["`type=\"email\"`, `type=\"url\"`", "Tự động kiểm tra xem user nhập đúng định dạng email/link chưa."],
          ["`type=\"date\"`, `type=\"color\"`", "Mở popup chọn ngày hoặc chọn màu có sẵn của OS."],
          ["`required`", "Bắt buộc người dùng phải nhập thì mới cho submit."],
          ["`pattern=\"[0-9]{10}\"`", "Dùng Regex để bắt user nhập đúng định dạng (VD: Số điện thoại 10 số)."]
        ]
      },
      { type: "code", language: "html", code: `<form action="/api/register" method="POST">\n  <label for="phone">Số điện thoại:</label>\n  <!-- Yêu cầu nhập, và phải là 10 chữ số -->\n  <input type="tel" id="phone" name="phone" required pattern="[0-9]{10}">\n  \n  <label for="bday">Sinh nhật:</label>\n  <input type="date" id="bday" name="birthday" min="2000-01-01">\n  \n  <button type="submit">Đăng ký</button>\n</form>` }
    ]
  },

  // ====================================================
  // 2. CSS Cốt Lõi (Core CSS)
  // ====================================================
  "css-selectors-advanced": {
    title: "Selectors & Pseudo-classes/elements",
    content: [
      { type: "concept", text: "**Pseudo-classes (Lớp giả)** và **Pseudo-elements (Phần tử giả)** là những selector nâng cao. Pseudo-classes (bắt đầu bằng 1 dấu `:`) chọn các phần tử dựa trên trạng thái của chúng (như `:hover` khi di chuột, `:nth-child` khi đứng thứ N). Pseudo-elements (bắt đầu bằng 2 dấu `::`) cho phép bạn chọn và can thiệp vào các phần cụ thể bên trong phần tử (như `::before` và `::after` để tạo nội dung giả ảo)." },
      { type: "paragraph", text: "`::before` và `::after` cực kỳ quyền năng trong trang trí. Chúng tạo ra các phần tử ẩn ngay trước hoặc sau nội dung thật, giúp vẽ vời mà không cần thêm thẻ HTML rác." },
      { type: "code", language: "css", code: `/* Chọn phần tử chẵn */\nli:nth-child(even) { background: #eee; }\n\n/* Pseudo-element: Tạo một chấm đỏ trước các thẻ h2 */\nh2::before {\n  content: "•"; /* Bắt buộc phải có content */\n  color: red;\n  margin-right: 8px;\n}` }
    ]
  },
  "css-specificity-inheritance": {
    title: "Specificity (Độ Ưu Tiên) & Inheritance",
    content: [
      { type: "concept", text: "**Specificity** là hệ thống tính điểm của trình duyệt khi có sự xung đột CSS. Logic tính điểm (ID, Class, Tag): 1 ID = 100 điểm, 1 Class/Pseudo-class = 10 điểm, 1 Tag/Pseudo-element = 1 điểm. Selector nào tổng điểm cao hơn sẽ thắng. **Inheritance (Kế thừa)** là cơ chế mà phần tử con sẽ nhận các thuộc tính như màu chữ, font chữ từ cha mẹ nó, giúp bạn không phải khai báo lại." },
      {
        type: "table", headers: ["Selector", "Tính điểm", "Kết quả"], rows: [
          ["`p`", "0-0-1", "1 điểm"],
          ["`.text`", "0-1-0", "10 điểm"],
          ["`#header .nav li`", "1-1-1", "111 điểm (Rất mạnh)"],
          ["`style=\"color: red\"`", "1-0-0-0", "1000 điểm (Inline Style)"],
          ["`!important`", "Vô cực", "Thắng mọi thứ (Hạn chế dùng)"]
        ]
      },
      { type: "paragraph", text: "Quy tắc vàng: Viết CSS với Specificity THẤP NHẤT có thể (chủ yếu dùng class 10 điểm) để dễ dàng ghi đè (override) sau này." }
    ]
  },
  "css-box-model-advanced": {
    title: "Box Model & Box Sizing Nâng Cao",
    content: [
      { type: "concept", text: "**Sập Lề (Margin Collapse)** và **box-sizing** là 2 khái niệm sát thủ của Box Model. Sập lề xảy ra khi 2 lề dọc (top/bottom) chạm nhau; lề bé hơn sẽ bị lề lớn hơn 'nuốt chửng'. Còn `box-sizing: border-box` là 'bùa hộ mệnh' giúp thay đổi cách tính toán width/height, đảm bảo padding và border không làm khối của bạn bị phình to ra ngoài mong muốn." },
      { type: "code", language: "css", code: `/* Reset huyền thoại: Luôn luôn đặt ở đầu file CSS */\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\n/* Ví dụ Sập Lề */\n.box-1 { margin-bottom: 20px; }\n.box-2 { margin-top: 30px; }\n/* Tổng khoảng cách giữa box-1 và box-2 là 30px, KHÔNG PHẢI 50px! */` }
    ]
  },
  "css-typography-webfonts": {
    title: "Typography & Web Fonts",
    content: [
      { type: "concept", text: "**Web Fonts** cho phép bạn phá vỡ giới hạn các font cơ bản của máy tính (Arial, Times New Roman). Bằng cách sử dụng `@font-face` hoặc Google Fonts, trình duyệt sẽ tự tải font về và hiển thị. Trong Typography, 3 yếu tố quan trọng nhất để tạo sự dễ đọc (readability) là `font-size`, `line-height` (khoảng cách dòng) và `letter-spacing` (khoảng cách chữ)." },
      { type: "code", language: "css", code: `/* Import từ Google Fonts */\n@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');\n\nbody {\n  font-family: 'Inter', sans-serif;\n  line-height: 1.6; /* Dòng cách nhau 1.6 lần cỡ chữ */\n  color: #333;\n  -webkit-font-smoothing: antialiased; /* Giúp chữ nét hơn trên macOS */\n}` }
    ]
  },
  "css-variables": {
    title: "CSS Variables (Custom Properties)",
    content: [
      { type: "concept", text: "**CSS Variables** (Biến CSS) cho phép bạn lưu trữ các giá trị thường dùng (màu sắc, kích cỡ) vào một 'biến' và tái sử dụng ở mọi nơi. Nếu sếp yêu cầu đổi màu chủ đạo từ xanh sang đỏ, bạn chỉ cần sửa ở 1 nơi duy nhất. Logic cốt lõi: Biến tuân theo quy tắc kế thừa của DOM, thường được khai báo ở `:root` (tương đương thẻ `<html>`) để truy cập được ở toàn cục." },
      { type: "code", language: "css", code: `:root {\n  --primary-color: #3b82f6; /* Xanh dương */\n  --spacing-md: 16px;\n}\n\n.btn {\n  /* Lấy giá trị biến ra dùng */\n  background-color: var(--primary-color);\n  padding: var(--spacing-md);\n}\n\n/* Ứng dụng làm Dark Mode cực dễ */\n.dark-theme {\n  --primary-color: #60a5fa; /* Xanh nhạt hơn cho nền tối */\n}` }
    ]
  },

  // ====================================================
  // 3. CSS Bố Cục (Layout)
  // ====================================================
  "css-display": {
    title: "Display: Block, Inline, Inline-block",
    content: [
      { type: "concept", text: "**Display** là thuộc tính cốt tử của dàn trang. Logic: \n- **Block**: Kẻ độc tài. Chiếm toàn bộ chiều ngang, ép ai đằng sau nó xuống dòng (VD: `<div>`, `<p>`).\n- **Inline**: Dòng chảy mềm mại. Chữ dài đến đâu chiếm chỗ đến đó, KHÔNG THỂ set width/height hay lề dọc (VD: `<span>`, `<a>`).\n- **Inline-block**: Đứa con lai. Nằm cùng dòng với người khác (như inline) nhưng cho phép set width/height (như block)." },
      { type: "paragraph", text: "Nếu bạn bực mình vì sao set margin-top cho thẻ `<a>` mà nó không xê dịch, đó là vì nó đang là `inline`. Hãy đổi nó thành `inline-block` hoặc `block`." }
    ]
  },
  "css-flexbox-mastery": {
    title: "Flexbox Toàn Tập",
    content: [
      { type: "concept", text: "**Flexbox** được sinh ra để phân chia khoảng trống và căn chỉnh phần tử theo 1 chiều (1D). Logic Flexbox xoay quanh trục chính (Main Axis) và trục phụ (Cross Axis).\n- Dùng `justify-content` để căn chỉnh trên trục CHÍNH.\n- Dùng `align-items` để căn chỉnh trên trục PHỤ.\n- Dùng `flex-wrap: wrap` để cho phép các item tự rớt dòng khi hết chỗ." },
      { type: "code", language: "css", code: `.flex-container {\n  display: flex;\n  flex-direction: row; /* Trục chính là chiều ngang */\n  flex-wrap: wrap;     /* Rớt dòng khi hết chỗ */\n  \n  justify-content: center; /* Căn giữa theo chiều ngang */\n  align-items: center;     /* Căn giữa theo chiều dọc */\n  gap: 20px;               /* Thay thế cho margin */\n}\n\n.item {\n  /* Tỉ lệ phình to (1), thu nhỏ (1), kích thước cơ sở (200px) */\n  flex: 1 1 200px;\n}` }
    ]
  },
  "css-grid-mastery": {
    title: "CSS Grid Toàn Tập",
    content: [
      { type: "concept", text: "**CSS Grid** là trùm cuối của Layout 2 chiều (Cả dòng và cột). Flexbox rất mạnh nhưng nó khó tạo ra các cấu trúc bàn cờ lưới (Dashboard, Báo chí). CSS Grid giải quyết việc này bằng cách tạo ra các đường Grid Lines ảo." },
      {
        type: "table", headers: ["Thuộc tính (Container)", "Ý nghĩa"], rows: [
          ["`grid-template-columns`", "Xác định số cột và độ rộng (VD: `1fr 1fr 2fr`)."],
          ["`grid-template-rows`", "Xác định số hàng và độ cao."],
          ["`gap`", "Khoảng cách giữa các ô lưới."],
          ["`grid-template-areas`", "Vẽ layout bằng chữ (Visual Layout) cực mạnh."]
        ]
      },
      { type: "code", language: "css", code: `.grid {\n  display: grid;\n  /* Kỹ thuật Responsive không cần Media Query */\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 24px;\n}\n\n/* Kỹ thuật Grid Areas */\n.layout {\n  display: grid;\n  grid-template-areas:\n    "header header header"\n    "sidebar main main"\n    "footer footer footer";\n}\n.header { grid-area: header; }` }
    ]
  },
  "css-position-zindex": {
    title: "Position & Z-Index (Stacking Context)",
    content: [
      { type: "concept", text: "**Position** xé rách một phần tử khỏi quy luật vật lý của web để bạn tự do định vị. \n- `absolute` bay lơ lửng, dò tìm phần tử cha gần nhất có `position` khác `static` làm bến đỗ (mốc tọa độ).\n- Cùng với đó, **Z-Index** quy định việc phần tử nào nằm trên (đè lên) phần tử nào. Logic cốt lõi: Z-index chỉ hoạt động khi bạn ĐÃ set thuộc tính position (như relative, absolute, fixed, sticky)." },
      { type: "paragraph", text: "Cẩn thận với **Stacking Context** (Ngữ cảnh xếp chồng): Nếu phần tử A có z-index là 9999, nằm trong một Container có z-index là 1, thì A vẫn có thể bị đè bởi phần tử B nằm ngoài Container có z-index là 2." }
    ]
  },
  "css-float-clear": {
    title: "Float & Clear (Lịch sử)",
    content: [
      { type: "concept", text: "**Float** ban đầu được thiết kế để làm chữ bọc quanh hình ảnh (giống báo giấy). Nhưng trong 10 năm ròng, các lập trình viên đã lạm dụng nó để dàn trang vì lúc đó chưa có Flexbox. Khi float một phần tử, nó bay sang trái/phải, làm cho phần tử cha bị 'xẹp' chiều cao." },
      { type: "paragraph", text: "Để xử lý sự cố này, người ta đẻ ra 'Clearfix'. Ngày nay, bạn chỉ nên dùng float cho đúng mục đích: ép chữ bọc quanh ảnh, KHÔNG DÙNG ĐỂ LAYOUT." }
    ]
  },

  // ====================================================
  // 4. Trang Trí & Hoạt Ảnh
  // ====================================================
  "css-backgrounds-gradients": {
    title: "Backgrounds & Gradients",
    content: [
      { type: "concept", text: "**Backgrounds** không chỉ là một màu trơn. CSS cho phép bạn chồng vô số lớp nền lên nhau, sử dụng hình ảnh tĩnh, hoặc dải màu (Gradient). Gradients thực chất được trình duyệt hiểu là một 'hình ảnh' được sinh ra bằng toán học." },
      { type: "code", language: "css", code: `.card {\n  /* Lớp 1 (trên cùng): Lớp phủ mờ (Linear Gradient) */\n  /* Lớp 2 (bên dưới): Hình ảnh lấy từ URL, cover toàn bộ */\n  background:\n    linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.8)),\n    url('anh-nen.jpg') center/cover no-repeat;\n}` }
    ]
  },
  "css-shadows-filters": {
    title: "Shadows & Filters",
    content: [
      { type: "concept", text: "**Shadows (Đổ bóng)** tạo độ sâu trường ảnh (3D) cho web. `box-shadow` đổ bóng cho khối hộp, còn `text-shadow` đổ bóng cho từng con chữ. **Filters** là bộ lọc giống Instagram, dùng để chỉnh sửa màu sắc, độ mờ của hình ảnh ngay trên trình duyệt mà không cần Photoshop." },
      {
        type: "table", headers: ["Thuộc Tính", "Cú pháp", "Ví dụ"], rows: [
          ["`box-shadow`", "x y blur spread color", "`box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);`"],
          ["`filter: blur()`", "Làm mờ phần tử", "`filter: blur(5px);`"],
          ["`backdrop-filter`", "Làm mờ phần nền PHÍA SAU (Hiệu ứng kính Glassmorphism)", "`backdrop-filter: blur(10px);`"]
        ]
      }
    ]
  },
  "css-transforms": {
    title: "Transforms (2D, 3D)",
    content: [
      { type: "concept", text: "**Transform** thay đổi hình dạng hình học (dịch chuyển, xoay, lật, thu phóng) của phần tử. Điều kỳ diệu là Transform được xử lý bằng GPU (Card đồ họa) chứ không phải CPU, nên nó cực kỳ mượt mà và không làm ảnh hưởng đến luồng (flow) của các phần tử xung quanh (không gây giật layout)." },
      { type: "code", language: "css", code: `.box:hover {\n  /* Xoay 45 độ, phóng to 1.5 lần, và dịch chuyển ngang 10px */\n  transform: rotate(45deg) scale(1.5) translateX(10px);\n}` }
    ]
  },
  "css-transitions": {
    title: "Transitions (Chuyển đổi trạng thái)",
    content: [
      { type: "concept", text: "**Transition** giúp tạo hiệu ứng chuyển tiếp mượt mà giữa hai trạng thái (ví dụ: từ lúc chưa hover đến lúc đã hover). Thay vì đổi màu đột ngột cái rụp, transition bắt trình duyệt tính toán các khung hình trung gian (tweening). Bạn cần chỉ định: thuộc tính nào bị ảnh hưởng, thời gian bao lâu, và gia tốc chuyển động (timing-function)." },
      { type: "code", language: "css", code: `.btn {\n  background-color: blue;\n  /* Kích hoạt chuyển mượt mà màu nền và sự dịch chuyển (transform) trong 0.3 giây, chậm ở đầu và cuối (ease) */\n  transition: background-color 0.3s ease, transform 0.2s linear;\n}\n\n.btn:hover {\n  background-color: red;\n  transform: translateY(-5px);\n}` }
    ]
  },
  "css-animations": {
    title: "Keyframe Animations",
    content: [
      { type: "concept", text: "**Keyframe Animations** là cấp độ cao nhất của hoạt ảnh. Nếu Transition chỉ đi từ A đến B (2 trạng thái) thì `@keyframes` cho phép bạn lập trình cả một kịch bản với hàng chục trạng thái (0%, 25%, 50%, 100%). Nó tự động chạy khi tải trang mà không cần tương tác chuột." },
      { type: "code", language: "css", code: `/* Khai báo kịch bản hoạt ảnh */\n@keyframes nhap-nhay {\n  0%   { opacity: 1; transform: scale(1); }\n  50%  { opacity: 0.5; transform: scale(1.1); }\n  100% { opacity: 1; transform: scale(1); }\n}\n\n.alert {\n  /* Gắn kịch bản vào phần tử, chạy trong 2 giây, và lặp lại vô hạn */\n  animation: nhap-nhay 2s infinite ease-in-out;\n}` }
    ]
  },

  // ====================================================
  // 5. Responsive & Tối Ưu Hóa
  // ====================================================
  "css-units-viewport": {
    title: "Viewport & Đơn Vị (vw, vh, rem, em)",
    content: [
      { type: "concept", text: "**Đơn vị tương đối** là vũ khí để web tự co giãn. Dùng Pixel (`px`) thì mọi thứ bị kẹt cứng. Logic: \n- **vw / vh**: Phần trăm so với bề rộng / chiều cao của màn hình (Viewport). Rất tốt để làm các hero banner full màn hình.\n- **rem / em**: Dựa trên kích cỡ chữ (font-size). `rem` (Root EM) dựa trên font-size của `<html>` (thường là 16px), còn `em` dựa trên font-size của chính phần tử cha của nó." },
      { type: "paragraph", text: "Ngày nay, lập trình viên giỏi luôn dùng `rem` để khoảng cách (padding, margin) và cỡ chữ co giãn đồng bộ theo cấu hình của trình duyệt (giúp ích cực lớn cho khả năng tiếp cận của người già mắt kém)." }
    ]
  },
  "css-media-queries-advanced": {
    title: "Media Queries Nâng Cao",
    content: [
      { type: "concept", text: "**Media Queries** kiểm tra điều kiện thiết bị để áp dụng CSS. Tư duy hiện đại là **Mobile First** (Viết CSS mặc định cho điện thoại trước, sau đó dùng `min-width` để ghi đè cho tablet và desktop). Tại sao? Vì code cho điện thoại thường đơn giản, trình duyệt điện thoại yếu sẽ đọc code ít hơn, load nhanh hơn." },
      { type: "code", language: "css", code: `/* MOBILE FIRST */\n.sidebar {\n  display: none; /* Giấu sidebar trên điện thoại */\n}\n\n/* TABLET (>= 768px) */\n@media (min-width: 768px) {\n  .sidebar {\n    display: block;\n    width: 250px;\n  }\n}` }
    ]
  },
  "html-responsive-images": {
    title: "Responsive Images (picture, srcset)",
    content: [
      { type: "concept", text: "**Responsive Images** giải quyết bài toán hiệu suất: Bạn không nên bắt một cái điện thoại tải bức ảnh 4K nặng 5MB thiết kế cho Desktop. Bằng cách dùng `srcset` và thẻ `<picture>`, bạn cung cấp cho trình duyệt nhiều phiên bản kích cỡ của ảnh, và để TRÌNH DUYỆT TỰ QUYẾT ĐỊNH tải bức ảnh nào phù hợp với màn hình hiện tại." },
      { type: "code", language: "html", code: `<!-- Dùng <picture> để Art Direction (ảnh dọc cho mobile, ảnh ngang cho desktop) -->\n<picture>\n  <source media="(max-width: 768px)" srcset="anh-doc-cho-mobile.jpg">\n  <img src="anh-ngang-cho-desktop.jpg" alt="Mô tả">\n</picture>\n\n<!-- Dùng srcset để cho trình duyệt tự chọn theo mật độ điểm ảnh (Retina) -->\n<img src="anh-nho.jpg"\n     srcset="anh-nho.jpg 1x, anh-lon.jpg 2x"\n     alt="Ảnh sắc nét trên màn hình Retina">` }
    ]
  }
};

const output = `// ============================================================
//  HTML & CSS Guide — Comprehensive Content Data
// ============================================================

export const navigationData = \${JSON.stringify(navigationData, null, 2)};

export const sections = \${JSON.stringify(sections, null, 2)};
\`;

fs.writeFileSync('src/data/htmlCssContent.js', output, 'utf-8');
console.log('Successfully generated complete htmlCssContent.js');`
