const fs = require('fs');

const concepts = {
  "conditions": "**Câu lệnh điều kiện (if / else / switch)** là cơ chế kiểm soát luồng (control flow) cơ bản nhất, cho phép chương trình **phân nhánh logic** dựa trên tính đúng/sai của một biểu thức. Bản chất của điều kiện là đánh giá một giá trị về Boolean (Truthy/Falsy), từ đó quyết định xem một khối code (block) có được thực thi hay bị bỏ qua.",
  "loops": "**Vòng lặp (Loops)** là cơ chế giúp **thực thi lặp đi lặp lại** một khối code miễn là một điều kiện còn đúng. Bản chất của vòng lặp là tự động hóa các tác vụ có tính chu kỳ, tiết kiệm việc phải viết lại code nhiều lần. Mọi vòng lặp đều cần 3 yếu tố: khởi tạo, điều kiện dừng, và bước nhảy (nếu không sẽ gây vô hạn - infinite loop).",
  "falsy-values": "**Falsy values** là những giá trị đặc biệt trong JS mà khi bị ép kiểu tự động (implicit coercion) trong ngữ cảnh Boolean (như điều kiện `if`, toán tử logic), chúng sẽ chuyển thành `false`. Việc hiểu rõ 8 giá trị Falsy giúp viết các câu lệnh điều kiện ngắn gọn và dự đoán chính xác luồng chạy của chương trình.",
  "closure": "**Closure (Bao đóng)** là hiện tượng một hàm **ghi nhớ và có thể truy cập** được phạm vi biến (scope) nơi nó được tạo ra, ngay cả khi hàm đó được thực thi bên ngoài phạm vi gốc. Bản chất của Closure là sự kết hợp giữa một hàm và **môi trường từ vựng (lexical environment)** của nó, giúp tạo ra các biến private và duy trì trạng thái.",
  "math-number": "**Math & Number Methods** là các công cụ cung cấp sẵn để xử lý tính toán số học. Trong JS, mọi số đều là kiểu Number (dạng dấu phẩy động 64-bit IEEE 754), nên đôi khi sẽ có sai số khi tính toán số thập phân. Đối tượng `Math` cung cấp các hàm toán học (như làm tròn, ngẫu nhiên), còn `Number` chứa các phương thức xử lý cấu trúc số.",
  "map-set": "**Map & Set** là hai cấu trúc dữ liệu kiểu Collection được ES6 giới thiệu để giải quyết các hạn chế của Object và Array. **Map** lưu trữ dữ liệu theo cặp Key-Value nhưng cho phép Key là *bất kỳ kiểu dữ liệu nào* (thay vì chỉ String/Symbol như Object). **Set** là tập hợp các giá trị *duy nhất* (không trùng lặp), rất hữu ích để loại bỏ phần tử trùng trong mảng.",
  "json": "**JSON (JavaScript Object Notation)** là một định dạng văn bản siêu nhẹ dùng để **lưu trữ và trao đổi dữ liệu**. Bản chất JSON là chuỗi (string) được viết tuân theo cú pháp giống hệt Object của JS, giúp dữ liệu có thể dễ dàng truyền tải qua mạng (Network) giữa các ngôn ngữ lập trình khác nhau mà không bị phụ thuộc vào JavaScript.",
  "function-constructor": "**Function Constructor** là cách cổ điển trong JS (trước ES6) để tạo ra một **bản thiết kế (blueprint)** và từ đó khởi tạo nhiều object có chung cấu trúc. Bản chất là một hàm thông thường nhưng được gọi với từ khóa `new`. Khi dùng `new`, JS tự động tạo một object rỗng, gán `this` trỏ vào object đó, và cuối cùng trả về object này.",
  "bom-overview": "**BOM (Browser Object Model)** là mô hình đối tượng trình duyệt, đại diện bởi đối tượng `window`. Nó cung cấp cầu nối (API) để JavaScript giao tiếp và **điều khiển trực tiếp trình duyệt** (như mở tab, lấy kích thước màn hình, hiển thị popup, định tuyến URL). BOM là môi trường chạy (host environment), không thuộc chuẩn cốt lõi của ngôn ngữ JS.",
  "bom-location": "**location** là một đối tượng thuộc BOM chứa toàn bộ thông tin về **URL của trang hiện tại** (như protocol, hostname, pathname, search params). Bản chất của nó vừa để đọc thông tin (lấy URL hiện tại), vừa để ghi (điều hướng người dùng sang trang khác hoặc làm mới trang).",
  "bom-history": "**history** là đối tượng của BOM cho phép tương tác với **lịch sử duyệt web của tab hiện tại**. Bản chất là một danh sách (stack) các URL mà người dùng đã đi qua trong phiên làm việc, cho phép lập trình viên điều khiển trình duyệt tiến (`forward()`) hoặc lùi (`back()`) mà không cần người dùng tự bấm nút của trình duyệt.",
  "bom-navigator": "**navigator** là đối tượng BOM cung cấp **thông tin về trình duyệt và hệ điều hành** của người dùng (như tên trình duyệt, phiên bản, ngôn ngữ, quyền vị trí geolocation). Nó thường được dùng để phát hiện tính năng (feature detection) hoặc thu thập dữ liệu phân tích môi trường của client.",
  "bom-screen": "**screen** là đối tượng BOM chứa thông tin vật lý về **màn hình hiển thị** của thiết bị người dùng (như độ phân giải chiều rộng, chiều cao, độ sâu màu). Nó giúp ứng dụng web biết được không gian tối đa có thể sử dụng, thường phục vụ cho việc tracking hoặc mở các popup với kích thước phù hợp.",
  "web-storage": "**Web Storage (localStorage & sessionStorage)** là cơ chế lưu trữ dữ liệu dạng Key-Value ngay trên trình duyệt người dùng (Client-side). Khác với Cookie, Web Storage có dung lượng lớn hơn (~5MB) và không tự động gửi lên server mỗi lần request. `localStorage` lưu vĩnh viễn, còn `sessionStorage` sẽ bị xóa khi đóng tab.",
  "dom-overview": "**DOM (Document Object Model)** là mô hình đối tượng tài liệu, biến toàn bộ cấu trúc mã HTML tĩnh thành một **cây đối tượng (DOM Tree)** trong bộ nhớ. Bản chất của DOM là một giao diện lập trình (API) do trình duyệt cung cấp, cho phép JS **đọc, thay đổi và tương tác** với giao diện web theo thời gian thực.",
  "dom-get-elements": "**Truy xuất phần tử (Query Elements)** là bước đầu tiên và bắt buộc trước khi muốn thao tác với DOM. Bản chất là yêu cầu trình duyệt tìm kiếm trong DOM Tree để lấy ra **tham chiếu (reference)** trỏ tới các Node HTML cụ thể. Ta có thể tìm bằng ID, Class, Tag, hoặc linh hoạt nhất là dùng CSS Selector (`querySelector`).",
  "dom-attributes": "**Thuộc tính (Attributes)** là các giá trị bổ sung nằm trong thẻ HTML (như `id`, `src`, `href`). Trong DOM, thao tác Attributes bản chất là việc đồng bộ giữa các thuộc tính nguyên thủy của thẻ HTML trên văn bản gốc và các property tương ứng của đối tượng DOM Node trong bộ nhớ của JS.",
  "dom-content": "**Thao tác nội dung (Content)** là việc thay đổi những gì hiển thị bên trong một phần tử HTML. Bản chất là ghi đè hoặc trích xuất văn bản (`textContent`, `innerText`) hoặc mã HTML (`innerHTML`). Việc dùng `innerHTML` rất tiện nhưng tiềm ẩn rủi ro bảo mật XSS (Cross-Site Scripting) nếu nội dung lấy từ người dùng không được kiểm tra.",
  "dom-style-class": "**Style & ClassList** cung cấp cơ chế để JS thay đổi giao diện UI một cách động. Thay vì can thiệp trực tiếp vào từng thuộc tính CSS inline qua `.style` (rất khó bảo trì), cách tối ưu và logic hơn là quản lý giao diện qua các class CSS đã viết sẵn bằng đối tượng `.classList` (thêm, sửa, xóa, bật/tắt class).",
  "dom-manipulation": "**DOM Manipulation (Tạo / Thêm / Xóa Node)** là khả năng cấu trúc lại giao diện HTML ngay trong lúc trang đang chạy. Bản chất quá trình diễn ra qua 3 bước biệt lập: 1. Tạo node mới trong bộ nhớ (`createElement`) -> 2. Thiết lập nội dung/thuộc tính -> 3. Gắn (append/insert) node đó vào một vị trí cụ thể trên DOM Tree để trình duyệt render ra màn hình.",
  "events-overview": "**Sự kiện (Events)** là các hành động hoặc sự cố xảy ra trong hệ thống (như click chuột, gõ phím, tải xong trang). Bản chất của mô hình DOM Events là cơ chế **Lắng nghe và Phản hồi**: Trình duyệt sẽ phát tín hiệu khi event xảy ra, còn JavaScript sẽ 'đăng ký' các hàm (Callback/Listener) để chờ và thực thi ngay khi nhận được tín hiệu đó.",
  "events-handling": "**Gán sự kiện (Event Handling)** là quá trình liên kết một hàm JS với một sự kiện của phần tử DOM. Phương pháp hiện đại và tiêu chuẩn nhất là dùng `addEventListener()`, vì nó tuân thủ triết lý tách biệt hoàn toàn giữa cấu trúc (HTML) và logic (JS), đồng thời cho phép gắn nhiều hàm cho cùng một sự kiện trên một phần tử.",
  "events-object": "**Event Object (Đối tượng sự kiện)** là một đối tượng chứa toàn bộ thông tin chi tiết về sự kiện vừa xảy ra (như tọa độ chuột, phím nào được nhấn, phần tử nào bị tác động). Trình duyệt tự động tạo và truyền đối tượng này (thường đặt tên là `e` hoặc `event`) làm tham số đầu tiên vào hàm xử lý (Event Listener).",
  "events-prevent-default": "**preventDefault()** là phương thức dùng để **ngăn chặn hành vi mặc định** của trình duyệt khi một sự kiện xảy ra. Bản chất là có những thẻ HTML được lập trình sẵn các hành vi tự động (như thẻ `<a>` tự chuyển trang, thẻ `<form>` tự reload trang khi submit). Hàm này cho phép JS chiếm quyền kiểm soát để xử lý logic tùy chỉnh.",
  "events-propagation": "**Event Propagation (Sự lan truyền sự kiện)** là luồng di chuyển của một sự kiện trong DOM Tree. Bản chất khi bạn click vào một phần tử con, sự kiện không chỉ xảy ra ở đó mà còn **sủi bọt (Bubbling)** dội ngược lên tất cả các phần tử cha của nó (đến tận Document). Hiểu Bubbling giúp kiểm soát luồng sự kiện và tránh lỗi click chồng chéo bằng `stopPropagation()`.",
  "events-delegation": "**Event Delegation (Ủy quyền sự kiện)** là một kỹ thuật tối ưu hóa hiệu suất dựa trên tính chất Event Bubbling. Thay vì gắn sự kiện cho hàng trăm phần tử con (tốn bộ nhớ), bản chất của kỹ thuật này là **gắn duy nhất một sự kiện cho phần tử cha**, sau đó dùng `event.target` để xác định chính xác phần tử con nào vừa kích hoạt sự kiện để xử lý."
};

let contentFile = fs.readFileSync('src/data/content.js', 'utf-8');

for (const [key, text] of Object.entries(concepts)) {
    const searchStr = `"${key}": {`;
    const idx = contentFile.indexOf(searchStr);
    if (idx !== -1) {
        const contentArrStart = contentFile.indexOf('content: [', idx);
        if (contentArrStart !== -1) {
            const arrBodyStart = contentFile.indexOf('[', contentArrStart) + 1;
            
            // Check if the first block is a paragraph
            const firstBlockClose = contentFile.indexOf('},', arrBodyStart);
            const firstBlock = contentFile.substring(arrBodyStart, firstBlockClose + 2);
            
            const newBlock = `\n      {
        type: "concept",
        text: "${text}",
      },`;
            
            if (firstBlock.includes('type: "paragraph"')) {
                // Replace the paragraph block
                contentFile = contentFile.substring(0, arrBodyStart) + newBlock + contentFile.substring(firstBlockClose + 2);
            } else {
                // Prepend
                contentFile = contentFile.substring(0, arrBodyStart) + newBlock + contentFile.substring(arrBodyStart);
            }
        }
    }
}

fs.writeFileSync('src/data/content.js', contentFile, 'utf-8');
console.log("Successfully updated content.js");
