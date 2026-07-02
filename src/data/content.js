// ============================================================
//  JS Fundamentals Guide — Content Data
//  Thêm/sửa nội dung tại đây để cập nhật trang web
// ============================================================

export const navigationData = [
  {
    id: "core-fundamentals",
    title: "1. Core Fundamentals",
    icon: "Layers",
    topics: [
      { id: "data-types", title: "Kiểu Dữ Liệu (Data Types)" },
      { id: "type-casting", title: "Ép Kiểu (Type Casting)" },
      { id: "operators", title: "Toán Tử & Khái Niệm Cơ Bản" },
      { id: "conditions", title: "Điều Kiện (if / else / switch)" },
      { id: "loops", title: "Vòng Lặp (for / while / for...of)" },
      { id: "falsy-values", title: "Giá Trị Falsy" },
      { id: "loop-control", title: "Điều Khiển Vòng Lặp" },
    ],
  },
  {
    id: "functions",
    title: "2. Functions",
    icon: "Code2",
    topics: [
      { id: "function-declaration", title: "Function Declaration" },
      { id: "function-expression", title: "Function Expression" },
      { id: "arrow-function", title: "Arrow Function" },
      { id: "function-comparison", title: "Bảng So Sánh Hàm" },
      { id: "closure", title: "Closure (Bao Đóng)" },
    ],
  },
  {
    id: "scope-hoisting",
    title: "3. Scope & Hoisting",
    icon: "GitBranch",
    topics: [
      { id: "scope", title: "Phạm Vi (Scope)" },
      { id: "hoisting", title: "Hoisting" },
      { id: "var-let-const", title: "var vs let vs const" },
    ],
  },
  {
    id: "primitive-structures",
    title: "4. Primitive Structures",
    icon: "Type",
    topics: [
      { id: "string-methods", title: "String Methods" },
      { id: "math-number", title: "Math & Number Methods" },
      { id: "date-time", title: "Date & Time" },
      { id: "timers", title: "Timers (setTimeout / setInterval)" },
    ],
  },
  {
    id: "complex-structures",
    title: "5. Complex Structures",
    icon: "Database",
    topics: [
      { id: "array-basics", title: "Mảng Cơ Bản (Array Basics)" },
      { id: "array-search-sort", title: "Tìm Kiếm & Sắp Xếp" },
      { id: "array-transform", title: "reduce / filter / map" },
      { id: "spread-operator", title: "Spread Operator (...)" },
      { id: "object-basics", title: "Object Cơ Bản" },
      { id: "object-methods", title: "Object Built-in Methods" },
      { id: "map-set", title: "Map & Set" },
      { id: "json", title: "JSON (parse / stringify)" },
    ],
  },
  {
    id: "oop",
    title: "6. OOP (Hướng Đối Tượng)",
    icon: "Boxes",
    topics: [
      { id: "oop-overview", title: "Tổng Quan OOP" },
      { id: "function-constructor", title: "Function Constructor" },
      { id: "prototype", title: "Prototype Chain" },
      { id: "es6-classes", title: "ES6 Classes" },
      { id: "inheritance", title: "Kế Thừa (Inheritance)" },
      { id: "encapsulation", title: "Đóng Gói & Getter/Setter" },
    ],
  },
  {
    id: "bom",
    title: "7. BOM (Browser Object Model)",
    icon: "Globe",
    topics: [
      { id: "bom-overview", title: "Tổng Quan BOM & window" },
      { id: "bom-location", title: "location (Điều Hướng URL)" },
      { id: "bom-history", title: "history (Lịch Sử Duyệt Web)" },
      { id: "bom-navigator", title: "navigator (Thông Tin Trình Duyệt)" },
      { id: "bom-screen", title: "screen (Thông Tin Màn Hình)" },
      { id: "web-storage", title: "localStorage & sessionStorage" },
    ],
  },
  {
    id: "dom",
    title: "8. DOM (Document Object Model)",
    icon: "Layout",
    topics: [
      { id: "dom-overview", title: "Tổng Quan DOM & DOM Tree" },
      { id: "dom-get-elements", title: "Truy Xuất Phần Tử" },
      { id: "dom-attributes", title: "Thao Tác Thuộc Tính (Attributes)" },
      { id: "dom-content", title: "Thao Tác Nội Dung (Content)" },
      { id: "dom-style-class", title: "Style & ClassList" },
      { id: "dom-manipulation", title: "Tạo / Thêm / Xóa Node" },
    ],
  },
  {
    id: "dom-events",
    title: "9. DOM Events",
    icon: "Zap",
    topics: [
      { id: "events-overview", title: "Tổng Quan Events" },
      { id: "events-handling", title: "Cách Gán Sự Kiện" },
      { id: "events-object", title: "Event Object" },
      { id: "events-prevent-default", title: "preventDefault & Form Events" },
      { id: "events-propagation", title: "Event Bubbling & Capturing" },
      { id: "events-delegation", title: "Event Delegation" },
    ],
  },
];

// ============================================================
//  Section Content
// ============================================================

export const sections = {
  // ─────────── CORE FUNDAMENTALS ───────────

  "data-types": {
    id: "data-types",
    title: "Kiểu Dữ Liệu (Data Types)",
    category: "Core Fundamentals",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Kiểu dữ liệu (Data Type)** là sự phân loại mà JS dùng để xác định **cách lưu trữ** và **cách xử lý** một giá trị trong bộ nhớ. **Primitive** (nguyên thủy) — lưu **giá trị** trực tiếp trên Stack, sao chép là độc lập. **Reference** (tham chiếu) — lưu **địa chỉ** trỏ đến vùng nhớ Heap, sao chép chia sẻ cùng dữ liệu.",
      },
      {
        type: "paragraph",
        text: "JavaScript có **8 kiểu dữ liệu** được chia thành 2 nhóm chính:",
      },
      {
        type: "subsection",
        title: "Primitive Data Types (Kiểu nguyên thủy)",
        text: "Là kiểu dữ liệu được lưu trực tiếp trên vùng nhớ **Stack**. Khi gán cho biến khác, JS sẽ tạo ra một **bản sao độc lập**.",
      },
      {
        type: "list",
        items: [
          "**String** — Chuỗi ký tự. Ví dụ: `\"Hello\"`, `'World'`, `` `Template` ``",
          "**Number** — Số (cả số nguyên và số thực). Ví dụ: `42`, `3.14`, `-100`",
          "**Boolean** — Giá trị logic. Chỉ có `true` hoặc `false`",
          "**Undefined** — Biến đã khai báo nhưng chưa gán giá trị",
          "**Null** — Biến được gán có chủ đích là 'rỗng' / 'không có gì'",
          "**BigInt** — Số nguyên cực lớn vượt quá giới hạn của Number. Ví dụ: `9007199254740991n`",
          "**Symbol** — Giá trị duy nhất, thường dùng làm key của Object",
        ],
      },
      {
        type: "subsection",
        title: "Non-Primitive (Reference Type)",
        text: "Là kiểu dữ liệu được lưu trên vùng nhớ **Heap**, biến chỉ giữ địa chỉ tham chiếu. Gồm: **Object**, **Array**, **Function**.",
      },
      {
        type: "note",
        text: "Dùng `typeof` để kiểm tra kiểu dữ liệu. Ví dụ: `typeof 42` → `\"number\"`. Lưu ý: `typeof null` → `\"object\"` (đây là bug lịch sử của JS).",
      },
      {
        type: "code",
        language: "javascript",
        label: "Ví dụ các kiểu dữ liệu",
        code: `// Primitive Types
let name = "Nguyen Van A";      // String
let age = 25;                   // Number
let isStudent = true;           // Boolean
let score;                      // Undefined
let address = null;             // Null
let bigNum = 9007199254740991n; // BigInt
let id = Symbol("unique-id");   // Symbol

// Kiểm tra kiểu
console.log(typeof name);       // "string"
console.log(typeof age);        // "number"
console.log(typeof isStudent);  // "boolean"
console.log(typeof score);      // "undefined"
console.log(typeof null);       // "object" ← bug lịch sử!

// Reference Type
let student = { name: "An", age: 20 };  // Object
let scores = [10, 8, 9];                 // Array`,
      },
    ],
  },

  "type-casting": {
    id: "type-casting",
    title: "Ép Kiểu (Type Casting)",
    category: "Core Fundamentals",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Ép kiểu (Type Casting / Type Coercion)** là quá trình chuyển đổi một giá trị từ kiểu dữ liệu này sang kiểu khác. **Implicit** (ngầm định): JS tự động chuyển đổi khi cần, có thể gây ra kết quả bất ngờ. **Explicit** (tường minh): lập trình viên chủ động gọi hàm chuyển đổi như `Number()`, `String()`, `Boolean()`.",
      },
      {
        type: "paragraph",
        text: "JS có 2 loại ép kiểu: **Implicit** (tự động, ngầm định) và **Explicit** (tường minh, chủ động).",
      },
      {
        type: "table",
        headers: ["Hàm", "Mô tả", "Ví dụ"],
        rows: [
          ["String(value)", "Chuyển sang chuỗi", "String(123) → \"123\""],
          ["Number(value)", "Chuyển sang số", "Number(\"42\") → 42"],
          ["parseInt(value)", "Chuyển sang số nguyên", "parseInt(\"3.9\") → 3"],
          ["parseFloat(value)", "Chuyển sang số thực", "parseFloat(\"3.9\") → 3.9"],
          ["Boolean(value)", "Chuyển sang boolean", "Boolean(0) → false"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Type Casting Examples",
        code: `// Sang String
let num = 42;
console.log(String(num));       // "42"
console.log(num.toString());    // "42"
console.log(\`\${num}\`);         // "42" ← Template literal

// Sang Number
console.log(Number("42"));      // 42
console.log(Number(""));        // 0
console.log(Number("abc"));     // NaN
console.log(parseInt("100px")); // 100 ← đọc số ở đầu chuỗi
console.log(parseFloat("3.14abc")); // 3.14

// Sang Boolean
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean(null));     // false
console.log(Boolean(1));        // true
console.log(Boolean("hello"));  // true

// prompt() luôn trả về String!
let input = prompt("Nhập tuổi:"); // "25" (string)
let inputNum = Number(input);     // 25 (number)`,
      },
    ],
  },

  "operators": {
    id: "operators",
    title: "Toán Tử & Khái Niệm Cơ Bản",
    category: "Core Fundamentals",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Toán tử (Operator)** là ký hiệu dùng để thực hiện phép tính hoặc so sánh trên các giá trị. `==` so sánh **có ép kiểu** (loose equality), `===` so sánh **không ép kiểu** (strict equality). `NaN` là giá trị đặc biệt không bằng chính nó. **Ternary** `?:` là câu lệnh điều kiện viết gọn trên 1 dòng.",
      },
      {
        type: "subsection",
        title: "So sánh: == vs ===",
      },
      {
        type: "table",
        headers: ["Toán Tử", "So sánh", "Ví dụ", "Kết Quả"],
        rows: [
          ["==", "Chỉ so sánh giá trị (có ép kiểu)", "5 == \"5\"", "true"],
          ["===", "So sánh giá trị VÀ kiểu dữ liệu", "5 === \"5\"", "false"],
          ["!=", "Khác giá trị (có ép kiểu)", "5 != \"5\"", "false"],
          ["!==", "Khác giá trị HOẶC kiểu dữ liệu", "5 !== \"5\"", "true"],
        ],
      },
      {
        type: "tip",
        text: "Luôn dùng `===` và `!==` thay vì `==` và `!=` để tránh các bug khó phát hiện do ép kiểu tự động.",
      },
      {
        type: "subsection",
        title: "Toán Tử 3 Ngôi (Ternary Operator)",
      },
      {
        type: "code",
        language: "javascript",
        label: "Ternary Operator",
        code: `// Cú pháp:
// biến = (điều kiện) ? giá_trị_nếu_đúng : giá_trị_nếu_sai

let age = 20;
let status = (age >= 18) ? "Người lớn" : "Trẻ em";
console.log(status); // "Người lớn"

// Lồng nhau (tránh lạm dụng):
let score = 75;
let grade = score >= 90 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "D";
console.log(grade); // "B"`,
      },
      {
        type: "subsection",
        title: "NaN (Not a Number)",
      },
      {
        type: "code",
        language: "javascript",
        label: "NaN",
        code: `// NaN xuất hiện khi phép toán không hợp lệ
console.log("abc" * 2);    // NaN
console.log(Number("xyz")); // NaN

// NaN không bằng chính nó!
console.log(NaN === NaN);  // false ← đặc biệt!

// Dùng isNaN() để kiểm tra
console.log(isNaN(NaN));   // true
console.log(isNaN("abc")); // true
console.log(isNaN(42));    // false

// Cách tốt hơn: Number.isNaN() (không ép kiểu)
console.log(Number.isNaN("abc")); // false ← "abc" không phải NaN
console.log(Number.isNaN(NaN));   // true`,
      },
    ],
  },

  "falsy-values": {
    id: "falsy-values",
    title: "8 Giá Trị Falsy",
    category: "Core Fundamentals",
    badge: { text: "Quan Trọng", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Falsy values** là những giá trị đặc biệt trong JS mà khi bị ép kiểu tự động (implicit coercion) trong ngữ cảnh Boolean (như điều kiện `if`, toán tử logic), chúng sẽ chuyển thành `false`. Việc hiểu rõ 8 giá trị Falsy giúp viết các câu lệnh điều kiện ngắn gọn và dự đoán chính xác luồng chạy của chương trình.",
      },
      {
        type: "table",
        headers: ["Giá Trị Falsy", "Kiểu", "Ghi Chú"],
        rows: [
          ["false", "Boolean", "Giá trị boolean false"],
          ["0", "Number", "Số không"],
          ["-0", "Number", "Số không âm"],
          ["0n", "BigInt", "BigInt không"],
          ["\"\" hoặc '' hoặc ``", "String", "Chuỗi rỗng"],
          ["null", "Null", "Không có giá trị"],
          ["undefined", "Undefined", "Chưa được khởi tạo"],
          ["NaN", "Number", "Not a Number"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Falsy vs Truthy",
        code: `// Tất cả đây đều là falsy:
if (false)     console.log("false");     // không chạy
if (0)         console.log("0");         // không chạy
if ("")        console.log("empty str"); // không chạy
if (null)      console.log("null");      // không chạy
if (undefined) console.log("undefined");// không chạy
if (NaN)       console.log("NaN");      // không chạy

// Mọi thứ còn lại là Truthy:
if (1)         console.log("1 is truthy");     // chạy
if ("0")       console.log('"0" is truthy');   // chạy ← string "0" là truthy!
if ([])        console.log("[] is truthy");    // chạy ← mảng rỗng là truthy!
if ({})        console.log("{} is truthy");    // chạy ← object rỗng là truthy!

// Ứng dụng thực tế:
let username = "";
console.log(username || "Khách"); // "Khách" (vì username là falsy)

let count = 5;
console.log(count && "Có dữ liệu"); // "Có dữ liệu" (vì count là truthy)`,
      },
    ],
  },

  "loop-control": {
    id: "loop-control",
    title: "Điều Khiển Vòng Lặp",
    category: "Core Fundamentals",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "**`break`** và **`continue`** là hai từ khóa dùng để kiểm soát luồng chạy bên trong vòng lặp. `break` dừng và **thoát hoàn toàn** khỏi vòng lặp ngay lập tức. `continue` **bỏ qua** phần còn lại của lần lặp hiện tại và nhảy sang lần lặp tiếp theo. Giúp viết code hiệu quả hơn thay vì kiểm tra điều kiện phức tạp.",
      },
      {
        type: "table",
        headers: ["Từ Khóa", "Tác Dụng", "Dùng Khi"],
        rows: [
          ["break", "Thoát hoàn toàn khỏi vòng lặp", "Khi đã tìm thấy phần tử cần tìm"],
          ["continue", "Bỏ qua vòng lặp hiện tại, nhảy sang bước tiếp theo", "Khi muốn bỏ qua các phần tử không thỏa mãn"],
          ["return", "Thoát khỏi hàm chứa vòng lặp", "Khi vòng lặp nằm trong hàm"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "break và continue",
        code: `// break: Thoát hoàn toàn
for (let i = 1; i <= 10; i++) {
  if (i === 5) break;      // dừng lại tại i=5
  console.log(i);          // in: 1, 2, 3, 4
}

// continue: Bỏ qua vòng lặp hiện tại
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // bỏ qua số chẵn
  console.log(i);             // in: 1, 3, 5, 7, 9
}

// Ứng dụng: Tìm phần tử trong mảng
const students = ["An", "Bình", "Chi", "Dũng"];
let found = false;
for (let i = 0; i < students.length; i++) {
  if (students[i] === "Chi") {
    console.log(\`Tìm thấy "Chi" ở vị trí \${i}\`); // vị trí 2
    found = true;
    break; // không cần duyệt tiếp
  }
}`,
      },
    ],
  },

  // ─────────── FUNCTIONS ───────────

  "function-declaration": {
    id: "function-declaration",
    title: "Function Declaration",
    category: "Functions",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Function Declaration** là cách khai báo hàm trực tiếp với từ khóa `function`. Bản chất: hàm là một **khối code tái sử dụng** nhận đầu vào (parameters), xử lý và trả về kết quả (return). Đặc trưng quan trọng: **Hoisting** — function declaration được nâng lên đầu scope, cho phép gọi hàm trước khi khai báo.",
      },
      {
        type: "paragraph",
        text: "**Function Declaration** là cách khai báo hàm truyền thống và phổ biến nhất. Đặc điểm nổi bật là có **Hoisting** — có thể gọi hàm trước khi khai báo.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Function Declaration",
        code: `// Cú pháp cơ bản
function tinhTong(a, b) {
  return a + b;
}

// Có thể gọi TRƯỚC khi khai báo (Hoisting)
console.log(xinChao("An")); // "Xin chào, An!"

function xinChao(name) {
  return \`Xin chào, \${name}!\`;
}

// Hàm với default parameters (ES6+)
function greet(name = "Khách", greeting = "Xin chào") {
  return \`\${greeting}, \${name}!\`;
}
console.log(greet());           // "Xin chào, Khách!"
console.log(greet("Bình"));     // "Xin chào, Bình!"
console.log(greet("Chi", "Hế lô")); // "Hế lô, Chi!"

// Rest parameters: gom các tham số còn lại thành mảng
function tinhTongTatCa(...numbers) {
  return numbers.reduce((sum, n) => sum + n, 0);
}
console.log(tinhTongTatCa(1, 2, 3, 4, 5)); // 15`,
      },
    ],
  },

  "function-expression": {
    id: "function-expression",
    title: "Function Expression",
    category: "Functions",
    badge: { text: "Phổ Biến", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Function Expression** là hàm được **gán vào biến** như một giá trị. Bản chất: trong JS, hàm là **first-class citizen** — có thể lưu trong biến, truyền làm tham số, trả về từ hàm khác. Khác Function Declaration: **không có Hoisting** — phải khai báo trước khi gọi. **IIFE** (Immediately Invoked Function Expression) là hàm tự gọi người ngay khi tạo ra.",
      },
      {
        type: "paragraph",
        text: "**Function Expression** là hàm được gán vào một biến. Không có Hoisting — phải khai báo trước khi dùng.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Function Expression",
        code: `// Named Function Expression
let tinhTong = function sum(a, b) {
  return a + b;
};

// Anonymous Function Expression (phổ biến hơn)
let nhanDoi = function(x) {
  return x * 2;
};

console.log(tinhTong(3, 4));  // 7
console.log(nhanDoi(5));      // 10

// Gọi TRƯỚC khi khai báo sẽ lỗi!
// console.log(nhanDoi(5)); // ❌ ReferenceError: Cannot access before initialization

// Truyền hàm như một tham số (Higher-Order Function)
function chayHam(fn, value) {
  return fn(value);
}
let triple = function(x) { return x * 3; };
console.log(chayHam(triple, 4)); // 12

// IIFE — Immediately Invoked Function Expression
let ket_qua = (function(a, b) {
  return a + b;
})(10, 20);
console.log(ket_qua); // 30`,
      },
    ],
  },

  "arrow-function": {
    id: "arrow-function",
    title: "Arrow Function",
    category: "Functions",
    badge: { text: "ES6", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Arrow Function** `() => {}` là cú pháp viết hàm ngắn gọn hơn của ES6. Khác biệt bản chất so với function thường: **không có `this` riêng** (không tạo scope mới cho `this`), **không có `arguments`**, **không dùng được với `new`**. `this` bên trong arrow function luôn tham chiếu tới scope bao ngoài — được gọi là **lexical `this`**.",
      },
      {
        type: "paragraph",
        text: "**Arrow Function** (Hàm mũi tên) là cú pháp viết hàm ngắn gọn được giới thiệu trong ES6. Điểm khác biệt quan trọng: **không có `this` riêng** — `this` được kế thừa từ scope bao ngoài.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Arrow Function — Cú pháp đầy đủ và rút gọn",
        code: `// Cú pháp đầy đủ
let tinhTong = (a, b) => {
  let result = a + b;
  return result;
};

// Rút gọn: 1 dòng return → bỏ {} và return
let nhanDoi = (x) => x * 2;

// 1 tham số → bỏ ()
let binh_phuong = x => x * x;

// Không có tham số → giữ ()
let chaoMung = () => "Xin chào!";

console.log(tinhTong(3, 4));   // 7
console.log(nhanDoi(5));       // 10
console.log(binh_phuong(6));   // 36
console.log(chaoMung());       // "Xin chào!"

// Trả về Object literal: dùng () để bọc {}
let taoSinhVien = (name, age) => ({ name, age });
console.log(taoSinhVien("An", 20)); // { name: "An", age: 20 }

// Rất phổ biến với Array Methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);

console.log(doubled); // [2, 4, 6, 8, 10]
console.log(evens);   // [2, 4]
console.log(sum);     // 15`,
      },
      {
        type: "warning",
        text: "Arrow Function **không** có `this` riêng, `arguments`, không thể dùng với `new`, không phù hợp làm Object method khi cần `this`.",
      },
    ],
  },

  "function-comparison": {
    id: "function-comparison",
    title: "Bảng So Sánh Hàm",
    category: "Functions",
    badge: { text: "Reference", color: "gray" },
    content: [
      {
        type: "concept",
        text: "Ba cách khai báo hàm khác nhau ở **thời điểm tạo** (hoisting), **nhận thức về `this`** và **khả năng dùng với `new`**. Hiểu được sự khác biệt này giúp chọn đúng loại hàm cho từng tình huống và tránh lỗi liên quan đến `this` trong OOP và callbacks.",
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "Function Declaration", "Function Expression", "Arrow Function"],
        rows: [
          ["Hoisting", "✅ Có", "❌ Không", "❌ Không"],
          ["Tên hàm", "Bắt buộc có", "Có hoặc không", "Thường không có"],
          ["Có `this` riêng", "✅ Có", "✅ Có", "❌ Không (kế thừa)"],
          ["Dùng với `new`", "✅ Có", "✅ Có", "❌ Không"],
          ["Cú pháp ngắn gọn", "❌ Không", "❌ Không", "✅ Có"],
          ["Có `arguments`", "✅ Có", "✅ Có", "❌ Không"],
          ["Dùng làm method", "✅ Tốt", "✅ Tốt", "⚠️ Hạn chế"],
          ["Dùng làm callback", "✅ Được", "✅ Tốt", "✅ Tốt nhất"],
        ],
      },
      {
        type: "tip",
        text: "Quy tắc thực tế: Dùng **Arrow Function** cho callbacks và code ngắn. Dùng **Function Declaration** cho hàm chính, có thể tận dụng hoisting. Dùng **Function Expression** khi cần điều kiện linh hoạt.",
      },
    ],
  },

  // ─────────── SCOPE & HOISTING ───────────

  "scope": {
    id: "scope",
    title: "Phạm Vi (Scope)",
    category: "Scope & Hoisting",
    badge: { text: "Quan Trọng", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Scope** (Phạm vi) là quy tắc xác định **biến nào có thể nhìn thấy và truy cập từ đâu** trong chương trình. JS dùng cơ chế **Scope Chain**: khi tìm biến, JS tìm từ scope hiện tại ra ngoài dần cho đến Global. Scope con có thể nhìn thấy scope cha, nhưng không ngược lại.",
      },
      {
        type: "paragraph",
        text: "**Scope** (Phạm vi) xác định nơi một biến có thể được truy cập trong code. JS có 3 loại scope chính.",
      },
      {
        type: "table",
        headers: ["Loại Scope", "Phạm Vi", "Tạo Bởi"],
        rows: [
          ["Global Scope", "Toàn bộ chương trình", "Khai báo ngoài mọi block/function"],
          ["Function Scope", "Bên trong hàm đó", "Khai báo bên trong function"],
          ["Block Scope", "Bên trong khối {}", "let/const trong if, for, while..."],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Scope Example",
        code: `// Global Scope
let globalVar = "Tôi là biến toàn cục";

function myFunction() {
  // Function Scope
  let funcVar = "Tôi thuộc về hàm này";

  if (true) {
    // Block Scope
    let blockVar = "Tôi chỉ tồn tại trong block này";
    var varInBlock = "var không có block scope!";

    console.log(globalVar);  // ✅ Truy cập được (scope con nhìn thấy scope cha)
    console.log(funcVar);    // ✅ Truy cập được
    console.log(blockVar);   // ✅ Truy cập được
  }

  // console.log(blockVar); // ❌ ReferenceError (blockVar đã kết thúc)
  console.log(varInBlock);   // ✅ var bỏ qua block scope!
}

myFunction();
// console.log(funcVar); // ❌ ReferenceError (ngoài scope của hàm)

// Scope Chain: JS tìm biến từ trong ra ngoài
let x = "global";
function outer() {
  let x = "outer";
  function inner() {
    // let x = "inner"; // nếu có thì dùng x này
    console.log(x); // "outer" ← tìm theo scope chain
  }
  inner();
}
outer();`,
      },
    ],
  },

  "hoisting": {
    id: "hoisting",
    title: "Hoisting",
    category: "Scope & Hoisting",
    badge: { text: "Quan Trọng", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Hoisting** là cơ chế mà JS Engine **nâng khai báo** (declaration) của biến và hàm lên đầu scope của chúng **trước khi thực thi code**. Quan trọng: chỉ **khai báo** được nâng lên, **giá trị** vẫn giữ nguyên vị trí. `function declaration` được hoisted hoàn toàn. `var` được hoisted lên nhưng khởi tạo là `undefined`. `let`/`const` được hoisted nhưng nằm trong **TDZ** — truy cập sẽ lỗi.",
      },
      {
        type: "paragraph",
        text: "**Hoisting** là cơ chế của JS Engine: trước khi chạy code, JS 'kéo' (hoist) phần **khai báo** của biến và hàm lên đầu phạm vi hiện tại.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Hoisting với Function và var",
        code: `// ✅ Function Declaration được hoisted hoàn toàn
console.log(sayHello()); // "Hello!" — gọi trước khai báo vẫn OK

function sayHello() {
  return "Hello!";
}

// ⚠️ var được hoisted nhưng chỉ khai báo, chưa có giá trị
console.log(myVar); // undefined (không lỗi nhưng không có giá trị)
var myVar = "giá trị";
console.log(myVar); // "giá trị"

// Tương đương với:
// var myVar; ← JS kéo khai báo lên đây
// console.log(myVar); // undefined
// myVar = "giá trị"; ← phần gán giá trị giữ nguyên vị trí

// ❌ let/const KHÔNG được sử dụng trước khi khai báo
// console.log(myLet); // ReferenceError: Cannot access before initialization
let myLet = "let value";`,
      },
    ],
  },

  "var-let-const": {
    id: "var-let-const",
    title: "var vs let vs const",
    category: "Scope & Hoisting",
    badge: { text: "Reference", color: "gray" },
    content: [
      {
        type: "concept",
        text: "**`var`**, **`let`**, **`const`** là 3 từ khóa khai báo biến trong JS với hành vi hoàn toàn khác nhau. `var` thuộc thế hệ cũ (ES5) có Function Scope và nhiều điểm bất ngờ. `let` và `const` (ES6) có **Block Scope** chặt chẽ hơn. `const` không cho phép **gán lại** (rebind) nhưng vẫn có thể **thay đổi nội dung** của object/array.",
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "var", "let", "const"],
        rows: [
          ["Phạm vi (Scope)", "Function Scope", "Block Scope", "Block Scope"],
          ["Hoisting", "Có (undefined)", "Có (TDZ - lỗi)", "Có (TDZ - lỗi)"],
          ["Temporal Dead Zone", "❌ Không có", "✅ Có", "✅ Có"],
          ["Khai báo lại cùng scope", "✅ Được", "❌ Không được", "❌ Không được"],
          ["Reassign (gán lại)", "✅ Được", "✅ Được", "❌ Không được"],
          ["Khởi tạo bắt buộc", "❌ Không cần", "❌ Không cần", "✅ Bắt buộc"],
        ],
      },
      {
        type: "note",
        text: "**Temporal Dead Zone (TDZ):** Khoảng thời gian từ khi block bắt đầu đến khi dòng khai báo `let`/`const` được thực thi. Trong TDZ, biến đã được 'biết đến' nhưng không thể truy cập.",
      },
      {
        type: "tip",
        text: "**Quy tắc vàng:** Mặc định dùng `const`. Chỉ dùng `let` khi biến cần thay đổi. Tránh dùng `var` trong code hiện đại.",
      },
      {
        type: "code",
        language: "javascript",
        label: "const với Object và Array",
        code: `// const NGĂN gán lại biến, nhưng KHÔNG ngăn thay đổi bên trong
const student = { name: "An", age: 20 };
student.age = 21;         // ✅ Được — thay đổi thuộc tính
student.city = "HCM";     // ✅ Được — thêm thuộc tính
// student = { name: "Bình" }; // ❌ TypeError — không thể gán lại

const scores = [10, 8, 9];
scores.push(7);            // ✅ Được — thêm phần tử
scores[0] = 5;             // ✅ Được — sửa phần tử
// scores = [1, 2, 3];     // ❌ TypeError — không thể gán lại

// Để thực sự "đóng băng" object, dùng Object.freeze()
const config = Object.freeze({ theme: "dark", lang: "vi" });
config.theme = "light"; // ❌ Bị bỏ qua trong strict mode`,
      },
    ],
  },

  // ─────────── STRING METHODS ───────────

  "string-methods": {
    id: "string-methods",
    title: "String Methods",
    category: "Primitive Structures",
    badge: { text: "Reference", color: "gray" },
    content: [
      {
        type: "concept",
        text: "**String** trong JS là kiểu dữ liệu **bất biến (immutable)** — không thể thay đổi cấu trúc gốc sau khi tạo. Mọi **string method đều trả về chuỗi mới** thay vì sửa chuỗi gốc. String có `length` property và mỗi ký tự được đánh chỉ số từ 0 (có thể truy cập qua `str[index]` hoặc `str.charAt(index)`).",
      },
      {
        type: "paragraph",
        text: "JavaScript cung cấp rất nhiều phương thức tích hợp sẵn để xử lý chuỗi. Tất cả String Methods đều **không thay đổi chuỗi gốc** mà trả về chuỗi mới.",
      },
      {
        type: "table",
        headers: ["Method", "Mô Tả", "Ví Dụ"],
        rows: [
          ["length", "Độ dài chuỗi (đếm từ 1)", "\"hello\".length → 5"],
          ["slice(start, end)", "Cắt chuỗi, hỗ trợ index âm", "\"hello\".slice(1,3) → \"el\""],
          ["substring(start, end)", "Cắt chuỗi, tự đảo nếu start>end", "\"hello\".substring(3,1) → \"el\""],
          ["toUpperCase()", "Chuyển thành viết HOA", "\"hi\".toUpperCase() → \"HI\""],
          ["toLowerCase()", "Chuyển thành viết thường", "\"HI\".toLowerCase() → \"hi\""],
          ["trim()", "Xóa khoảng trắng 2 đầu", "\"  hi  \".trim() → \"hi\""],
          ["trimStart() / trimEnd()", "Xóa khoảng trắng 1 đầu", "\"  hi  \".trimStart() → \"hi  \""],
          ["indexOf(str)", "Vị trí xuất hiện đầu tiên (-1 nếu không có)", "\"hello\".indexOf(\"l\") → 2"],
          ["lastIndexOf(str)", "Vị trí xuất hiện cuối cùng", "\"hello\".lastIndexOf(\"l\") → 3"],
          ["includes(str)", "Kiểm tra có chứa không (true/false)", "\"hello\".includes(\"ell\") → true"],
          ["startsWith(str)", "Kiểm tra bắt đầu bằng", "\"hello\".startsWith(\"he\") → true"],
          ["endsWith(str)", "Kiểm tra kết thúc bằng", "\"hello\".endsWith(\"lo\") → true"],
          ["replace(old, new)", "Thay thế lần đầu tiên", "\"aaa\".replace(\"a\",\"b\") → \"baa\""],
          ["replace(/old/g, new)", "Thay thế tất cả", "\"aaa\".replace(/a/g,\"b\") → \"bbb\""],
          ["split(sep)", "Tách thành mảng", "\"a,b,c\".split(\",\") → [\"a\",\"b\",\"c\"]"],
          ["charAt(index)", "Ký tự tại vị trí index", "\"hello\".charAt(1) → \"e\""],
          ["concat(str1, str2)", "Nối chuỗi", "\"hi\".concat(\" \", \"there\") → \"hi there\""],
          ["repeat(n)", "Lặp lại n lần", "\"ha\".repeat(3) → \"hahaha\""],
          ["padStart(len, char)", "Thêm ký tự vào đầu", "\"5\".padStart(3,\"0\") → \"005\""],
          ["padEnd(len, char)", "Thêm ký tự vào cuối", "\"5\".padEnd(3,\"0\") → \"500\""],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "String Methods Examples",
        code: `const str = "  JavaScript is Awesome!  ";

// Xử lý khoảng trắng và case
console.log(str.trim());          // "JavaScript is Awesome!"
console.log(str.trim().toLowerCase()); // "javascript is awesome!"
console.log(str.trim().toUpperCase()); // "JAVASCRIPT IS AWESOME!"

// Tìm kiếm
const s = "JavaScript is great, JavaScript is fun";
console.log(s.indexOf("JavaScript"));     // 0
console.log(s.lastIndexOf("JavaScript")); // 21
console.log(s.includes("great"));         // true

// Cắt chuỗi
console.log("Hello World".slice(0, 5));   // "Hello"
console.log("Hello World".slice(-5));     // "World" ← index âm
console.log("Hello World".slice(6));      // "World"

// Tách chuỗi
const csv = "An,Bình,Chi,Dũng";
const names = csv.split(",");
console.log(names);           // ["An", "Bình", "Chi", "Dũng"]
console.log(names.length);    // 4

// Thay thế
let text = "I like cats, cats are cool";
console.log(text.replace("cats", "dogs"));    // "I like dogs, cats are cool"
console.log(text.replace(/cats/g, "dogs"));   // "I like dogs, dogs are cool"

// Padding
console.log("5".padStart(4, "0")); // "0005" ← định dạng số
console.log("5".padEnd(4, "0"));   // "5000"`,
      },
    ],
  },

  "date-time": {
    id: "date-time",
    title: "Date & Time",
    category: "Primitive Structures",
    badge: { text: "Hữu Ích", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**`Date`** là đối tượng tích hợp sẵn của JS dùng để biểu diễn một **thời điểm cụ thể** (ngày, giờ, phút, giây). Bên trong, Date lưu trữ dữ liệu dưới dạng **timestamp** — số mili giây từ **Unix Epoch** (00:00:00 ngày 1/1/1970 UTC). `Date.now()` trả về timestamp hiện tại và là cách nhanh nhất để đo thời gian thực thi code.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Tạo và Đọc Date",
        code: `// Tạo Date object
const now = new Date();           // Thời điểm hiện tại
const d1 = new Date(2024, 0, 15); // 15 tháng 1 (tháng 0-indexed!) năm 2024
const d2 = new Date("2024-01-15T10:30:00"); // từ chuỗi ISO
const d3 = new Date(1705305600000);          // từ timestamp (ms)

// ──── Getter Methods ────
console.log(now.getFullYear());   // 2024 (năm 4 chữ số)
console.log(now.getMonth() + 1);  // Tháng (0-11, +1 để ra tháng thực)
console.log(now.getDate());       // Ngày trong tháng (1-31)
console.log(now.getDay());        // Thứ trong tuần (0=CN, 1=T2,...6=T7)
console.log(now.getHours());      // Giờ (0-23)
console.log(now.getMinutes());    // Phút (0-59)
console.log(now.getSeconds());    // Giây (0-59)
console.log(now.getMilliseconds()); // Mili giây (0-999)
console.log(now.getTime());       // Timestamp (ms từ 1/1/1970)

// ──── Setter Methods ────
const myDate = new Date();
myDate.setFullYear(2025);
myDate.setMonth(5);    // Tháng 6 (0-indexed)
myDate.setDate(20);
myDate.setHours(10);
myDate.setMinutes(30);

// ──── Định dạng xuất ────
console.log(now.toLocaleDateString("vi-VN")); // "26/6/2024"
console.log(now.toLocaleTimeString("vi-VN")); // "10:30:00 SA"
console.log(now.toLocaleString("vi-VN"));     // "26/6/2024, 10:30:00 SA"
console.log(now.toISOString());               // "2024-06-26T03:30:00.000Z"

// ──── Tính toán khoảng cách ────
const birthday = new Date("2000-05-15");
const today = new Date();
const diffMs = today - birthday;
const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
console.log(\`Đã sống \${diffDays} ngày\`);`,
      },
    ],
  },

  "timers": {
    id: "timers",
    title: "Timers (setTimeout / setInterval)",
    category: "Primitive Structures",
    badge: { text: "Async", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**`setTimeout`** và **`setInterval`** là Web APIs (không phải JS thuần) cho phép thực thi code **bất đồng bộ (asynchronous)** sau một khoảng thời gian. JS là **single-threaded** nên không thực sự dừng — nó đặt callback vào hàng đợi (Event Queue) và chạy sau khi Call Stack rỗng. Cả hai đều trả về ID để có thể hủy bằng `clearTimeout`/`clearInterval`.",
      },
      {
        type: "table",
        headers: ["Hàm", "Mô Tả", "Hủy Bằng"],
        rows: [
          ["setTimeout(fn, ms)", "Chạy hàm 1 lần sau ms mili giây", "clearTimeout(id)"],
          ["setInterval(fn, ms)", "Chạy hàm lặp lại mỗi ms mili giây", "clearInterval(id)"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "setTimeout và setInterval",
        code: `// ──── setTimeout: chạy 1 lần ────
const timeoutId = setTimeout(() => {
  console.log("Chạy sau 2 giây!");
}, 2000);

// Hủy timeout trước khi kích hoạt
clearTimeout(timeoutId);

// ──── setInterval: chạy lặp lại ────
let count = 0;
const intervalId = setInterval(() => {
  count++;
  console.log(\`Đếm: \${count}\`);
  
  // Tự hủy sau 5 lần
  if (count >= 5) {
    clearInterval(intervalId);
    console.log("Đã dừng!");
  }
}, 1000);

// ──── Ví dụ thực tế: Đồng hồ số ────
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("vi-VN");
  document.getElementById("clock").textContent = time;
}

updateClock(); // Gọi ngay lập tức lần đầu
const clockInterval = setInterval(updateClock, 1000); // Cập nhật mỗi giây

// ──── Truyền tham số ────
function sayMessage(message, name) {
  console.log(\`\${message}, \${name}!\`);
}
setTimeout(sayMessage, 1000, "Xin chào", "An"); // "Xin chào, An!" sau 1s`,
      },
      {
        type: "warning",
        text: "JS là **single-threaded**. `setTimeout(fn, 0)` không chạy ngay lập tức — nó đưa hàm vào hàng đợi và chạy sau khi code đồng bộ hiện tại kết thúc.",
      },
    ],
  },

  // ─────────── COMPLEX STRUCTURES ───────────

  "array-basics": {
    id: "array-basics",
    title: "Mảng Cơ Bản (Array Basics)",
    category: "Complex Structures",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Array (Mảng)** là cấu trúc dữ liệu dùng để lưu trữ **danh sách các giá trị có thứ tự** (ordered). Mỗi phần tử có một **chỉ số (index)** bắt đầu từ 0. Array trong JS là **dynamic** (có thể thay đổi kích thước) và **mixed type** (có thể chứa nhiều kiểu dữ liệu). Quan trọng: cần phân biệt method **biến đổi mảng gốc** (mutate) và method **tạo mảng mới** để tránh lỗi không mong muốn.",
      },
      {
        type: "table",
        headers: ["Method", "Tác Động Mảng Gốc", "Mô Tả", "Return"],
        rows: [
          ["push(...items)", "✅ Có thay đổi", "Thêm vào CUỐI mảng", "Độ dài mới"],
          ["pop()", "✅ Có thay đổi", "Xóa phần tử CUỐI", "Phần tử bị xóa"],
          ["unshift(...items)", "✅ Có thay đổi", "Thêm vào ĐẦU mảng", "Độ dài mới"],
          ["shift()", "✅ Có thay đổi", "Xóa phần tử ĐẦU", "Phần tử bị xóa"],
          ["splice(start, del, ...items)", "✅ Có thay đổi", "Thêm/xóa/thay thế phần tử", "Mảng phần tử bị xóa"],
          ["concat(...arrays)", "❌ Không thay đổi", "Nối mảng, tạo mảng mới", "Mảng mới"],
          ["slice(start, end)", "❌ Không thay đổi", "Cắt mảng, tạo bản sao", "Mảng mới"],
          ["join(separator)", "❌ Không thay đổi", "Nối phần tử thành chuỗi", "String"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Array Methods — Thêm/Xóa",
        code: `let fruits = ["táo", "chuối", "cam"];

// push & pop (cuối mảng)
fruits.push("xoài");             // ["táo", "chuối", "cam", "xoài"]
let lastFruit = fruits.pop();    // "xoài", mảng: ["táo", "chuối", "cam"]

// unshift & shift (đầu mảng)
fruits.unshift("nho");           // ["nho", "táo", "chuối", "cam"]
let firstFruit = fruits.shift(); // "nho", mảng: ["táo", "chuối", "cam"]

// ──── splice ────
let arr = [1, 2, 3, 4, 5];

// Xóa 2 phần tử từ index 1
arr.splice(1, 2);               // arr = [1, 4, 5]

// Chèn phần tử vào index 1
arr.splice(1, 0, 10, 20);       // arr = [1, 10, 20, 4, 5]

// Thay thế: xóa 1 và chèn 2 từ index 2
arr.splice(2, 1, 99, 88);       // arr = [1, 10, 99, 88, 4, 5]

// ──── concat & slice ────
const a = [1, 2, 3];
const b = [4, 5, 6];
const combined = a.concat(b);         // [1, 2, 3, 4, 5, 6]
const copy = a.slice();               // [1, 2, 3] — bản sao hoàn toàn
const part = a.slice(1, 3);           // [2, 3]`,
      },
    ],
  },

  "array-search-sort": {
    id: "array-search-sort",
    title: "Tìm Kiếm & Sắp Xếp Array",
    category: "Complex Structures",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "JS cung cấp các method tìm kiếm trên array theo cách khác nhau. `find()` trả về **phần tử đầu tiên** thỏa điều kiện. `some()` kiểm tra có **ít nhất một** phần tử thỏa. `every()` kiểm tra **tất cả** phần tử thỏa. `sort()` mặc định sắp xếp theo **chuỗi Unicode**, không phải số — vì vậy **luôn phải truyền compare function** khi sắp xếp số.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Tìm kiếm trong mảng",
        code: `const nums = [3, 1, 4, 1, 5, 9, 2, 6];
const words = ["banana", "apple", "cherry", "apple"];

// ──── Tìm kiếm ────
console.log(nums.includes(5));         // true
console.log(nums.indexOf(1));          // 1 (lần đầu)
console.log(nums.lastIndexOf(1));      // 3 (lần cuối)
console.log(nums.indexOf(99));         // -1 (không tìm thấy)

// find: trả về phần tử đầu tiên thỏa mãn
const found = nums.find(n => n > 4);
console.log(found);                    // 5

// findIndex: trả về index đầu tiên thỏa mãn
const foundIdx = nums.findIndex(n => n > 4);
console.log(foundIdx);                 // 4

// some: kiểm tra có ít nhất 1 phần tử thỏa mãn
console.log(nums.some(n => n > 8));    // true

// every: kiểm tra tất cả đều thỏa mãn
console.log(nums.every(n => n > 0));   // true
console.log(nums.every(n => n > 3));   // false

// ──── Sắp xếp ────
// sort() mặc định so sánh theo unicode (chuỗi)
const letters = ["c", "a", "b"];
letters.sort();                         // ["a", "b", "c"]

// Với số, PHẢI truyền compare function
const numbers = [10, 2, 30, 4];
numbers.sort();               // [10, 2, 30, 4] → sai! (sort theo chuỗi)
numbers.sort((a, b) => a - b); // [2, 4, 10, 30] ← tăng dần
numbers.sort((a, b) => b - a); // [30, 10, 4, 2] ← giảm dần

// reverse
const arr = [1, 2, 3, 4, 5];
arr.reverse();                          // [5, 4, 3, 2, 1] — thay đổi gốc!

// Không ảnh hưởng gốc:
const reversed = [...arr].reverse();`,
      },
    ],
  },

  "array-transform": {
    id: "array-transform",
    title: "reduce / filter / map",
    category: "Complex Structures",
    badge: { text: "Core", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**`map`**, **`filter`**, **`reduce`** là ba **Higher-Order Functions** quan trọng nhất của Array. `map` biến đổi từng phần tử và trả về **mảng mới cùng độ dài**. `filter` lọc và trả về **mảng mới chỉ gồm phần tử thỏa điều kiện**. `reduce` thu gọn toàn bộ mảng xuống **một giá trị duy nhất** (số, chuỗi, object, mảng). Tất cả đều **không sửa mảng gốc**.",
      },
      {
        type: "table",
        headers: ["Method", "Trả Về", "Mục Đích"],
        rows: [
          ["map(fn)", "Mảng mới (cùng số phần tử)", "Biến đổi từng phần tử"],
          ["filter(fn)", "Mảng mới (ít phần tử hơn)", "Lọc phần tử thỏa điều kiện"],
          ["reduce(fn, init)", "Một giá trị duy nhất", "Tính toán tổng hợp"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "map, filter, reduce",
        code: `const students = [
  { name: "An",   score: 85, age: 20 },
  { name: "Bình", score: 92, age: 22 },
  { name: "Chi",  score: 73, age: 21 },
  { name: "Dũng", score: 65, age: 20 },
  { name: "Emi",  score: 88, age: 23 },
];

// ──── map: biến đổi từng phần tử ────
const names = students.map(s => s.name);
console.log(names); // ["An", "Bình", "Chi", "Dũng", "Emi"]

const withGrade = students.map(s => ({
  ...s,
  grade: s.score >= 90 ? "A" : s.score >= 80 ? "B" : s.score >= 70 ? "C" : "D"
}));

// ──── filter: lọc phần tử ────
const passing = students.filter(s => s.score >= 80);
console.log(passing.map(s => s.name)); // ["An", "Bình", "Emi"]

const age20 = students.filter(s => s.age === 20);
console.log(age20.map(s => s.name));   // ["An", "Dũng"]

// ──── reduce: tính toán tổng hợp ────
// Tính tổng điểm
const totalScore = students.reduce((acc, s) => acc + s.score, 0);
console.log(totalScore); // 403

// Tính điểm trung bình
const avgScore = totalScore / students.length;
console.log(avgScore.toFixed(2)); // "80.60"

// Nhóm theo tuổi
const groupedByAge = students.reduce((acc, s) => {
  if (!acc[s.age]) acc[s.age] = [];
  acc[s.age].push(s.name);
  return acc;
}, {});
console.log(groupedByAge);
// { 20: ["An", "Dũng"], 22: ["Bình"], 21: ["Chi"], 23: ["Emi"] }

// ──── Kết hợp nhiều method ────
const topStudentNames = students
  .filter(s => s.score >= 80)           // lọc học sinh giỏi
  .sort((a, b) => b.score - a.score)    // sắp xếp điểm giảm dần
  .map(s => \`\${s.name}: \${s.score}\`); // lấy tên và điểm

console.log(topStudentNames); // ["Bình: 92", "Emi: 88", "An: 85"]`,
      },
    ],
  },

  "spread-operator": {
    id: "spread-operator",
    title: "Spread Operator (...)",
    category: "Complex Structures",
    badge: { text: "ES6", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Spread Operator `...`** trải các phần tử của một iterable (mảng, chuỗi, object) ra thành các phần tử riêng lẻ. **Rest Parameters `...args`** là mặt đối lập: góm nhiều phần tử lại thành một mảng. **Destructuring** là cú pháp trích xuất giá trị từ array/object vào biến một cách ngắn gọn. Ba cú pháp này thường đi cùng nhau trong code ES6+ hiện đại.",
      },
      {
        type: "paragraph",
        text: "**Spread Operator** (`...`) là một cú pháp mạnh mẽ trong ES6, cho phép 'trải' (spread) các phần tử của một iterable ra.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Spread Operator — Các cách dùng",
        code: `// ──── 1. Clone mảng (tạo bản sao) ────
const original = [1, 2, 3];
const copy = [...original];    // bản sao ở vùng nhớ mới
copy.push(4);
console.log(original);         // [1, 2, 3] — không bị ảnh hưởng
console.log(copy);             // [1, 2, 3, 4]

// ──── 2. Gộp mảng ────
const a = [1, 2, 3];
const b = [4, 5, 6];
const merged = [...a, ...b];            // [1, 2, 3, 4, 5, 6]
const withExtra = [0, ...a, ...b, 7];   // [0, 1, 2, 3, 4, 5, 6, 7]

// ──── 3. Truyền mảng như đối số ────
const nums = [3, 1, 4, 1, 5, 9];
console.log(Math.max(...nums));  // 9 — tương đương Math.max(3,1,4,1,5,9)
console.log(Math.min(...nums));  // 1

// ──── 4. Chuyển string thành mảng ────
const letters = [..."hello"];
console.log(letters);  // ["h", "e", "l", "l", "o"]

// ──── 5. Clone và merge Object ────
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const merged_obj = { ...obj1, ...obj2 };   // { a:1, b:2, c:3, d:4 }

// Override thuộc tính (sau cùng thắng)
const updated = { ...obj1, b: 99, e: 5 }; // { a:1, b:99, e:5 }

// ──── 6. Destructuring với Rest ────
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first);  // 1
console.log(second); // 2
console.log(rest);   // [3, 4, 5]

const { name, ...others } = { name: "An", age: 20, city: "HCM" };
console.log(name);   // "An"
console.log(others); // { age: 20, city: "HCM" }`,
      },
    ],
  },

  "object-basics": {
    id: "object-basics",
    title: "Object Cơ Bản",
    category: "Complex Structures",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Object** là cấu trúc dữ liệu lưu trữ dữ liệu theo cặp **key-value** (thuộc tính và giá trị). Key là chuỗi (hoặc Symbol), value là bất kỳ kiểu nào. Object là **reference type** — khi gán hay truyền tham số, JS chỉ sao chép địa chỉ, không sao chép dữ liệu. `this` trong method của object tham chiếu tới chính object đó.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Tạo và Thao Tác với Object",
        code: `// ──── 1. Tạo Object (Literal Syntax) ────
const student = {
  name: "Nguyen Van An",
  age: 20,
  isStudent: true,
  address: {                    // Object lồng nhau
    city: "Ho Chi Minh",
    district: "Quan 1"
  },
  // Phương thức (Method)
  showInfo() {
    return \`\${this.name}, \${this.age} tuổi\`;
  },
  greet: function() {           // Function expression
    return \`Xin chào, tôi là \${this.name}\`;
  }
};

// ──── 2. Truy cập ────
// Dot Notation
console.log(student.name);              // "Nguyen Van An"
console.log(student.address.city);      // "Ho Chi Minh"

// Bracket Notation — dùng khi key là biến hoặc có ký tự đặc biệt
console.log(student["name"]);           // "Nguyen Van An"
let key = "age";
console.log(student[key]);              // 20 ← rất linh hoạt!

// Gọi method
console.log(student.showInfo());        // "Nguyen Van An, 20 tuổi"

// ──── 3. Thêm / Sửa / Xóa ────
student.email = "an@example.com";  // Thêm thuộc tính mới
student.age = 21;                   // Sửa thuộc tính
delete student.isStudent;           // Xóa thuộc tính

// ──── 4. Destructuring ────
const { name, age, address: { city } } = student;
console.log(name, age, city); // "Nguyen Van An" 21 "Ho Chi Minh"

// Với alias và default value
const { name: fullName, score = 0 } = student;
console.log(fullName);  // "Nguyen Van An"
console.log(score);     // 0 (default, vì student không có score)

// ──── 5. Shorthand Property ────
const myName = "An";
const myAge = 25;
const person = { myName, myAge }; // = { myName: myName, myAge: myAge }`,
      },
    ],
  },

  "object-methods": {
    id: "object-methods",
    title: "Object Built-in Methods",
    category: "Complex Structures",
    badge: { text: "Reference", color: "gray" },
    content: [
      {
        type: "concept",
        text: "**`Object`** là constructor tích hợp sẵn của JS với nhiều **static methods** (gọi trực tiếp trên Object, không gọi trên instance). `Object.keys/values/entries` là cách chuẩn để duyệt object. `Object.assign` và spread `{...obj}` dùng để merge/clone nhưng chỉ **shallow copy** (không sao chép sâu object lồng nhau).",
      },
      {
        type: "table",
        headers: ["Method", "Mô Tả", "Return"],
        rows: [
          ["Object.keys(obj)", "Lấy tất cả keys", "Mảng string"],
          ["Object.values(obj)", "Lấy tất cả values", "Mảng values"],
          ["Object.entries(obj)", "Lấy các cặp [key, value]", "Mảng các mảng con"],
          ["Object.assign(target, ...src)", "Copy thuộc tính vào target", "target object"],
          ["Object.hasOwn(obj, prop)", "Kiểm tra có thuộc tính không", "Boolean"],
          ["Object.freeze(obj)", "Đóng băng, không thể thay đổi", "object bị freeze"],
          ["Object.seal(obj)", "Niêm phong, không thêm/xóa, chỉ sửa", "object bị seal"],
          ["Object.fromEntries(entries)", "Tạo object từ mảng [key,value]", "Object mới"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Object Methods Examples",
        code: `const student = { name: "An", age: 20, score: 85 };

// Keys, Values, Entries
console.log(Object.keys(student));    // ["name", "age", "score"]
console.log(Object.values(student));  // ["An", 20, 85]
console.log(Object.entries(student)); // [["name","An"], ["age",20], ["score",85]]

// Lặp qua Object
Object.entries(student).forEach(([key, value]) => {
  console.log(\`\${key}: \${value}\`);
});

// Object.assign — merge objects
const defaults = { theme: "light", lang: "vi", fontSize: 14 };
const userPrefs = { theme: "dark", fontSize: 16 };
const settings = Object.assign({}, defaults, userPrefs);
// { theme: "dark", lang: "vi", fontSize: 16 }

// Cách hiện đại với spread (ưu tiên dùng):
const settings2 = { ...defaults, ...userPrefs };

// Object.freeze vs Object.seal
const frozenObj = Object.freeze({ x: 1, y: 2 });
frozenObj.x = 99;    // ❌ Bị bỏ qua (không lỗi trong non-strict mode)
frozenObj.z = 3;     // ❌ Bị bỏ qua
console.log(frozenObj); // { x: 1, y: 2 }

const sealedObj = Object.seal({ name: "An", age: 20 });
sealedObj.name = "Bình"; // ✅ Được — sửa giá trị
sealedObj.city = "HCM";  // ❌ Bị bỏ qua — không thể thêm
delete sealedObj.age;     // ❌ Bị bỏ qua — không thể xóa

// Object.fromEntries — ngược lại với entries()
const entries = [["name", "An"], ["age", 20]];
const obj = Object.fromEntries(entries); // { name: "An", age: 20 }

// Ứng dụng: biến đổi object qua entries
const doubled = Object.fromEntries(
  Object.entries({ a: 1, b: 2, c: 3 }).map(([k, v]) => [k, v * 2])
);
console.log(doubled); // { a: 2, b: 4, c: 6 }`,
      },
    ],
  },

  // ─────────── OOP ───────────

  "oop-overview": {
    id: "oop-overview",
    title: "Tổng Quan OOP",
    category: "OOP",
    badge: { text: "Concept", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Lập trình Hướng Đối Tượng (OOP)** là mô hình tổ chức code xung quanh các **đối tượng (objects)** — mỗi đối tượng đặc trưng bởi **thuộc tính (properties)** và **hành vi (methods)**. OOP trong JS được xây dựng trên nền tảng **Prototype** (khác với C++/Java dùng class thực sự). `class` trong JS (ES6) chỉ là **syntactic sugar** bọn ngoài cơ chế prototype.",
      },
      {
        type: "paragraph",
        text: "**Lập trình Hướng Đối Tượng (OOP)** là một mô hình lập trình tổ chức code xung quanh các **đối tượng** (objects) thay vì các hàm và logic.",
      },
      {
        type: "table",
        headers: ["Tính Chất", "Tên Tiếng Anh", "Mô Tả"],
        rows: [
          ["Đóng gói", "Encapsulation", "Ẩn dữ liệu nội bộ, chỉ cung cấp giao diện công khai"],
          ["Kế thừa", "Inheritance", "Class con kế thừa thuộc tính và phương thức của class cha"],
          ["Đa hình", "Polymorphism", "Class con có thể override method của class cha theo cách riêng"],
          ["Trừu tượng", "Abstraction", "Ẩn đi sự phức tạp, chỉ hiển thị những gì cần thiết"],
        ],
      },
      {
        type: "note",
        text: "JavaScript là ngôn ngữ **Prototype-based**. Nó không có Class thực sự như Java hay C++. `class` trong ES6 chỉ là **syntax sugar** (cú pháp kẹo ngọt) bọc ngoài Function Constructor và Prototype để code dễ đọc hơn.",
      },
    ],
  },

  "function-constructor": {
    id: "function-constructor",
    title: "Function Constructor (Cách Viết Cũ)",
    category: "OOP",
    badge: { text: "Pre-ES6", color: "gray" },
    content: [
      {
        type: "concept",
        text: "**Function Constructor** là cách cổ điển trong JS (trước ES6) để tạo ra một **bản thiết kế (blueprint)** và từ đó khởi tạo nhiều object có chung cấu trúc. Bản chất là một hàm thông thường nhưng được gọi với từ khóa `new`. Khi dùng `new`, JS tự động tạo một object rỗng, gán `this` trỏ vào object đó, và cuối cùng trả về object này.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Function Constructor",
        code: `// Tên hàm phải VIẾT HOA chữ đầu (quy ước)
// Không dùng Arrow Function
function SinhVien(fullName, age, id) {
  // 'this' trỏ vào object mới được tạo
  this.fullName = fullName;
  this.age = age;
  this.id = id;
}

// Tạo instance với 'new'
const sv1 = new SinhVien("Nguyen Van An", 20, "SV001");
const sv2 = new SinhVien("Tran Thi Binh", 21, "SV002");

console.log(sv1.fullName); // "Nguyen Van An"
console.log(sv2.age);      // 21

// ──── 4 bước khi dùng 'new' ────
// 1. Tạo object rỗng {}
// 2. 'this' trỏ vào object rỗng, gắn thuộc tính lên đó
// 3. Tự động liên kết object với SinhVien.prototype
// 4. Tự động return object đó

// ──── Kiểm tra ────
console.log(sv1 instanceof SinhVien);   // true
console.log(sv1.constructor === SinhVien); // true`,
      },
    ],
  },

  "prototype": {
    id: "prototype",
    title: "Prototype Chain",
    category: "OOP",
    badge: { text: "Nâng Cao", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Prototype** là cơ chế **kế thừa** cốt lõi của JavaScript. Mỗi object có một thuộc tính ẩn `[[Prototype]]` trỏ tới object cha. Khi truy cập một thuộc tính, JS tìm lần lượt từ object hiện tại → prototype của nó → prototype của prototype... cho đến `null` — gọi là **Prototype Chain**. Đặt method trên prototype thay vì trong constructor giúp các instance **dùng chung một hàm** — tiết kiệm bộ nhớ.",
      },
      {
        type: "paragraph",
        text: "Mỗi object trong JS có một **[[Prototype]]** ẩn — một liên kết đến object cha. Khi truy cập thuộc tính không tồn tại, JS sẽ tìm theo **chuỗi prototype** (prototype chain) từ trong ra ngoài.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Prototype và tối ưu bộ nhớ",
        code: `function SinhVien(fullName, age) {
  this.fullName = fullName;
  this.age = age;
  // ❌ Không nên: mỗi instance tạo ra một hàm riêng → tốn bộ nhớ
  // this.showInfo = function() { ... };
}

// ✅ Nên dùng: thêm method vào prototype
// Tất cả instances dùng CHUNG một hàm trong bộ nhớ
SinhVien.prototype.showInfo = function() {
  return \`\${this.fullName} - \${this.age} tuổi\`;
};

SinhVien.prototype.greet = function() {
  return \`Xin chào, tôi là \${this.fullName}!\`;
};

const sv1 = new SinhVien("An", 20);
const sv2 = new SinhVien("Bình", 21);

console.log(sv1.showInfo()); // "An - 20 tuổi"
console.log(sv2.showInfo()); // "Bình - 21 tuổi"

// sv1 và sv2 CÙNG sử dụng một hàm showInfo duy nhất
console.log(sv1.showInfo === sv2.showInfo); // true ✅

// ──── Chuỗi Prototype ────
// sv1 → SinhVien.prototype → Object.prototype → null
console.log(Object.getPrototypeOf(sv1) === SinhVien.prototype); // true
console.log(Object.getPrototypeOf(SinhVien.prototype) === Object.prototype); // true

// Tất cả methods của Object.prototype đều khả dụng
console.log(sv1.hasOwnProperty("fullName")); // true
console.log(sv1.hasOwnProperty("showInfo")); // false (ở prototype, không phải own)`,
      },
    ],
  },

  "es6-classes": {
    id: "es6-classes",
    title: "ES6 Classes",
    category: "OOP",
    badge: { text: "ES6+", color: "green" },
    content: [
      {
        type: "concept",
        text: "**`class`** trong JavaScript là **syntactic sugar** — một cú pháp tiện lợi hơn bên trên cơ chế prototype, không phải kái niệm class truyền thống như Java/C++. **`constructor`** chạy một lần khi `new`. **Instance methods** gắn vào prototype (dùng chung). **Static methods** gắn vào class (gọi trực tiếp trên class, không qua instance).",
      },
      {
        type: "paragraph",
        text: "**ES6 Classes** là cú pháp hiện đại, sạch sẽ hơn để làm việc với Function Constructor và Prototype. Bản chất bên dưới vẫn là prototype-based, nhưng code dễ đọc hơn nhiều.",
      },
      {
        type: "note",
        text: "Class **không có hoisting** như Function Declaration — không thể dùng class trước khi khai báo (rơi vào TDZ).",
      },
      {
        type: "code",
        language: "javascript",
        label: "ES6 Class — Đầy Đủ",
        code: `class SinhVien {
  // Class field (ES2022)
  school = "Dai hoc ABC"; // public field, mọi instance đều có

  // Constructor — chạy khi new SinhVien(...)
  constructor(fullName, id, score = 0) {
    this.fullName = fullName;
    this.id = id;
    this.score = score;
  }

  // ──── Instance Methods ────
  // Gắn vào prototype, dùng qua instance (sv1.showInfo())
  showInfo() {
    return \`[\${this.id}] \${this.fullName} - Điểm: \${this.score}\`;
  }

  hocBai(subject) {
    return \`\${this.fullName} đang học \${subject}\`;
  }

  // ──── Static Methods ────
  // Gắn vào CLASS, không cần tạo instance (SinhVien.compare())
  static compare(sv1, sv2) {
    return sv1.score - sv2.score;
  }

  static create(data) {
    return new SinhVien(data.fullName, data.id, data.score);
  }
}

// ──── Sử dụng ────
const sv1 = new SinhVien("Nguyen Van An", "SV001", 85);
const sv2 = new SinhVien("Tran Thi Binh", "SV002", 92);

console.log(sv1.showInfo());     // "[SV001] Nguyen Van An - Điểm: 85"
console.log(sv1.school);         // "Dai hoc ABC"
console.log(sv1.hocBai("JS"));  // "Nguyen Van An đang học JS"

// Static method — gọi qua tên class
console.log(SinhVien.compare(sv1, sv2)); // -7 (sv1 < sv2)
const sv3 = SinhVien.create({ fullName: "Le Van Chi", id: "SV003", score: 78 });

// typeof class → "function" (vẫn là function bên dưới)
console.log(typeof SinhVien); // "function"`,
      },
    ],
  },

  "inheritance": {
    id: "inheritance",
    title: "Kế Thừa (Inheritance)",
    category: "OOP",
    badge: { text: "OOP", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Kế thừa (Inheritance)** cho phép một class (**class con**) thừa hưởng properties và methods của một class khác (**class cha**) qua từ khóa `extends`. `super()` gọi constructor của class cha và **bắt buộc** phải gọi trước khi dùng `this` trong constructor con. **Polymorphism** (Tru ng hình): class con có thể ghi đè (override) method của cha để có hành vi riêng.",
      },
      {
        type: "code",
        language: "javascript",
        label: "extends và super",
        code: `// ──── Class Cha (Parent) ────
class NguoiDung {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.createdAt = new Date().toLocaleDateString("vi-VN");
  }

  showInfo() {
    return \`Tên: \${this.name} | Email: \${this.email}\`;
  }

  login() {
    return \`\${this.name} đã đăng nhập\`;
  }
}

// ──── Class Con (Child) — kế thừa NguoiDung ────
class SinhVien extends NguoiDung {
  constructor(name, email, studentId, major) {
    // BẮTBUỘC gọi super() trước khi dùng this
    super(name, email); // gọi constructor của NguoiDung
    this.studentId = studentId;
    this.major = major;
  }

  // Override method của cha (Polymorphism)
  showInfo() {
    const parentInfo = super.showInfo(); // gọi method cha
    return \`\${parentInfo} | MSSV: \${this.studentId} | Ngành: \${this.major}\`;
  }

  // Method riêng của SinhVien
  study(subject) {
    return \`\${this.name} (MSSV: \${this.studentId}) đang học \${subject}\`;
  }
}

class GiangVien extends NguoiDung {
  constructor(name, email, teacherId, department) {
    super(name, email);
    this.teacherId = teacherId;
    this.department = department;
  }

  showInfo() {
    return \`\${super.showInfo()} | Mã GV: \${this.teacherId} | Khoa: \${this.department}\`;
  }

  teach(subject) {
    return \`${"{"}GV \${this.name}{"}"} đang giảng dạy \${subject}\`;
  }
}

// ──── Sử dụng ────
const sv = new SinhVien("An", "an@email.com", "SV001", "CNTT");
const gv = new GiangVien("Dr. Bình", "binh@school.edu", "GV001", "Khoa học máy tính");

console.log(sv.showInfo()); 
// "Tên: An | Email: an@email.com | MSSV: SV001 | Ngành: CNTT"

console.log(gv.showInfo());
// "Tên: Dr. Bình | Email: binh@school.edu | Mã GV: GV001 | Khoa: Khoa học máy tính"

// Kế thừa method từ cha
console.log(sv.login()); // "An đã đăng nhập" ← method của NguoiDung
console.log(gv.login()); // "Dr. Bình đã đăng nhập"

// instanceof
console.log(sv instanceof SinhVien);  // true
console.log(sv instanceof NguoiDung); // true ← kế thừa!
console.log(gv instanceof SinhVien);  // false`,
      },
    ],
  },

  "encapsulation": {
    id: "encapsulation",
    title: "Đóng Gói & Getter/Setter",
    category: "OOP",
    badge: { text: "ES2022", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Đóng gói (Encapsulation)** là việc **ẩn chi tiết nội bộ** (dữ liệu và logic) và chỉ cung cấp **giao diện công khai** để tương tác. `#privateField` (ES2022) là private thực sự — không thể truy cập từ bên ngoài class. **Getter/Setter** (dùng `get`/`set`) cho phép kiểm soát cách đọc/ghi dữ liệu — ví dụ: validate trước khi ghi, tính toán khi đọc.",
      },
      {
        type: "paragraph",
        text: "**Đóng gói (Encapsulation)** là việc ẩn dữ liệu nội bộ và chỉ cung cấp giao diện công khai để tương tác. Điều này bảo vệ dữ liệu khỏi sự thay đổi bất hợp lệ từ bên ngoài.",
      },
      {
        type: "table",
        headers: ["Cách", "Cú Pháp", "Mức Bảo Vệ", "Ghi Chú"],
        rows: [
          ["Quy ước", "_propertyName", "Không có (chỉ là thoả thuận)", "Dev biết không nên trực tiếp sửa"],
          ["Private Field (ES2022)", "#propertyName", "Hoàn toàn private", "Lỗi nếu truy cập từ ngoài class"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Private Fields và Getter/Setter",
        code: `class TaiKhoanNganHang {
  // Private fields (ES2022) — phải khai báo ở đầu class
  #balance;
  #owner;
  #transactionHistory = [];

  constructor(owner, initialBalance) {
    this.#owner = owner;
    this.#balance = initialBalance;
    this.#log("Mở tài khoản", initialBalance);
  }

  // ──── Getters ────
  get balance() {
    return this.#balance;
  }

  get owner() {
    return this.#owner;
  }

  get history() {
    // Trả về bản sao để không thể chỉnh sửa history gốc
    return [...this.#transactionHistory];
  }

  // ──── Methods công khai ────
  deposit(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Số tiền nạp phải là số dương!");
    }
    this.#balance += amount;
    this.#log("Nạp tiền", amount);
    return this; // enable method chaining
  }

  withdraw(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Số tiền rút phải là số dương!");
    }
    if (amount > this.#balance) {
      throw new Error("Số dư không đủ!");
    }
    this.#balance -= amount;
    this.#log("Rút tiền", -amount);
    return this;
  }

  // ──── Private method ────
  #log(action, amount) {
    this.#transactionHistory.push({
      action,
      amount,
      balance: this.#balance,
      time: new Date().toLocaleString("vi-VN"),
    });
  }

  showStatement() {
    console.log(\`=== Sao kê: \${this.#owner} ===\`);
    this.#transactionHistory.forEach(t => {
      const sign = t.amount >= 0 ? "+" : "";
      console.log(\`[\${t.time}] \${t.action}: \${sign}\${t.amount.toLocaleString()}đ | Số dư: \${t.balance.toLocaleString()}đ\`);
    });
  }
}

// ──── Sử dụng ────
const account = new TaiKhoanNganHang("Nguyen Van An", 1_000_000);

account.deposit(500_000).deposit(200_000); // Method chaining
account.withdraw(300_000);

console.log(account.balance);  // 1400000
console.log(account.owner);    // "Nguyen Van An"
account.showStatement();

// ❌ Không thể truy cập trực tiếp private field
// console.log(account.#balance); // SyntaxError

// Setter với validation
class Game {
  #score = 0;
  #maxScore;

  constructor(maxScore = 100) {
    this.#maxScore = maxScore;
  }

  get score() { return this.#score; }

  set score(value) {
    if (typeof value !== "number") throw new Error("Score phải là số!");
    if (value < 0) throw new Error("Score không được âm!");
    if (value > this.#maxScore) throw new Error(\`Score tối đa là \${this.#maxScore}!\`);
    this.#score = value;
  }
}

const game = new Game(100);
game.score = 85;          // ✅ Kích hoạt setter
console.log(game.score);  // 85 — kích hoạt getter
// game.score = 150;      // ❌ Error: Score tối đa là 100!`,
      },
    ],
  },

  // ─────────── BOM ───────────

  "bom-overview": {
    id: "bom-overview",
    title: "Tổng Quan BOM & window",
    category: "BOM",
    badge: { text: "Nền Tảng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**BOM (Browser Object Model)** là mô hình đối tượng trình duyệt, đại diện bởi đối tượng `window`. Nó cung cấp cầu nối (API) để JavaScript giao tiếp và **điều khiển trực tiếp trình duyệt** (như mở tab, lấy kích thước màn hình, hiển thị popup, định tuyến URL). BOM là môi trường chạy (host environment), không thuộc chuẩn cốt lõi của ngôn ngữ JS.",
      },
      {
        type: "subsection",
        title: "Đối tượng window",
        text: "Đây là **Global Object** đại diện cho một tab hoặc cửa sổ trình duyệt. Mọi biến toàn cục, hàm, hay object (kể cả DOM) đều thuộc về `window`. Có thể bỏ qua chữ `window.` khi gọi các phương thức toàn cục.",
      },
      {
        type: "table",
        headers: ["Đối Tượng", "Vai Trò & Phương Thức Cốt Lõi"],
        rows: [
          ["window", "Cửa sổ toàn cục trình duyệt. alert(), confirm(), prompt(), open(), close()"],
          ["location", "Quản lý địa chỉ URL và điều hướng trang"],
          ["history", "Quản lý lịch sử lùi/tiến của tab"],
          ["navigator", "Chứa thông tin về trình duyệt và thiết bị của người dùng"],
          ["screen", "Thông tin về màn hình phần cứng hiển thị"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "window — Các Hộp Thoại Mặc Định",
        code: `// alert: Hộp thoại hiển thị thông điệp
alert("Xin chào!"); // Tương đương window.alert("Xin chào!")

// confirm: Hộp thoại xác nhận → trả về Boolean
const isConfirmed = confirm("Bạn có chắc muốn xóa không?");
if (isConfirmed) {
  console.log("Người dùng nhấn OK");
} else {
  console.log("Người dùng hủy");
}

// prompt: Hộp thoại nhập liệu → trả về String hoặc null
const userName = prompt("Nhập tên của bạn:");
if (userName) {
  console.log(\`Xin chào, \${userName}!\`);
}

// Lưu ý: prompt() luôn trả về String!
// Cần ép kiểu nếu dùng làm số:
const age = Number(prompt("Nhập tuổi:"));
console.log(typeof age); // "number"

// Mở và đóng cửa sổ
const newWin = window.open("https://google.com", "_blank");
// newWin.close(); // Đóng cửa sổ vừa mở`,
      },
    ],
  },

  "bom-location": {
    id: "bom-location",
    title: "location (Điều Hướng URL)",
    category: "BOM",
    badge: { text: "BOM", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**location** là một đối tượng thuộc BOM chứa toàn bộ thông tin về **URL của trang hiện tại** (như protocol, hostname, pathname, search params). Bản chất của nó vừa để đọc thông tin (lấy URL hiện tại), vừa để ghi (điều hướng người dùng sang trang khác hoặc làm mới trang).",
      },
      {
        type: "table",
        headers: ["Thuộc Tính / Phương Thức", "Mô Tả", "Ví Dụ"],
        rows: [
          ["location.href", "Lấy/gán toàn bộ URL", "\"https://example.com/about?q=js\"" ],
          ["location.hostname", "Tên miền", "\"example.com\""],
          ["location.pathname", "Đường dẫn sau tên miền", "\"/about\""],
          ["location.search", "Tham số query (sau ?)", "\"?q=js\""],
          ["location.hash", "Fragment (sau #)", "\"#section-2\""],
          ["location.protocol", "Giao thức", "\"https:\""],
          ["location.assign(url)", "Chuyển trang (có lịch sử)", "location.assign('/')"],
          ["location.replace(url)", "Chuyển trang (không có lịch sử, không back được)", "location.replace('/')"],
          ["location.reload()", "Tải lại trang (F5)", "location.reload()"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "location — Đọc & Điều Hướng URL",
        code: `// ──── Giả sử URL hiện tại là: ────
// https://example.com/course/javascript?chapter=3&lesson=5#quiz

console.log(location.href);      // "https://example.com/course/javascript?chapter=3&lesson=5#quiz"
console.log(location.hostname);  // "example.com"
console.log(location.pathname);  // "/course/javascript"
console.log(location.search);    // "?chapter=3&lesson=5"
console.log(location.hash);      // "#quiz"
console.log(location.protocol);  // "https:"

// ──── Đọc Query Parameters ────
const params = new URLSearchParams(location.search);
console.log(params.get("chapter")); // "3"
console.log(params.get("lesson"));  // "5"

// ──── Điều Hướng ────
// 1. Gán trực tiếp href (có ghi vào lịch sử)
location.href = "https://google.com";

// 2. assign — giống gán href
location.assign("/home");

// 3. replace — không ghi vào lịch sử (không back được)
location.replace("/login");

// 4. reload — tải lại trang
location.reload();
location.reload(true); // Hard reload (bỏ qua cache)

// ──── Lấy thông tin và điều hướng theo điều kiện ────
if (!localStorage.getItem("token")) {
  location.replace("/login"); // Chuyển đến login, không thể back
}`,
      },
    ],
  },

  "bom-history": {
    id: "bom-history",
    title: "history (Lịch Sử Duyệt Web)",
    category: "BOM",
    badge: { text: "BOM", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**history** là đối tượng của BOM cho phép tương tác với **lịch sử duyệt web của tab hiện tại**. Bản chất là một danh sách (stack) các URL mà người dùng đã đi qua trong phiên làm việc, cho phép lập trình viên điều khiển trình duyệt tiến (`forward()`) hoặc lùi (`back()`) mà không cần người dùng tự bấm nút của trình duyệt.",
      },
      {
        type: "table",
        headers: ["Thuộc Tính / Phương Thức", "Mô Tả"],
        rows: [
          ["history.length", "Số trang trong lịch sử của tab"],
          ["history.back()", "Quay lại trang trước (như nhấn nút Back)"],
          ["history.forward()", "Đi tới trang tiếp theo (như nhấn nút Forward)"],
          ["history.go(n)", "Di chuyển n bước: go(-1) = back, go(1) = forward, go(0) = reload"],
          ["history.pushState(state, title, url)", "Thêm mục vào lịch sử mà KHÔNG tải lại trang (SPA)"],
          ["history.replaceState(state, title, url)", "Thay thế mục hiện tại trong lịch sử (không reload)"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "history API",
        code: `// ──── Điều hướng cơ bản ────
history.back();       // Quay lại trang trước
history.forward();    // Tiến tới trang tiếp
history.go(-1);       // Tương đương back()
history.go(-2);       // Lùi 2 trang
history.go(0);        // Tải lại trang hiện tại

console.log(history.length); // Số trang đã xem trong tab này

// ──── pushState — Quan trọng với SPA ────
// Thêm URL mới vào lịch sử mà KHÔNG load trang
history.pushState({ page: "about" }, "", "/about");
console.log(location.pathname); // "/about" — URL đã thay đổi!
// Nhưng trang KHÔNG bị load lại

// ──── replaceState ────
// Thay thế URL hiện tại (không thêm vào history)
history.replaceState({ page: "contact" }, "", "/contact");

// ──── Lắng nghe sự kiện popstate ────
// Khi người dùng nhấn Back/Forward
window.addEventListener("popstate", (event) => {
  console.log("Điều hướng đến:", location.pathname);
  console.log("State:", event.state);
  // Cập nhật nội dung trang tương ứng...
});`,
      },
      {
        type: "tip",
        text: "`pushState` và `replaceState` là nền tảng của **Single Page Application (SPA)**. Các framework như React Router, Vue Router sử dụng chính History API này để điều hướng mà không reload trang.",
      },
    ],
  },

  "bom-navigator": {
    id: "bom-navigator",
    title: "navigator (Thông Tin Trình Duyệt)",
    category: "BOM",
    badge: { text: "BOM", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**navigator** là đối tượng BOM cung cấp **thông tin về trình duyệt và hệ điều hành** của người dùng (như tên trình duyệt, phiên bản, ngôn ngữ, quyền vị trí geolocation). Nó thường được dùng để phát hiện tính năng (feature detection) hoặc thu thập dữ liệu phân tích môi trường của client.",
      },
      {
        type: "table",
        headers: ["Thuộc Tính", "Mô Tả", "Ví Dụ Giá Trị"],
        rows: [
          ["navigator.userAgent", "Chuỗi thông tin định danh trình duyệt và HĐH", "\"Mozilla/5.0 (Windows NT 10.0...)\""],
          ["navigator.language", "Ngôn ngữ trình duyệt", "\"vi-VN\" / \"en-US\""],
          ["navigator.languages", "Danh sách ngôn ngữ ưu tiên", "[\"vi-VN\", \"en\"]"],
          ["navigator.onLine", "Trạng thái kết nối mạng", "true / false"],
          ["navigator.platform", "Nền tảng HĐH (đã deprecated)", "\"Win32\""],
          ["navigator.cookieEnabled", "Cookie có được bật không", "true"],
          ["navigator.geolocation", "Đối tượng để lấy vị trí địa lý", "Geolocation object"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "navigator — Thực Tế",
        code: `// ──── Thông tin cơ bản ────
console.log(navigator.language);   // "vi-VN"
console.log(navigator.onLine);     // true/false
console.log(navigator.userAgent);  // Chuỗi dài thông tin trình duyệt

// ──── Kiểm tra kết nối mạng ────
function checkConnection() {
  if (navigator.onLine) {
    console.log("✅ Đang kết nối Internet");
  } else {
    console.log("❌ Mất kết nối Internet");
  }
}

// Lắng nghe thay đổi trạng thái mạng
window.addEventListener("online",  () => console.log("🌐 Đã kết nối lại!"));
window.addEventListener("offline", () => console.log("📴 Mất mạng!"));

// ──── Detect thiết bị đơn giản ────
function isMobile() {
  return /Mobi|Android/i.test(navigator.userAgent);
}
console.log(isMobile()); // true nếu là thiết bị di động

// ──── Geolocation (cần người dùng cho phép) ────
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      console.log(\`Vĩ độ: \${latitude}\`);
      console.log(\`Kinh độ: \${longitude}\`);
      console.log(\`Độ chính xác: \${accuracy}m\`);
    },
    (error) => {
      console.error("Không lấy được vị trí:", error.message);
    },
    { enableHighAccuracy: true, timeout: 5000 }
  );
} else {
  console.log("Trình duyệt không hỗ trợ Geolocation!");
}`,
      },
    ],
  },

  "bom-screen": {
    id: "bom-screen",
    title: "screen (Thông Tin Màn Hình)",
    category: "BOM",
    badge: { text: "BOM", color: "gray" },
    content: [
      {
        type: "concept",
        text: "**screen** là đối tượng BOM chứa thông tin vật lý về **màn hình hiển thị** của thiết bị người dùng (như độ phân giải chiều rộng, chiều cao, độ sâu màu). Nó giúp ứng dụng web biết được không gian tối đa có thể sử dụng, thường phục vụ cho việc tracking hoặc mở các popup với kích thước phù hợp.",
      },
      {
        type: "table",
        headers: ["Thuộc Tính", "Mô Tả"],
        rows: [
          ["screen.width / screen.height", "Tổng chiều rộng / chiều cao của màn hình vật lý (tính bằng px)"],
          ["screen.availWidth / screen.availHeight", "Chiều rộng / chiều cao hiển thị (sau khi trừ đi taskbar HĐH)"],
          ["screen.colorDepth", "Độ sâu màu (thường là 24 hoặc 32 bit)"],
          ["screen.pixelDepth", "Độ sâu pixel (thường bằng colorDepth)"],
          ["window.innerWidth / window.innerHeight", "Kích thước vùng hiển thị của CỬA SỔ TRÌNH DUYỆT (viewport)"],
          ["window.outerWidth / window.outerHeight", "Kích thước toàn bộ cửa sổ trình duyệt (gồm toolbar)"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "screen & window dimensions",
        code: `// ──── Thông tin màn hình vật lý ────
console.log(screen.width);        // 1920 (độ phân giải ngang)
console.log(screen.height);       // 1080 (độ phân giải dọc)
console.log(screen.availWidth);   // 1920 (trừ taskbar nếu có)
console.log(screen.availHeight);  // 1040 (ví dụ taskbar cao 40px)
console.log(screen.colorDepth);   // 24

// ──── Thông tin cửa sổ trình duyệt ────
console.log(window.innerWidth);   // Chiều rộng viewport (vùng nội dung)
console.log(window.innerHeight);  // Chiều cao viewport
console.log(window.outerWidth);   // Toàn bộ cửa sổ (gồm thanh công cụ)
console.log(window.outerHeight);  // Toàn bộ cửa sổ

// ──── Responsive JavaScript ────
function handleResize() {
  const width = window.innerWidth;
  
  if (width < 640) {
    console.log("📱 Mobile");
  } else if (width < 1024) {
    console.log("💻 Tablet");
  } else {
    console.log("🖥️ Desktop");
  }
}

handleResize(); // Kiểm tra ngay khi load
window.addEventListener("resize", handleResize); // Lắng nghe thay đổi

// ──── Vị trí cửa sổ trên màn hình ────
console.log(window.screenX); // Khoảng cách từ mép trái màn hình
console.log(window.screenY); // Khoảng cách từ mép trên màn hình`,
      },
      {
        type: "note",
        text: "Phân biệt: `screen.width` là kích thước màn hình vật lý cố định. `window.innerWidth` là kích thước viewport thay đổi khi resize cửa sổ trình duyệt. Khi làm responsive JS nên dùng `window.innerWidth`.",
      },
    ],
  },

  // ─────────── DOM ───────────

  "dom-overview": {
    id: "dom-overview",
    title: "Tổng Quan DOM & DOM Tree",
    category: "DOM",
    badge: { text: "Nền Tảng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**DOM (Document Object Model)** là mô hình đối tượng tài liệu, biến toàn bộ cấu trúc mã HTML tĩnh thành một **cây đối tượng (DOM Tree)** trong bộ nhớ. Bản chất của DOM là một giao diện lập trình (API) do trình duyệt cung cấp, cho phép JS **đọc, thay đổi và tương tác** với giao diện web theo thời gian thực.",
      },
      {
        type: "subsection",
        title: "3 Loại Node chính trên cây DOM",
      },
      {
        type: "table",
        headers: ["Loại Node", "Đại Diện Cho", "Ví Dụ"],
        rows: [
          ["Element Node", "Các thẻ HTML", "<div>, <p>, <a>, <button>"],
          ["Attribute Node", "Thuộc tính bên trong thẻ", "id, class, href, src"],
          ["Text Node", "Văn bản nằm bên trong thẻ HTML", "Nội dung chữ, khoảng trắng"],
        ],
      },
      {
        type: "subsection",
        title: "Element vs Node — Phân biệt quan trọng",
        text: "**Element** là các thẻ HTML (`<div>`, `<p>`, ...). **Node** là MỌI THỨ trong DOM, bao gồm thẻ HTML, văn bản (kể cả khoảng trắng/xuống dòng), và comment. Element là tập con của Node.",
      },
      {
        type: "table",
        headers: ["Truy Xuất Thẻ HTML (Element)", "Truy Xuất Mọi Thứ (Node)"],
        rows: [
          ["parentElement", "parentNode"],
          ["children", "childNodes"],
          ["firstElementChild", "firstChild"],
          ["lastElementChild", "lastChild"],
          ["nextElementSibling", "nextSibling"],
          ["previousElementSibling", "previousSibling"],
        ],
      },
      {
        type: "tip",
        text: "Trong đa số trường hợp, hãy dùng các thuộc tính **Element** (không phải Node) để tránh nhầm lẫn với các Text Node (khoảng trắng). Ví dụ: dùng `children` thay vì `childNodes`.",
      },
    ],
  },

  "dom-get-elements": {
    id: "dom-get-elements",
    title: "Truy Xuất Phần Tử (Get Elements)",
    category: "DOM",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Truy xuất phần tử (Query Elements)** là bước đầu tiên và bắt buộc trước khi muốn thao tác với DOM. Bản chất là yêu cầu trình duyệt tìm kiếm trong DOM Tree để lấy ra **tham chiếu (reference)** trỏ tới các Node HTML cụ thể. Ta có thể tìm bằng ID, Class, Tag, hoặc linh hoạt nhất là dùng CSS Selector (`querySelector`).",
      },
      {
        type: "table",
        headers: ["Phương Thức", "Trả Về", "Tìm Theo", "Ghi Chú"],
        rows: [
          ["getElementById('id')", "Element | null", "ID duy nhất", "Nhanh nhất, chỉ 1 phần tử"],
          ["querySelector('selector')", "Element | null", "CSS Selector", "Phần tử ĐẦU TIÊN khớp — khuyên dùng"],
          ["querySelectorAll('selector')", "NodeList (tĩnh)", "CSS Selector", "TẤT CẢ phần tử khớp — khuyên dùng"],
          ["getElementsByClassName('class')", "HTMLCollection (động)", "Class name", "Tập hợp sống (live collection)"],
          ["getElementsByTagName('tag')", "HTMLCollection (động)", "Tên thẻ", "Tập hợp sống"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Truy Xuất Phần Tử — Tất Cả Cách",
        code: `// ──── Lấy 1 phần tử ────
// 1. Theo ID (nhanh nhất)
const box = document.getElementById("my-box");

// 2. Theo CSS Selector — phần tử ĐẦU TIÊN (khuyên dùng nhất)
const firstBtn = document.querySelector(".btn-primary");
const header = document.querySelector("header");
const submit = document.querySelector("#form input[type='submit']");
const direct = document.querySelector("nav > ul > li:first-child");

// ──── Lấy nhiều phần tử ────
// 3. NodeList (tĩnh) — có thể dùng forEach trực tiếp
const allBtns = document.querySelectorAll(".btn");
allBtns.forEach((btn) => {
  console.log(btn.textContent);
});

// 4. HTMLCollection (sống - tự cập nhật khi DOM thay đổi)
const items = document.getElementsByClassName("list-item");
const paragraphs = document.getElementsByTagName("p");
// Phải chuyển sang Array để dùng forEach:
Array.from(items).forEach(item => console.log(item));

// ──── Tìm trong phần tử con ────
const nav = document.querySelector("nav");
const navLinks = nav.querySelectorAll("a"); // Chỉ tìm trong nav

// ──── Kiểm tra phần tử tồn tại hay không ────
const modal = document.querySelector("#modal");
if (modal) {
  // Chỉ thao tác khi tồn tại
  modal.style.display = "block";
}`,
      },
      {
        type: "tip",
        text: "**Quy tắc vàng:** Ưu tiên dùng `querySelector` và `querySelectorAll` vì hỗ trợ CSS Selector đầy đủ và trả về kiểu dữ liệu dễ xử lý hơn.",
      },
    ],
  },

  "dom-attributes": {
    id: "dom-attributes",
    title: "Thao Tác Thuộc Tính (Attributes)",
    category: "DOM",
    badge: { text: "DOM", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Thuộc tính (Attributes)** là các giá trị bổ sung nằm trong thẻ HTML (như `id`, `src`, `href`). Trong DOM, thao tác Attributes bản chất là việc đồng bộ giữa các thuộc tính nguyên thủy của thẻ HTML trên văn bản gốc và các property tương ứng của đối tượng DOM Node trong bộ nhớ của JS.",
      },
      {
        type: "table",
        headers: ["Phương Thức", "Mô Tả", "Trả Về"],
        rows: [
          ["getAttribute('name')", "Lấy giá trị của một thuộc tính", "String | null"],
          ["setAttribute('name', 'value')", "Gán hoặc cập nhật giá trị thuộc tính", "undefined"],
          ["hasAttribute('name')", "Kiểm tra thuộc tính có tồn tại không", "Boolean"],
          ["removeAttribute('name')", "Xóa một thuộc tính khỏi thẻ", "undefined"],
          ["element.dataset", "Truy cập tất cả data-* attributes", "DOMStringMap"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Thao Tác Attributes",
        code: `const img = document.querySelector("img");
const link = document.querySelector("a");

// ──── getAttribute ────
const src = img.getAttribute("src");
console.log(src); // "https://example.com/photo.jpg"

const href = link.getAttribute("href");
console.log(href); // "/about"

// ──── setAttribute ────
img.setAttribute("src", "https://example.com/new-photo.jpg");
img.setAttribute("alt", "Ảnh phong cảnh đẹp");
img.setAttribute("width", "400");

link.setAttribute("href", "https://google.com");
link.setAttribute("target", "_blank"); // Mở trong tab mới

// ──── hasAttribute ────
console.log(img.hasAttribute("alt"));   // true
console.log(img.hasAttribute("title")); // false

// ──── removeAttribute ────
img.removeAttribute("width"); // Bỏ thuộc tính width
link.removeAttribute("target"); // Không mở tab mới nữa

// ──── data-* Attributes (data attributes) ────
// HTML: <button data-user-id="123" data-action="delete">Xóa</button>
const btn = document.querySelector("button");

// Đọc data attribute (dấu - trong HTML → camelCase trong JS)
console.log(btn.dataset.userId);  // "123"
console.log(btn.dataset.action);  // "delete"

// Gán data attribute
btn.dataset.status = "active";
// Tương đương: btn.setAttribute("data-status", "active")

// ──── Thuộc tính trực tiếp (nhanh hơn) ────
// Một số thuộc tính có thể truy cập như property:
const input = document.querySelector("input");
console.log(input.value);     // Giá trị hiện tại của input
console.log(input.checked);   // Checkbox có được check không
console.log(input.disabled);  // Input có bị disable không
input.disabled = true;        // Disable input`,
      },
    ],
  },

  "dom-content": {
    id: "dom-content",
    title: "Thao Tác Nội Dung (Content)",
    category: "DOM",
    badge: { text: "DOM", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Thao tác nội dung (Content)** là việc thay đổi những gì hiển thị bên trong một phần tử HTML. Bản chất là ghi đè hoặc trích xuất văn bản (`textContent`, `innerText`) hoặc mã HTML (`innerHTML`). Việc dùng `innerHTML` rất tiện nhưng tiềm ẩn rủi ro bảo mật XSS (Cross-Site Scripting) nếu nội dung lấy từ người dùng không được kiểm tra.",
      },
      {
        type: "table",
        headers: ["Thuộc Tính", "Ý Nghĩa & Cách Hoạt Động", "Dùng Khi Nào"],
        rows: [
          ["innerText", "Nội dung văn bản HIỂN THỊ. Bỏ qua text bị CSS ẩn, rút gọn khoảng trắng.", "Đọc/ghi text người dùng thấy"],
          ["textContent", "TOÀN BỘ nội dung text nguyên bản trong DOM (kể cả text bị ẩn, khoảng trắng dư)", "Đọc/ghi text thô"],
          ["innerHTML", "Lấy/ghi nội dung HTML. Chuỗi chứa thẻ HTML được render thành thẻ thật", "Chèn HTML động (cẩn thận XSS!)"],
          ["outerHTML", "Nội dung HTML bao gồm cả chính thẻ hiện tại và ruột bên trong", "Đọc/thay thế toàn bộ phần tử"],
        ],
      },
      {
        type: "warning",
        text: "**Cảnh báo bảo mật XSS:** Không bao giờ dùng `innerHTML` để chèn dữ liệu từ người dùng nhập vào mà chưa sanitize. Hacker có thể chèn `<script>` độc hại. Thay vào đó, dùng `textContent` hoặc `innerText` cho text thuần túy.",
      },
      {
        type: "code",
        language: "javascript",
        label: "So Sánh innerText vs textContent vs innerHTML",
        code: `// ──── HTML minh họa ────
// <div id="box">
//   <p>Đoạn <span style="display:none">ẩn</span> văn bản</p>
// </div>

const box = document.getElementById("box");

// innerText: Chỉ text NHÌN THẤY
console.log(box.innerText);
// "Đoạn văn bản" ← bỏ qua "ẩn" vì display:none

// textContent: Toàn bộ text gốc
console.log(box.textContent);
// "Đoạn ẩn văn bản" ← bao gồm text bị ẩn

// innerHTML: Toàn bộ HTML bên trong
console.log(box.innerHTML);
// "<p>Đoạn <span style=\"display:none\">ẩn</span> văn bản</p>"

// ──── Gán nội dung ────
const card = document.querySelector(".card");

// ✅ Gán text đơn giản (an toàn)
card.textContent = "Nội dung mới";
card.innerText = "Nội dung với <b>thẻ HTML</b>"; // <b> sẽ hiển thị như chữ thường!

// ✅ Gán HTML (chỉ dùng khi nguồn đáng tin cậy)
card.innerHTML = "<h3>Tiêu đề</h3><p class='desc'>Mô tả</p>";

// ❌ Nguy hiểm khi dùng input của user:
// card.innerHTML = userInput; // Có thể bị XSS!

// ✅ An toàn với input của user:
card.textContent = userInput; // Tự động escape các ký tự đặc biệt

// ──── outerHTML ────
const oldEl = document.querySelector(".old");
console.log(oldEl.outerHTML); // Bao gồm cả thẻ .old và nội dung

// Thay thế toàn bộ phần tử
oldEl.outerHTML = "<div class='new'>Nội dung mới</div>";`,
      },
    ],
  },

  "dom-style-class": {
    id: "dom-style-class",
    title: "Style & ClassList",
    category: "DOM",
    badge: { text: "DOM", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Style & ClassList** cung cấp cơ chế để JS thay đổi giao diện UI một cách động. Thay vì can thiệp trực tiếp vào từng thuộc tính CSS inline qua `.style` (rất khó bảo trì), cách tối ưu và logic hơn là quản lý giao diện qua các class CSS đã viết sẵn bằng đối tượng `.classList` (thêm, sửa, xóa, bật/tắt class).",
      },
      {
        type: "subsection",
        title: "5.1. Inline Style (element.style)",
        text: "Gán CSS trực tiếp vào thẻ HTML qua thuộc tính `style`. Lưu ý: các thuộc tính CSS có dấu gạch nối (`background-color`) phải chuyển sang **camelCase** (`backgroundColor`).",
      },
      {
        type: "subsection",
        title: "5.2. ClassList API (Cách chuyên nghiệp)",
        text: "Định nghĩa style trong file CSS, sau đó dùng JS để thêm/bớt class. Đây là cách tách biệt mối quan tâm (Separation of Concerns).",
      },
      {
        type: "table",
        headers: ["Phương Thức classList", "Mô Tả"],
        rows: [
          ["classList.add('class1', 'class2')", "Thêm một hoặc nhiều class"],
          ["classList.remove('class')", "Xóa một class"],
          ["classList.toggle('class')", "Thêm nếu chưa có, xóa nếu đã có"],
          ["classList.contains('class')", "Kiểm tra có class đó không (Boolean)"],
          ["classList.replace('old', 'new')", "Thay thế class cũ bằng class mới"],
          ["classList.item(index)", "Lấy tên class tại vị trí index"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Style & ClassList — Thực Tế",
        code: `const box = document.querySelector("#box");
const menu = document.querySelector(".menu");
const btn = document.querySelector("#toggle-btn");

// ──── Inline Style ────
box.style.backgroundColor = "#0f766e"; // background-color
box.style.fontSize = "18px";           // font-size
box.style.display = "flex";            // display
box.style.justifyContent = "center";   // justify-content
box.style.borderRadius = "8px";

// Đọc giá trị style hiện tại
console.log(box.style.backgroundColor); // "rgb(15, 118, 110)"

// Xóa style inline (đặt về rỗng)
box.style.backgroundColor = "";

// ──── getComputedStyle: lấy style thực sự (gồm cả CSS file) ────
const computedStyle = window.getComputedStyle(box);
console.log(computedStyle.backgroundColor); // Giá trị cuối cùng sau CSS

// ──── ClassList ────
// Thêm class
menu.classList.add("active", "visible"); // Nhiều class cùng lúc

// Xóa class
menu.classList.remove("hidden");

// Toggle — RẤT HỮU ÍCH cho Dark Mode / Dropdown / Modal
btn.addEventListener("click", () => {
  menu.classList.toggle("open");
  
  // Kết hợp: đổi icon button
  const isOpen = menu.classList.contains("open");
  btn.textContent = isOpen ? "Đóng" : "Mở";
  btn.classList.toggle("active", isOpen); // Pass boolean để set/unset
});

// ──── Ứng dụng thực tế: Dark Mode ────
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Khôi phục theme khi load
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}`,
      },
    ],
  },

  "dom-manipulation": {
    id: "dom-manipulation",
    title: "Tạo / Thêm / Xóa Node",
    category: "DOM",
    badge: { text: "DOM", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**DOM Manipulation (Tạo / Thêm / Xóa Node)** là khả năng cấu trúc lại giao diện HTML ngay trong lúc trang đang chạy. Bản chất quá trình diễn ra qua 3 bước biệt lập: 1. Tạo node mới trong bộ nhớ (`createElement`) -> 2. Thiết lập nội dung/thuộc tính -> 3. Gắn (append/insert) node đó vào một vị trí cụ thể trên DOM Tree để trình duyệt render ra màn hình.",
      },
      {
        type: "table",
        headers: ["Phương Thức", "Mô Tả", "Ghi Chú"],
        rows: [
          ["document.createElement('tag')", "Tạo thẻ HTML mới trong bộ nhớ", "Chưa hiển thị trên trang"],
          ["parent.appendChild(child)", "Chèn con vào cuối trong thẻ cha", "Cách cổ điển"],
          ["parent.prepend(child)", "Chèn con vào ĐẦU trong thẻ cha", "ES2017+"],
          ["parent.append(child)", "Chèn con vào cuối trong thẻ cha", "ES2017+, nhận nhiều phần tử"],
          ["element.before(sibling)", "Chèn phần tử VÀO TRƯỚC element hiện tại", "ES2017+"],
          ["element.after(sibling)", "Chèn phần tử VÀO SAU element hiện tại", "ES2017+"],
          ["parent.removeChild(child)", "Xóa phần tử con", "Cách cổ điển"],
          ["element.remove()", "Tự xóa chính nó", "Cách hiện đại, ngắn gọn"],
          ["parent.replaceChild(new, old)", "Thay thế phần tử con", "Cách cổ điển"],
          ["old.replaceWith(new)", "Thay thế chính nó", "Cách hiện đại"],
          ["element.cloneNode(deep)", "Sao chép phần tử (deep=true sao chép cả con)", "true/false"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "DOM Manipulation — Thực Tế",
        code: `// ──── 1. Tạo và thêm phần tử ────
const ul = document.querySelector("#todo-list");

function addTodoItem(text) {
  // Tạo thẻ mới trong bộ nhớ
  const li = document.createElement("li");
  li.textContent = text;
  li.classList.add("todo-item");
  li.dataset.completed = "false";
  
  // Tạo nút xóa
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Xóa";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", () => li.remove());
  
  li.appendChild(deleteBtn); // Thêm nút xóa vào li
  ul.appendChild(li);        // Thêm li vào danh sách
}

addTodoItem("Học JavaScript");
addTodoItem("Thực hành DOM");

// ──── 2. Chèn tại vị trí cụ thể ────
const list = document.querySelector(".list");
const newItem = document.createElement("li");
newItem.textContent = "Thêm vào đầu";
list.prepend(newItem); // Thêm vào đầu danh sách

const referenceItem = document.querySelector(".list .item:nth-child(2)");
const insertedItem = document.createElement("li");
insertedItem.textContent = "Chèn trước item thứ 2";
referenceItem.before(insertedItem);

// ──── 3. Xóa phần tử ────
// Cách hiện đại (khuyên dùng)
const oldEl = document.querySelector(".remove-me");
if (oldEl) oldEl.remove();

// Cách cũ
// const parent = oldEl.parentElement;
// parent.removeChild(oldEl);

// ──── 4. Clone phần tử ────
const template = document.querySelector(".card-template");
const newCard = template.cloneNode(true); // true = sao chép cả nội dung bên trong
newCard.querySelector(".card-title").textContent = "Card mới";
document.querySelector(".card-container").appendChild(newCard);

// ──── 5. Duyệt quan hệ gia đình ────
const item = document.querySelector(".item");
console.log(item.parentElement);          // Thẻ cha
console.log(item.children);              // Tất cả thẻ con trực tiếp
console.log(item.nextElementSibling);    // Thẻ anh/chị kế tiếp
console.log(item.previousElementSibling); // Thẻ anh/chị phía trước
console.log(item.firstElementChild);     // Thẻ con đầu tiên
console.log(item.lastElementChild);      // Thẻ con cuối cùng`,
      },
    ],
  },

  // ─────────── DOM EVENTS ───────────

  "events-overview": {
    id: "events-overview",
    title: "Tổng Quan DOM Events",
    category: "DOM Events",
    badge: { text: "Tương Tác", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Sự kiện (Events)** là các hành động hoặc sự cố xảy ra trong hệ thống (như click chuột, gõ phím, tải xong trang). Bản chất của mô hình DOM Events là cơ chế **Lắng nghe và Phản hồi**: Trình duyệt sẽ phát tín hiệu khi event xảy ra, còn JavaScript sẽ 'đăng ký' các hàm (Callback/Listener) để chờ và thực thi ngay khi nhận được tín hiệu đó.",
      },
      {
        type: "table",
        headers: ["Nhóm", "Sự Kiện", "Khi Nào Kích Hoạt"],
        rows: [
          ["Chuột", "click, dblclick, mouseenter, mouseleave, mousemove, mousedown, mouseup", "Các thao tác với chuột"],
          ["Bàn phím", "keydown, keyup, keypress (deprecated)", "Nhấn / thả phím"],
          ["Form", "submit, reset, input, change, focus, blur", "Tương tác với form và input"],
          ["Cửa sổ", "load, DOMContentLoaded, resize, scroll", "Trang tải xong, cuộn, resize"],
          ["Kéo thả", "dragstart, drag, dragend, drop, dragover", "Kéo và thả phần tử"],
          ["Chạm", "touchstart, touchend, touchmove", "Thiết bị cảm ứng"],
          ["Clipboard", "copy, cut, paste", "Sao chép / cắt / dán"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Các Sự Kiện Phổ Biến",
        code: `// ──── load vs DOMContentLoaded ────
// DOMContentLoaded: HTML đã parse xong, chưa cần ảnh/CSS xong
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM đã sẵn sàng!");
  // Bắt đầu thao tác DOM an toàn tại đây
});

// load: Toàn bộ trang (ảnh, CSS, font) đã tải xong
window.addEventListener("load", () => {
  console.log("Trang đã tải hoàn toàn!");
});

// ──── scroll ────
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY; // Hoặc window.pageYOffset
  if (scrollY > 100) {
    document.querySelector("header").classList.add("sticky");
  } else {
    document.querySelector("header").classList.remove("sticky");
  }
});

// ──── resize ────
window.addEventListener("resize", () => {
  console.log(\`Kích thước: \${window.innerWidth}x\${window.innerHeight}\`);
});

// ──── keyboard ────
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelector(".modal")?.classList.remove("open");
  }
  if (e.ctrlKey && e.key === "s") {
    e.preventDefault(); // Ngăn Ctrl+S mặc định
    console.log("Lưu file...");
  }
});`,
      },
    ],
  },

  "events-handling": {
    id: "events-handling",
    title: "Cách Gán Sự Kiện",
    category: "DOM Events",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Gán sự kiện (Event Handling)** là quá trình liên kết một hàm JS với một sự kiện của phần tử DOM. Phương pháp hiện đại và tiêu chuẩn nhất là dùng `addEventListener()`, vì nó tuân thủ triết lý tách biệt hoàn toàn giữa cấu trúc (HTML) và logic (JS), đồng thời cho phép gắn nhiều hàm cho cùng một sự kiện trên một phần tử.",
      },
      {
        type: "table",
        headers: ["Cách", "Ví Dụ", "Nhược Điểm"],
        rows: [
          ["Inline Event (HTML)", "<button onclick=\"fn()\">Click</button>", "Trộn JS vào HTML, khó bảo trì"],
          ["DOM Level 0", "element.onclick = function() {}", "Chỉ gán được 1 handler mỗi lần"],
          ["addEventListener", "element.addEventListener('click', fn)", "Không có (khuyên dùng)"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "addEventListener — 3 Cách Truyền Function",
        code: `const btn = document.getElementById("my-btn");

// ──── Cách 1: Function Expression (Anonymous) ────
btn.addEventListener("click", function() {
  // 'this' trỏ vào btn (element bị click)
  console.log("Bạn vừa click:", this.textContent);
});

// ──── Cách 2: Function Declaration ────
function handleClick() {
  console.log("Được click!");
}
btn.addEventListener("click", handleClick);
// Lưu ý: Truyền TÊN HÀM, không phải handleClick() (có ngoặc)

// ──── Cách 3: Arrow Function ────
btn.addEventListener("click", () => {
  // Arrow function KHÔNG có 'this' riêng
  console.log("Arrow function handler");
});

// ──── removeEventListener ────
// Phải truyền cùng một function reference để gỡ bỏ
btn.addEventListener("click", handleClick);
btn.removeEventListener("click", handleClick); // ✅ Gỡ được
// btn.removeEventListener("click", function() {...}); // ❌ Không gỡ được! (khác reference)

// ──── Options của addEventListener ────
btn.addEventListener("click", handleClick, {
  once: true,     // Chỉ chạy 1 lần rồi tự gỡ
  passive: true,  // Không dùng preventDefault (tối ưu scroll)
  capture: false, // Bubble hay Capture phase (mặc định: false = bubble)
});

// ──── Gán nhiều sự kiện ────
["mouseenter", "focus"].forEach(event => {
  btn.addEventListener(event, () => btn.classList.add("active"));
});
["mouseleave", "blur"].forEach(event => {
  btn.addEventListener(event, () => btn.classList.remove("active"));
});`,
      },
      {
        type: "tip",
        text: "**`this` trong Event Handler:** Trong `function()` thông thường, `this` trỏ vào phần tử bị click. Trong Arrow Function, `this` được kế thừa từ scope bao ngoài (thường là `window`). Dùng `e.target` trong Arrow Function để lấy phần tử đích.",
      },
    ],
  },

  "events-object": {
    id: "events-object",
    title: "Event Object",
    category: "DOM Events",
    badge: { text: "Quan Trọng", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Event Object (Đối tượng sự kiện)** là một đối tượng chứa toàn bộ thông tin chi tiết về sự kiện vừa xảy ra (như tọa độ chuột, phím nào được nhấn, phần tử nào bị tác động). Trình duyệt tự động tạo và truyền đối tượng này (thường đặt tên là `e` hoặc `event`) làm tham số đầu tiên vào hàm xử lý (Event Listener).",
      },
      {
        type: "table",
        headers: ["Thuộc Tính", "Mô Tả", "Ví Dụ"],
        rows: [
          ["e.type", "Tên sự kiện", "\"click\", \"keydown\""],
          ["e.target", "Phần tử mà sự kiện xảy ra trực tiếp trên đó", "<button>"],
          ["e.currentTarget", "Phần tử mà event listener được gắn vào", "<div>"],
          ["e.clientX / e.clientY", "Tọa độ chuột so với viewport", "250, 300"],
          ["e.pageX / e.pageY", "Tọa độ chuột so với toàn bộ trang (tính cả scroll)", "250, 800"],
          ["e.key", "Ký tự phím được nhấn", "\"Enter\", \"a\", \"ArrowUp\""],
          ["e.code", "Mã vật lý của phím trên bàn phím", "\"KeyA\", \"Space\""],
          ["e.ctrlKey / e.shiftKey / e.altKey", "Phím modifier có được nhấn không", "true/false"],
          ["e.preventDefault()", "Ngăn hành vi mặc định của trình duyệt", "Ngăn submit form"],
          ["e.stopPropagation()", "Ngăn sự kiện lan truyền", "Dừng bubbling"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Event Object — Thực Tế",
        code: `// ──── Mouse Events ────
document.addEventListener("mousemove", (e) => {
  const x = e.clientX; // Tọa độ so với viewport
  const y = e.clientY;
  console.log(\`Chuột tại: (\${x}, \${y})\`);
  
  // Theo dõi cursor với CSS variables
  document.documentElement.style.setProperty("--cursor-x", x + "px");
  document.documentElement.style.setProperty("--cursor-y", y + "px");
});

// ──── Click event ────
document.addEventListener("click", (e) => {
  console.log("e.target:",       e.target);       // Phần tử được click
  console.log("e.currentTarget:", e.currentTarget); // Phần tử gắn listener
  console.log("e.type:",         e.type);         // "click"
});

// ──── Keyboard Events ────
const input = document.querySelector("#search");
input.addEventListener("keydown", (e) => {
  console.log("e.key:",  e.key);  // Ký tự: "a", "Enter", "Backspace"
  console.log("e.code:", e.code); // Phím vật lý: "KeyA", "Enter"
  
  // Phím Enter → tìm kiếm
  if (e.key === "Enter") {
    console.log("Tìm kiếm:", input.value);
  }
  
  // Ctrl + A → chọn tất cả (ngăn mặc định nếu cần)
  if (e.ctrlKey && e.key === "a") {
    console.log("Ctrl+A được nhấn");
  }
});

// ──── target vs currentTarget ────
const container = document.querySelector(".container");
container.addEventListener("click", (e) => {
  // e.target = phần tử con bị click (button, span, etc.)
  // e.currentTarget = .container (luôn là phần tử gắn listener)
  console.log("Bị click:", e.target.tagName);
  console.log("Listener tại:", e.currentTarget.className);
});`,
      },
    ],
  },

  "events-prevent-default": {
    id: "events-prevent-default",
    title: "preventDefault & Form Events",
    category: "DOM Events",
    badge: { text: "Form", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**preventDefault()** là phương thức dùng để **ngăn chặn hành vi mặc định** của trình duyệt khi một sự kiện xảy ra. Bản chất là có những thẻ HTML được lập trình sẵn các hành vi tự động (như thẻ `<a>` tự chuyển trang, thẻ `<form>` tự reload trang khi submit). Hàm này cho phép JS chiếm quyền kiểm soát để xử lý logic tùy chỉnh.",
      },
      {
        type: "table",
        headers: ["Sự Kiện", "Hành Vi Mặc Định", "Dùng preventDefault Khi"],
        rows: [
          ["form submit", "Gửi form và reload/redirect trang", "Muốn xử lý form bằng JS (AJAX)"],
          ["<a> click", "Chuyển hướng đến href", "Muốn ngăn chuyển trang (SPA)"],
          ["Chuột phải", "Hiển thị context menu", "Muốn custom context menu"],
          ["keydown 'Tab'", "Chuyển focus sang phần tử tiếp theo", "Xử lý tab trong code editor"],
          ["checkbox change", "Bật/tắt checkbox", "Kiểm tra điều kiện trước khi thay đổi"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Form Events & Validation",
        code: `// ──── submit event ────
const form = document.querySelector("#login-form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Ngăn form reload trang
  
  const username = form.querySelector("#username").value.trim();
  const password = form.querySelector("#password").value;
  
  // Validation
  if (!username) {
    showError("username", "Vui lòng nhập tên đăng nhập");
    return;
  }
  if (password.length < 6) {
    showError("password", "Mật khẩu phải ít nhất 6 ký tự");
    return;
  }
  
  // Gửi dữ liệu
  console.log("Submit:", { username, password });
  // fetch("/api/login", { method: "POST", body: ... })
});

// ──── input event: phản hồi ngay khi gõ ────
const searchInput = document.querySelector("#search");
searchInput.addEventListener("input", (e) => {
  const query = e.target.value; // Hoặc searchInput.value
  console.log("Đang tìm:", query); // Real-time search
  filterResults(query);
});

// ──── change event: sau khi mất focus ────
const select = document.querySelector("select#city");
select.addEventListener("change", (e) => {
  console.log("Thành phố chọn:", e.target.value);
});

// ──── focus & blur ────
const emailInput = document.querySelector("#email");
emailInput.addEventListener("focus", () => {
  emailInput.parentElement.classList.add("focused");
});
emailInput.addEventListener("blur", () => {
  emailInput.parentElement.classList.remove("focused");
  // Validate khi rời khỏi field
  validateEmail(emailInput.value);
});

// ──── Ngăn link mặc định ────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); // Ngăn cuộn trang
    const target = document.querySelector(link.getAttribute("href"));
    target?.scrollIntoView({ behavior: "smooth" });
  });
});`,
      },
    ],
  },

  "events-propagation": {
    id: "events-propagation",
    title: "Event Bubbling & Capturing",
    category: "DOM Events",
    badge: { text: "Nâng Cao", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Event Propagation (Sự lan truyền sự kiện)** là luồng di chuyển của một sự kiện trong DOM Tree. Bản chất khi bạn click vào một phần tử con, sự kiện không chỉ xảy ra ở đó mà còn **sủi bọt (Bubbling)** dội ngược lên tất cả các phần tử cha của nó (đến tận Document). Hiểu Bubbling giúp kiểm soát luồng sự kiện và tránh lỗi click chồng chéo bằng `stopPropagation()`.",
      },
      {
        type: "table",
        headers: ["Giai Đoạn", "Hướng Di Chuyển", "Mặc Định addEventListener"],
        rows: [
          ["Capturing (Bắt giữ)", "Từ window → document → body → ... → target", "Không (cần option: true)"],
          ["Target", "Tại phần tử đích (nơi sự kiện xảy ra)", "—"],
          ["Bubbling (Nổi bọt)", "Từ target → ... → body → document → window", "Có (mặc định)"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Bubbling, Capturing & stopPropagation",
        code: `// ──── HTML cấu trúc ────
// <div id="grandparent">
//   <div id="parent">
//     <button id="child">Click me</button>
//   </div>
// </div>

const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

// ──── Bubbling (mặc định) ────
// Click vào child → child chạy → parent chạy → grandparent chạy
grandparent.addEventListener("click", () => console.log("Grandparent!"));
parent.addEventListener("click",      () => console.log("Parent!"));
child.addEventListener("click",       () => console.log("Child!"));

// Kết quả khi click vào child:
// "Child!" → "Parent!" → "Grandparent!"

// ──── Capturing: option = true ────
// Chạy TRƯỚC theo thứ tự từ ngoài vào trong
grandparent.addEventListener("click", () => console.log("Grandparent Capture!"), true);
parent.addEventListener("click",      () => console.log("Parent Capture!"),      true);

// ──── stopPropagation ────
// Ngăn sự kiện lan truyền lên cha
child.addEventListener("click", (e) => {
  e.stopPropagation(); // Sự kiện DỪNG TẠI ĐÂY
  console.log("Child! (propagation stopped)");
  // Parent và Grandparent KHÔNG nhận được sự kiện này
});

// ──── stopImmediatePropagation ────
// Ngăn cả các handler KHÁC trên CÙNG phần tử
child.addEventListener("click", (e) => {
  e.stopImmediatePropagation();
  console.log("Handler 1 — sau handler này, handler 2 bị chặn!");
});
child.addEventListener("click", () => {
  console.log("Handler 2 — KHÔNG BAO GIỜ CHẠY nếu Handler 1 dùng stopImmediatePropagation");
});`,
      },
      {
        type: "note",
        text: "**Khi nào dùng Capturing?** Hiếm khi cần thiết trong thực tế. Trường hợp dùng: cần bắt sự kiện trước khi nó đến target (ví dụ: global handler chặn điều hướng trong SPA).",
      },
    ],
  },

  "events-delegation": {
    id: "events-delegation",
    title: "Event Delegation",
    category: "DOM Events",
    badge: { text: "Best Practice", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Event Delegation (Ủy quyền sự kiện)** là một kỹ thuật tối ưu hóa hiệu suất dựa trên tính chất Event Bubbling. Thay vì gắn sự kiện cho hàng trăm phần tử con (tốn bộ nhớ), bản chất của kỹ thuật này là **gắn duy nhất một sự kiện cho phần tử cha**, sau đó dùng `event.target` để xác định chính xác phần tử con nào vừa kích hoạt sự kiện để xử lý.",
      },
      {
        type: "table",
        headers: ["So Sánh", "Gắn trực tiếp từng phần tử", "Event Delegation (Ủy Quyền)"],
        rows: [
          ["Số lượng listener", "N listener (1 cho mỗi phần tử)", "1 listener duy nhất"],
          ["Phần tử thêm động", "❌ Phải gắn listener lại", "✅ Tự động hoạt động"],
          ["Bộ nhớ", "Tốn (N lần)", "Tiết kiệm (1 lần)"],
          ["Phức tạp code", "Đơn giản hơn", "Cần kiểm tra e.target"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Event Delegation — Thực Tế",
        code: `// ──── Bài toán: Danh sách todo có thể thêm/xóa ────
const todoList = document.querySelector("#todo-list");

// ❌ Cách KÉM: Gắn listener cho từng item
// Phần tử thêm sau sẽ KHÔNG có listener!
document.querySelectorAll(".todo-item").forEach(item => {
  item.querySelector(".delete").addEventListener("click", () => {
    item.remove();
  });
});

// ✅ Cách TỐT: Event Delegation
todoList.addEventListener("click", (e) => {
  const target = e.target; // Phần tử bị click
  
  // ── Xóa todo ──
  if (target.matches(".delete-btn")) {
    target.closest(".todo-item").remove();
  }
  
  // ── Đánh dấu hoàn thành ──
  if (target.matches(".todo-checkbox")) {
    target.closest(".todo-item").classList.toggle("completed", target.checked);
  }
  
  // ── Chỉnh sửa ──
  if (target.matches(".edit-btn")) {
    const item = target.closest(".todo-item");
    const textEl = item.querySelector(".todo-text");
    textEl.contentEditable = true;
    textEl.focus();
  }
});

// Thêm item mới → tự động có sự kiện nhờ delegation!
function addTodo(text) {
  const li = document.createElement("li");
  li.className = "todo-item";
  li.innerHTML = \`
    <input type="checkbox" class="todo-checkbox">
    <span class="todo-text">\${text}</span>
    <button class="edit-btn">✏️</button>
    <button class="delete-btn">🗑️</button>
  \`;
  todoList.appendChild(li);
  // ✅ Không cần gắn listener — cha đã xử lý rồi!
}

// ──── Phân biệt e.target với matches & closest ────
// matches(selector): kiểm tra phần tử có khớp selector không
// closest(selector): tìm tổ tiên gần nhất khớp selector (kể cả chính nó)

document.addEventListener("click", (e) => {
  // Xử lý mọi button có data-action trong toàn trang
  if (e.target.matches("[data-action]")) {
    const action = e.target.dataset.action;
    const id = e.target.closest("[data-id]")?.dataset.id;
    console.log(\`Action: \${action}, ID: \${id}\`);
  }
});`,
      },
      {
        type: "tip",
        text: "Dùng **`element.closest(selector)`** để tìm phần tử cha gần nhất khớp với selector. Kết hợp `e.target.matches()` và `closest()` là cặp đôi hoàn hảo cho Event Delegation trong thực tế.",
      },
    ],
  },

  // ─────────── ĐIỀU KIỆN (CONDITIONS) ───────────

  "conditions": {
    id: "conditions",
    title: "Điều Kiện (if / else / switch)",
    category: "Core Fundamentals",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Câu lệnh điều kiện (if / else / switch)** là cơ chế kiểm soát luồng (control flow) cơ bản nhất, cho phép chương trình **phân nhánh logic** dựa trên tính đúng/sai của một biểu thức. Bản chất của điều kiện là đánh giá một giá trị về Boolean (Truthy/Falsy), từ đó quyết định xem một khối code (block) có được thực thi hay bị bỏ qua.",
      },
      {
        type: "subsection",
        title: "1. if / else if / else",
        text: "Cấu trúc điều kiện cơ bản nhất. Thực thi block code khi điều kiện trả về `true`.",
      },
      {
        type: "code",
        language: "javascript",
        label: "if / else if / else",
        code: `const score = 75;

// if đơn giản
if (score >= 50) {
  console.log("Đậu!");
}

// if / else
if (score >= 50) {
  console.log("Đậu!");
} else {
  console.log("Rớt!");
}

// if / else if / else (nhiều nhánh)
if (score >= 90) {
  console.log("Xuất sắc - A");
} else if (score >= 80) {
  console.log("Giỏi - B");
} else if (score >= 70) {
  console.log("Khá - C");
} else if (score >= 50) {
  console.log("Trung bình - D");
} else {
  console.log("Yếu - F");
}
// Kết quả: "Khá - C"

// Điều kiện phức hợp
const age = 20;
const hasID = true;
if (age >= 18 && hasID) {
  console.log("Được vào!");
}

// Nullish Check thực tế
const user = null;
if (user) {
  console.log(user.name);
} else {
  console.log("Chưa đăng nhập");
}`,
      },
      {
        type: "subsection",
        title: "2. switch / case",
        text: "Phù hợp khi so sánh **một biến** với nhiều giá trị cụ thể. Thường dùng thay cho chuỗi `if/else if` dài.",
      },
      {
        type: "code",
        language: "javascript",
        label: "switch / case",
        code: `const day = "Monday";

switch (day) {
  case "Monday":
  case "Tuesday":
  case "Wednesday":
  case "Thursday":
  case "Friday":
    console.log("Ngày làm việc");
    break; // QUAN TRỌNG: break để thoát khỏi switch
  case "Saturday":
  case "Sunday":
    console.log("Cuối tuần!");
    break;
  default: // Trường hợp không khớp với case nào
    console.log("Ngày không hợp lệ");
}

// ──── Ví dụ thực tế: Xử lý HTTP status ────
function handleStatus(status) {
  switch (status) {
    case 200:
      return "OK - Thành công";
    case 201:
      return "Created - Đã tạo";
    case 400:
      return "Bad Request - Yêu cầu không hợp lệ";
    case 401:
      return "Unauthorized - Chưa xác thực";
    case 403:
      return "Forbidden - Không có quyền";
    case 404:
      return "Not Found - Không tìm thấy";
    case 500:
      return "Server Error - Lỗi máy chủ";
    default:
      return \`Mã lỗi không xác định: \${status}\`;
  }
}
console.log(handleStatus(404)); // "Not Found - Không tìm thấy"

// ──── Lưu ý: Quên break gây fall-through ────
const x = 1;
switch (x) {
  case 1:
    console.log("Case 1"); // Chạy
    // Không có break!
  case 2:
    console.log("Case 2"); // Cũng chạy! (fall-through)
    break;
  case 3:
    console.log("Case 3"); // Không chạy
}`,
      },
      {
        type: "table",
        headers: ["So Sánh", "if/else", "switch/case", "Ternary (?:)"],
        rows: [
          ["Dùng khi", "Điều kiện phức tạp, range", "So sánh 1 giá trị với nhiều case", "Điều kiện đơn giản, 1 dòng"],
          ["Điều kiện", "Bất kỳ biểu thức boolean", "So sánh === với giá trị cố định", "Chỉ true/false"],
          ["Khả năng đọc", "Tốt với logic phức tạp", "Tốt với nhiều case cụ thể", "Tốt cho gán giá trị ngắn"],
          ["Performance", "Bình thường", "Nhanh hơn khi nhiều case", "Bình thường"],
        ],
      },
      {
        type: "tip",
        text: "Dùng **`switch`** khi có từ 4 case trở lên với giá trị cố định. Dùng **`if/else`** khi điều kiện phức tạp (range, &&, ||). Dùng **Ternary** khi chỉ cần gán giá trị ngắn gọn.",
      },
    ],
  },

  // ─────────── VÒNG LẶP (LOOPS) ───────────

  "loops": {
    id: "loops",
    title: "Vòng Lặp (for / while / for...of)",
    category: "Core Fundamentals",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Vòng lặp (Loops)** là cơ chế giúp **thực thi lặp đi lặp lại** một khối code miễn là một điều kiện còn đúng. Bản chất của vòng lặp là tự động hóa các tác vụ có tính chu kỳ, tiết kiệm việc phải viết lại code nhiều lần. Mọi vòng lặp đều cần 3 yếu tố: khởi tạo, điều kiện dừng, và bước nhảy (nếu không sẽ gây vô hạn - infinite loop).",
      },
      {
        type: "table",
        headers: ["Vòng Lặp", "Dùng Khi", "Điểm Đặc Biệt"],
        rows: [
          ["for", "Biết trước số lần lặp", "Có bộ đếm i rõ ràng"],
          ["while", "Không biết trước số lần lặp", "Lặp đến khi điều kiện sai"],
          ["do...while", "Phải chạy ít nhất 1 lần", "Kiểm tra điều kiện SAU khi chạy"],
          ["for...of", "Duyệt mảng, string, iterable", "Lấy VALUE của từng phần tử"],
          ["for...in", "Duyệt object", "Lấy KEY (tên thuộc tính)"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "for — Vòng lặp đếm",
        code: `// Cú pháp: for (khởi_tạo; điều_kiện; cập_nhật)
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

// Đếm ngược
for (let i = 5; i > 0; i--) {
  console.log(i); // 5, 4, 3, 2, 1
}

// Duyệt mảng theo index
const fruits = ["táo", "chuối", "cam"];
for (let i = 0; i < fruits.length; i++) {
  console.log(\`[\${i}] \${fruits[i]}\`);
}
// [0] táo
// [1] chuối
// [2] cam

// Bỏ qua số lẻ (dùng continue)
for (let i = 0; i <= 10; i++) {
  if (i % 2 !== 0) continue; // Bỏ qua số lẻ
  console.log(i); // 0, 2, 4, 6, 8, 10
}

// Thoát sớm (dùng break)
for (let i = 0; i < 100; i++) {
  if (i === 5) break; // Dừng khi i = 5
  console.log(i); // 0, 1, 2, 3, 4
}`,
      },
      {
        type: "code",
        language: "javascript",
        label: "while & do...while",
        code: `// ──── while: kiểm tra TRƯỚC khi chạy ────
let count = 0;
while (count < 5) {
  console.log(count); // 0, 1, 2, 3, 4
  count++; // Quan trọng: phải cập nhật biến, tránh vòng lặp vô hạn!
}

// Ví dụ thực tế: Đọc input đến khi hợp lệ
let input;
let attempts = 0;
while (!input || input.trim() === "") {
  // input = prompt("Nhập tên:"); // Trong browser
  input = "An"; // Giả lập
  attempts++;
  if (attempts > 3) break; // An toàn: tránh vòng lặp vô hạn
}

// ──── do...while: chạy ít nhất 1 lần ────
let num = 10;
do {
  console.log(num); // In 10 dù điều kiện sai ngay từ đầu
  num++;
} while (num < 5); // Điều kiện false, nhưng đã chạy 1 lần rồi

// Ứng dụng điển hình của do...while:
// Menu hiển thị ít nhất 1 lần trước khi hỏi tiếp
let choice;
do {
  // Hiển thị menu...
  choice = "quit"; // Giả lập người dùng chọn quit
} while (choice !== "quit");`,
      },
      {
        type: "code",
        language: "javascript",
        label: "for...of & for...in",
        code: `// ──── for...of: lấy VALUE (khuyên dùng nhất cho mảng) ────
const scores = [85, 92, 78, 95, 61];

for (const score of scores) {
  console.log(score); // 85, 92, 78, 95, 61
}

// Duyệt string
for (const char of "Hello") {
  console.log(char); // H, e, l, l, o
}

// Lấy cả index với entries()
const names = ["An", "Bình", "Chi"];
for (const [index, name] of names.entries()) {
  console.log(\`\${index}: \${name}\`);
  // 0: An
  // 1: Bình
  // 2: Chi
}

// ──── for...in: lấy KEY (dùng cho object) ────
const student = { name: "An", age: 20, score: 85 };

for (const key in student) {
  console.log(\`\${key}: \${student[key]}\`);
  // name: An
  // age: 20
  // score: 85
}

// ──── So sánh: for...of vs forEach ────
const arr = [1, 2, 3, 4, 5];

// forEach: không dùng được break/continue
arr.forEach(n => console.log(n));

// for...of: dùng được break/continue
for (const n of arr) {
  if (n === 3) break; // ✅ Dừng được!
  console.log(n); // 1, 2
}

// ⚠️ Tránh dùng for...in với mảng!
// for...in trả về index dạng string, không phải number`,
      },
      {
        type: "note",
        text: "**Quy tắc chọn vòng lặp:** Duyệt **mảng** → dùng `for...of` hoặc array methods (`forEach`, `map`). Duyệt **object** → dùng `for...in` hoặc `Object.entries()`. Cần **index** → dùng `for` truyền thống. Không biết **số lần lặp** → dùng `while`.",
      },
    ],
  },

  // ─────────── CLOSURE ───────────

  "closure": {
    id: "closure",
    title: "Closure (Bao Đóng)",
    category: "Functions",
    badge: { text: "Quan Trọng", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Closure (Bao đóng)** là hiện tượng một hàm **ghi nhớ và có thể truy cập** được phạm vi biến (scope) nơi nó được tạo ra, ngay cả khi hàm đó được thực thi bên ngoài phạm vi gốc. Bản chất của Closure là sự kết hợp giữa một hàm và **môi trường từ vựng (lexical environment)** của nó, giúp tạo ra các biến private và duy trì trạng thái.",
      },
      {
        type: "subsection",
        title: "Cách Closure Hoạt Động",
        text: "Khi một hàm được tạo ra bên trong hàm khác, hàm con sẽ **'đóng gói' (close over)** môi trường biến của hàm cha — tạo thành Closure.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Closure cơ bản",
        code: `// ──── Ví dụ đơn giản nhất ────
function outerFunction() {
  const outerVar = "Tôi thuộc hàm cha"; // Biến của hàm cha

  function innerFunction() {
    // innerFunction "nhớ" outerVar dù outerFunction đã chạy xong!
    console.log(outerVar);
  }

  return innerFunction; // Trả về hàm con
}

const myFunc = outerFunction(); // outerFunction đã chạy xong
myFunc(); // "Tôi thuộc hàm cha" — innerFunction vẫn nhớ outerVar!

// ──── Ví dụ thực tế: Bộ đếm (Counter) ────
function createCounter() {
  let count = 0; // Biến private, bên ngoài không truy cập trực tiếp được

  return {
    increment() { count++; },
    decrement() { count--; },
    getCount()  { return count; },
    reset()     { count = 0; },
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
console.log(counter.getCount()); // 3
counter.decrement();
console.log(counter.getCount()); // 2

// Mỗi lần gọi tạo ra một closure RIÊNG BIỆT
const counter1 = createCounter();
const counter2 = createCounter();
counter1.increment();
counter1.increment();
console.log(counter1.getCount()); // 2
console.log(counter2.getCount()); // 0 — Hoàn toàn độc lập!`,
      },
      {
        type: "code",
        language: "javascript",
        label: "Closure thực tế — Factory Function",
        code: `// ──── Factory Function: Tạo ra nhiều đối tượng tương tự ────
function createMultiplier(multiplier) {
  // multiplier được "đóng gói" trong closure
  return function(number) {
    return number * multiplier;
  };
}

const double  = createMultiplier(2);
const triple  = createMultiplier(3);
const times10 = createMultiplier(10);

console.log(double(5));   // 10
console.log(triple(5));   // 15
console.log(times10(5));  // 50

// ──── Closure với tham số mặc định ────
function createGreeter(greeting) {
  return function(name) {
    return \`\${greeting}, \${name}!\`;
  };
}

const sayHello = createGreeter("Xin chào");
const sayHey   = createGreeter("Hey");

console.log(sayHello("An"));  // "Xin chào, An!"
console.log(sayHey("Bình")); // "Hey, Bình!"

// ──── Module Pattern: Ẩn dữ liệu nội bộ ────
const ShoppingCart = (function() {
  const items = []; // Private — bên ngoài không truy cập trực tiếp
  let total = 0;    // Private

  return {
    addItem(name, price) {
      items.push({ name, price });
      total += price;
    },
    removeItem(name) {
      const idx = items.findIndex(i => i.name === name);
      if (idx > -1) {
        total -= items[idx].price;
        items.splice(idx, 1);
      }
    },
    getTotal() { return total; },
    getItems() { return [...items]; }, // Trả về bản sao
  };
})(); // IIFE — tự gọi ngay lập tức

ShoppingCart.addItem("Áo", 200000);
ShoppingCart.addItem("Quần", 350000);
console.log(ShoppingCart.getTotal()); // 550000
console.log(ShoppingCart.getItems()); // [{name:"Áo",price:200000}, ...]`,
      },
      {
        type: "warning",
        text: "**Lỗi Closure phổ biến với vòng lặp `var`:** Khi dùng `var` trong vòng lặp và tạo closure, tất cả closures sẽ chia sẻ CÙNG một biến `i`. Giải pháp: dùng `let` (block scope) hoặc IIFE.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Lỗi Closure với var — Giải pháp dùng let",
        code: `// ❌ Bug phổ biến với var
const funcs = [];
for (var i = 0; i < 3; i++) {
  funcs.push(function() { return i; });
}
console.log(funcs[0]()); // 3 ← Sai! Mong đợi 0
console.log(funcs[1]()); // 3 ← Sai! Mong đợi 1
console.log(funcs[2]()); // 3 ← Đúng nhưng vì lý do sai
// var i là dùng chung, khi vòng lặp xong i = 3

// ✅ Giải pháp 1: Dùng let (Block Scope)
const funcs2 = [];
for (let i = 0; i < 3; i++) {
  funcs2.push(function() { return i; });
}
console.log(funcs2[0]()); // 0 ✅
console.log(funcs2[1]()); // 1 ✅
console.log(funcs2[2]()); // 2 ✅
// let tạo một biến i MỚI cho mỗi lần lặp

// ✅ Giải pháp 2: IIFE (cách cũ trước khi có let)
const funcs3 = [];
for (var i = 0; i < 3; i++) {
  funcs3.push((function(j) {
    return function() { return j; };
  })(i)); // Truyền i vào IIFE ngay lập tức, tạo bản sao j
}
console.log(funcs3[0]()); // 0 ✅`,
      },
    ],
  },

  // ─────────── MATH & NUMBER ───────────

  "math-number": {
    id: "math-number",
    title: "Math & Number Methods",
    category: "Primitive Structures",
    badge: { text: "Reference", color: "gray" },
    content: [
      {
        type: "concept",
        text: "**Math & Number Methods** là các công cụ cung cấp sẵn để xử lý tính toán số học. Trong JS, mọi số đều là kiểu Number (dạng dấu phẩy động 64-bit IEEE 754), nên đôi khi sẽ có sai số khi tính toán số thập phân. Đối tượng `Math` cung cấp các hàm toán học (như làm tròn, ngẫu nhiên), còn `Number` chứa các phương thức xử lý cấu trúc số.",
      },
      {
        type: "subsection",
        title: "Math Object — Các hàm thường dùng",
      },
      {
        type: "table",
        headers: ["Hàm", "Mô Tả", "Ví Dụ"],
        rows: [
          ["Math.round(x)", "Làm tròn đến số nguyên gần nhất", "Math.round(4.5) → 5"],
          ["Math.floor(x)", "Làm tròn XUỐNG (số nguyên nhỏ hơn)", "Math.floor(4.9) → 4"],
          ["Math.ceil(x)", "Làm tròn LÊN (số nguyên lớn hơn)", "Math.ceil(4.1) → 5"],
          ["Math.trunc(x)", "Cắt bỏ phần thập phân (không làm tròn)", "Math.trunc(-4.9) → -4"],
          ["Math.abs(x)", "Giá trị tuyệt đối", "Math.abs(-7) → 7"],
          ["Math.max(...args)", "Giá trị lớn nhất", "Math.max(1,5,3) → 5"],
          ["Math.min(...args)", "Giá trị nhỏ nhất", "Math.min(1,5,3) → 1"],
          ["Math.pow(x, y)", "Lũy thừa x^y (hoặc dùng x**y)", "Math.pow(2,10) → 1024"],
          ["Math.sqrt(x)", "Căn bậc hai", "Math.sqrt(16) → 4"],
          ["Math.random()", "Số thực ngẫu nhiên [0, 1)", "Math.random() → 0.742..."],
          ["Math.PI", "Hằng số π", "Math.PI → 3.14159..."],
          ["Math.log(x)", "Logarithm tự nhiên (ln)", "Math.log(Math.E) → 1"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Math — Ứng dụng thực tế",
        code: `// ──── Số ngẫu nhiên trong khoảng ────
// Số nguyên ngẫu nhiên từ min đến max (bao gồm cả 2 đầu)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomInt(1, 10));   // Từ 1 đến 10
console.log(randomInt(0, 100));  // Từ 0 đến 100

// Xáo trộn mảng (Fisher-Yates Shuffle)
function shuffle(arr) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]]; // Swap
  }
  return result;
}
console.log(shuffle([1, 2, 3, 4, 5])); // [3, 1, 5, 2, 4]

// ──── Làm tròn số ────
console.log(Math.round(4.4));  // 4
console.log(Math.round(4.5));  // 5
console.log(Math.floor(4.9));  // 4 — Xuống
console.log(Math.ceil(4.1));   // 5 — Lên
console.log(Math.trunc(-4.9)); // -4 — Cắt thập phân

// ──── Giá trị lớn nhất / nhỏ nhất từ mảng ────
const scores = [85, 92, 78, 95, 61];
console.log(Math.max(...scores)); // 95
console.log(Math.min(...scores)); // 61

// ──── Tính toán thực tế ────
const radius = 5;
const area = Math.PI * Math.pow(radius, 2);
console.log(\`Diện tích: \${area.toFixed(2)} cm²\`); // "78.54 cm²"

const hypotenuse = Math.sqrt(Math.pow(3, 2) + Math.pow(4, 2));
console.log(hypotenuse); // 5 (Định lý Pythagoras)`,
      },
      {
        type: "subsection",
        title: "Number Methods — Định dạng và kiểm tra số",
      },
      {
        type: "table",
        headers: ["Method", "Mô Tả", "Ví Dụ"],
        rows: [
          ["num.toFixed(n)", "Làm tròn n chữ số thập phân, trả về String", "(3.14159).toFixed(2) → \"3.14\""],
          ["num.toString(base)", "Chuyển số sang string (theo hệ cơ số)", "(255).toString(16) → \"ff\""],
          ["num.toLocaleString(locale)", "Định dạng số theo ngôn ngữ", "(1000000).toLocaleString() → \"1,000,000\""],
          ["Number.isInteger(x)", "Kiểm tra có phải số nguyên không", "Number.isInteger(4.0) → true"],
          ["Number.isFinite(x)", "Kiểm tra có phải số hữu hạn không", "Number.isFinite(Infinity) → false"],
          ["Number.isNaN(x)", "Kiểm tra NaN (không ép kiểu)", "Number.isNaN('abc') → false"],
          ["Number.parseInt(x)", "Giống parseInt() toàn cục", "Number.parseInt('42px') → 42"],
          ["Number.MAX_SAFE_INTEGER", "Số nguyên an toàn lớn nhất", "9007199254740991"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Number Methods — Thực tế",
        code: `// ──── toFixed: định dạng số thập phân ────
const price = 123456.789;
console.log(price.toFixed(0)); // "123457" (làm tròn)
console.log(price.toFixed(2)); // "123456.79"
console.log(price.toFixed(4)); // "123456.7890"
// Lưu ý: toFixed() trả về STRING!
console.log(typeof price.toFixed(2)); // "string"

// ──── toLocaleString: định dạng tiền tệ ────
const amount = 1500000;
console.log(amount.toLocaleString("vi-VN"));                      // "1.500.000"
console.log(amount.toLocaleString("vi-VN", { style: "currency", currency: "VND" })); // "1.500.000 ₫"
console.log(amount.toLocaleString("en-US", { style: "currency", currency: "USD" })); // "$1,500,000.00"

// ──── Kiểm tra số ────
console.log(Number.isInteger(42));     // true
console.log(Number.isInteger(42.0));   // true (42.0 === 42)
console.log(Number.isInteger(42.5));   // false
console.log(Number.isFinite(42));      // true
console.log(Number.isFinite(Infinity));// false
console.log(Number.isFinite(NaN));     // false

// ──── Phân biệt isNaN() và Number.isNaN() ────
console.log(isNaN("hello"));        // true (ép kiểu trước)
console.log(Number.isNaN("hello")); // false (không ép kiểu)
console.log(Number.isNaN(NaN));     // true

// ──── Chuyển đổi hệ cơ số ────
console.log((255).toString(2));   // "11111111" (nhị phân)
console.log((255).toString(8));   // "377" (bát phân)
console.log((255).toString(16));  // "ff" (thập lục phân)
console.log(parseInt("ff", 16));  // 255 (hex về decimal)`,
      },
    ],
  },

  // ─────────── MAP & SET ───────────

  "map-set": {
    id: "map-set",
    title: "Map & Set",
    category: "Complex Structures",
    badge: { text: "ES6", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Map & Set** là hai cấu trúc dữ liệu kiểu Collection được ES6 giới thiệu để giải quyết các hạn chế của Object và Array. **Map** lưu trữ dữ liệu theo cặp Key-Value nhưng cho phép Key là *bất kỳ kiểu dữ liệu nào* (thay vì chỉ String/Symbol như Object). **Set** là tập hợp các giá trị *duy nhất* (không trùng lặp), rất hữu ích để loại bỏ phần tử trùng trong mảng.",
      },
      {
        type: "subsection",
        title: "Map — Bản đồ key-value",
        text: "**Map** giống Object nhưng mạnh hơn: **key có thể là bất kỳ kiểu dữ liệu nào** (kể cả object, function), duy trì thứ tự chèn, và có `size` property.",
      },
      {
        type: "table",
        headers: ["Method / Property", "Mô Tả", "Ví Dụ"],
        rows: [
          ["new Map()", "Tạo Map mới (có thể từ mảng [[k,v]])", "new Map([[\"a\", 1]])"],
          ["map.set(key, value)", "Thêm hoặc cập nhật cặp key-value", "map.set(\"name\", \"An\")"],
          ["map.get(key)", "Lấy giá trị theo key", "map.get(\"name\") → \"An\""],
          ["map.has(key)", "Kiểm tra key có tồn tại không", "map.has(\"name\") → true"],
          ["map.delete(key)", "Xóa một cặp key-value", "map.delete(\"name\")"],
          ["map.clear()", "Xóa toàn bộ Map", "map.clear()"],
          ["map.size", "Số lượng cặp key-value", "map.size → 3"],
          ["map.keys()", "Iterator tất cả keys", "for (k of map.keys())"],
          ["map.values()", "Iterator tất cả values", "for (v of map.values())"],
          ["map.entries()", "Iterator tất cả [key, value]", "for ([k,v] of map)"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Map — Tất cả cách dùng",
        code: `// ──── Tạo và thao tác Map ────
const userMap = new Map();

// set: Thêm cặp key-value
userMap.set("name", "Nguyen Van An");
userMap.set("age", 25);
userMap.set("city", "Ho Chi Minh");

// get: Lấy giá trị
console.log(userMap.get("name")); // "Nguyen Van An"
console.log(userMap.get("age"));  // 25
console.log(userMap.get("job"));  // undefined (không có)

// has: Kiểm tra
console.log(userMap.has("city")); // true
console.log(userMap.has("job"));  // false

// size
console.log(userMap.size); // 3

// delete
userMap.delete("city");
console.log(userMap.size); // 2

// ──── Key có thể là bất kỳ kiểu nào ────
const objKey = { id: 1 };
const funcKey = () => {};
const map2 = new Map();
map2.set(objKey, "Dữ liệu theo object");
map2.set(funcKey, "Dữ liệu theo function");
map2.set(42, "Dữ liệu theo số");
map2.set(true, "Dữ liệu theo boolean");

console.log(map2.get(objKey));  // "Dữ liệu theo object"
console.log(map2.get(42));      // "Dữ liệu theo số"

// ──── Duyệt Map ────
const scoreMap = new Map([
  ["An", 85],
  ["Bình", 92],
  ["Chi", 78],
]);

for (const [name, score] of scoreMap) {
  console.log(\`\${name}: \${score} điểm\`);
}

// Chuyển Map thành Array
const entries = [...scoreMap.entries()]; // [["An",85], ["Bình",92], ...]
const keys    = [...scoreMap.keys()];    // ["An", "Bình", "Chi"]
const values  = [...scoreMap.values()];  // [85, 92, 78]

// ──── Map vs Object ────
// Dùng Map khi: key là kiểu không phải string, cần biết size nhanh, cần duyệt theo thứ tự chèn
// Dùng Object khi: làm việc với JSON, cần dot notation, key là string cố định`,
      },
      {
        type: "subsection",
        title: "Set — Tập hợp không trùng lặp",
        text: "**Set** là tập hợp các giá trị **duy nhất** (không có giá trị trùng lặp). Tự động loại bỏ các phần tử bị trùng.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Set — Tất cả cách dùng",
        code: `// ──── Tạo Set ────
const mySet = new Set();

mySet.add(1);
mySet.add(2);
mySet.add(3);
mySet.add(2); // Trùng — bị bỏ qua!
mySet.add(1); // Trùng — bị bỏ qua!

console.log(mySet);      // Set(3) {1, 2, 3}
console.log(mySet.size); // 3 (không phải 5)

// has: Kiểm tra
console.log(mySet.has(2)); // true
console.log(mySet.has(5)); // false

// delete
mySet.delete(2);
console.log(mySet); // Set(2) {1, 3}

// ──── Ứng dụng thực tế nhất: Loại bỏ phần tử trùng lặp ────
const numbers = [1, 2, 3, 2, 4, 3, 5, 1, 4];
const unique = [...new Set(numbers)];
console.log(unique); // [1, 2, 3, 4, 5]

// Loại bỏ string trùng lặp
const tags = ["js", "css", "html", "js", "react", "css"];
const uniqueTags = [...new Set(tags)];
console.log(uniqueTags); // ["js", "css", "html", "react"]

// ──── Duyệt Set ────
const colorSet = new Set(["red", "green", "blue"]);
for (const color of colorSet) {
  console.log(color); // "red", "green", "blue"
}
colorSet.forEach(color => console.log(color));

// ──── Phép toán tập hợp ────
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

// Union (Hợp): tất cả phần tử của cả 2
const union = new Set([...setA, ...setB]);
console.log([...union]); // [1, 2, 3, 4, 5, 6]

// Intersection (Giao): phần tử có trong cả 2
const intersection = new Set([...setA].filter(x => setB.has(x)));
console.log([...intersection]); // [3, 4]

// Difference (Hiệu): phần tử trong A nhưng không trong B
const difference = new Set([...setA].filter(x => !setB.has(x)));
console.log([...difference]); // [1, 2]`,
      },
      {
        type: "table",
        headers: ["So Sánh", "Array", "Set", "Object", "Map"],
        rows: [
          ["Cho phép trùng", "✅ Có", "❌ Không", "❌ Key duy nhất", "❌ Key duy nhất"],
          ["Thứ tự", "✅ Có (index)", "✅ Thứ tự chèn", "⚠️ Không đảm bảo", "✅ Thứ tự chèn"],
          ["Tìm kiếm", "O(n) includes()", "O(1) has()", "O(1) trực tiếp", "O(1) get()"],
          ["Key type", "Chỉ số (number)", "Không có key", "Chỉ string/Symbol", "Bất kỳ kiểu nào"],
          ["Dùng khi", "Danh sách có thứ tự", "Lưu giá trị duy nhất", "Dữ liệu đơn giản", "Key phức tạp"],
        ],
      },
    ],
  },

  // ─────────── JSON ───────────

  "json": {
    id: "json",
    title: "JSON (parse / stringify)",
    category: "Complex Structures",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**JSON (JavaScript Object Notation)** là một định dạng văn bản siêu nhẹ dùng để **lưu trữ và trao đổi dữ liệu**. Bản chất JSON là chuỗi (string) được viết tuân theo cú pháp giống hệt Object của JS, giúp dữ liệu có thể dễ dàng truyền tải qua mạng (Network) giữa các ngôn ngữ lập trình khác nhau mà không bị phụ thuộc vào JavaScript.",
      },
      {
        type: "table",
        headers: ["Phương Thức", "Chức Năng", "Input → Output"],
        rows: [
          ["JSON.stringify(value)", "JS → JSON String (Serialization)", "Object/Array → String"],
          ["JSON.parse(string)", "JSON String → JS (Deserialization)", "String → Object/Array"],
        ],
      },
      {
        type: "note",
        text: "**Quy tắc JSON:** Key phải là **chuỗi có dấu nháy kép**. Giá trị hợp lệ: `string`, `number`, `boolean`, `null`, `array`, `object`. **Không hỗ trợ:** `undefined`, `function`, `Date`, `Symbol`, `BigInt`.",
      },
      {
        type: "code",
        language: "javascript",
        label: "JSON.stringify — JS → String",
        code: `const student = {
  name: "Nguyen Van An",
  age: 20,
  scores: [85, 92, 78],
  address: { city: "HCM", district: "Q1" },
  isStudent: true,
  graduated: null,
};

// Cơ bản: chuyển sang JSON string
const jsonStr = JSON.stringify(student);
console.log(jsonStr);
// {"name":"Nguyen Van An","age":20,"scores":[85,92,78],...}
console.log(typeof jsonStr); // "string"

// Với indent: dễ đọc hơn (dùng khi log để debug)
const pretty = JSON.stringify(student, null, 2);
console.log(pretty);
// {
//   "name": "Nguyen Van An",
//   "age": 20,
//   ...
// }

// ──── Các kiểu dữ liệu bị xử lý đặc biệt ────
const data = {
  name: "An",
  fn: function() {},          // ← Bị bỏ qua hoàn toàn
  undef: undefined,           // ← Bị bỏ qua hoàn toàn
  sym: Symbol("id"),          // ← Bị bỏ qua hoàn toàn
  date: new Date(),           // ← Chuyển thành ISO string
  nullVal: null,              // ← Giữ nguyên null
};
console.log(JSON.stringify(data));
// {"name":"An","date":"2024-01-15T...","nullVal":null}

// ──── Replacer: lọc thuộc tính cần thiết ────
const filtered = JSON.stringify(student, ["name", "age"]);
console.log(filtered); // {"name":"Nguyen Van An","age":20}`,
      },
      {
        type: "code",
        language: "javascript",
        label: "JSON.parse — String → JS & Ứng dụng thực tế",
        code: `// ──── JSON.parse: Chuyển JSON string thành JS ────
const jsonStr = '{"name":"An","age":20,"scores":[85,92,78]}';

const parsed = JSON.parse(jsonStr);
console.log(parsed.name);   // "An"
console.log(parsed.age);    // 20 (number)
console.log(parsed.scores); // [85, 92, 78]
console.log(typeof parsed); // "object"

// ──── Error Handling khi parse ────
function safeJsonParse(str) {
  try {
    return JSON.parse(str);
  } catch (error) {
    console.error("JSON không hợp lệ:", error.message);
    return null;
  }
}

console.log(safeJsonParse('{"a":1}'));    // {a: 1} ✅
console.log(safeJsonParse("invalid"));   // null ❌ (in error)
console.log(safeJsonParse("undefined")); // null ❌ (in error)

// ──── Deep Clone Object bằng JSON ────
// Cách đơn giản nhất để clone object lồng nhau (không bị tham chiếu)
const original = { a: 1, b: { c: 2 }, d: [1, 2, 3] };
const deepClone = JSON.parse(JSON.stringify(original));

deepClone.b.c = 999;
console.log(original.b.c);  // 2 ← Không bị ảnh hưởng!
console.log(deepClone.b.c); // 999
// ⚠️ Chú ý: Cách này không clone được function, Date, undefined

// ──── Lưu/Đọc từ localStorage ────
const settings = { theme: "dark", lang: "vi", fontSize: 16 };

// Lưu object vào localStorage
localStorage.setItem("settings", JSON.stringify(settings));

// Đọc và parse lại
const saved = localStorage.getItem("settings");
const loadedSettings = saved ? JSON.parse(saved) : {};
console.log(loadedSettings.theme); // "dark"

// ──── Làm việc với API (Fetch) ────
async function fetchUser(id) {
  const response = await fetch(\`/api/users/\${id}\`);
  // response.json() tự động gọi JSON.parse()
  const user = await response.json();
  console.log(user);
}

// Gửi dữ liệu lên server
async function createUser(userData) {
  const response = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData), // Phải stringify trước khi gửi
  });
  return response.json();
}`,
      },
    ],
  },

  // ─────────── WEB STORAGE ───────────

  "web-storage": {
    id: "web-storage",
    title: "localStorage & sessionStorage",
    category: "BOM",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Web Storage (localStorage & sessionStorage)** là cơ chế lưu trữ dữ liệu dạng Key-Value ngay trên trình duyệt người dùng (Client-side). Khác với Cookie, Web Storage có dung lượng lớn hơn (~5MB) và không tự động gửi lên server mỗi lần request. `localStorage` lưu vĩnh viễn, còn `sessionStorage` sẽ bị xóa khi đóng tab.",
      },
      {
        type: "table",
        headers: ["So Sánh", "localStorage", "sessionStorage", "Cookie"],
        rows: [
          ["Dung lượng", "~5-10 MB", "~5 MB", "~4 KB"],
          ["Thời gian tồn tại", "Vĩnh viễn (đến khi xóa)", "Đến khi đóng tab/trình duyệt", "Có thể đặt expires"],
          ["Scope", "Cùng domain", "Cùng tab", "Cùng domain (gửi lên server)"],
          ["Gửi lên server", "❌ Không", "❌ Không", "✅ Có (theo mỗi request)"],
          ["Truy cập JS", "✅ Dễ dàng", "✅ Dễ dàng", "✅ Nhưng phức tạp hơn"],
          ["Dùng khi", "Theme, settings, token", "Form data tạm, wizard steps", "Authentication (server-side)"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "localStorage — API đầy đủ",
        code: `// ──── 4 phương thức cơ bản ────
// 1. Lưu dữ liệu
localStorage.setItem("username", "NguyenVanAn");
localStorage.setItem("theme", "dark");
localStorage.setItem("fontSize", "16"); // Luôn lưu dạng STRING!

// 2. Đọc dữ liệu
const username = localStorage.getItem("username");
const theme = localStorage.getItem("theme");
const missing = localStorage.getItem("nonExistent"); // null

console.log(username); // "NguyenVanAn"
console.log(theme);    // "dark"
console.log(missing);  // null

// 3. Xóa một key
localStorage.removeItem("fontSize");

// 4. Xóa toàn bộ
// localStorage.clear(); // Cẩn thận khi dùng!

// ──── Quan trọng: Lưu Object phải dùng JSON ────
const user = { name: "An", age: 20, roles: ["admin", "user"] };

// Sai: lưu trực tiếp object
localStorage.setItem("user_wrong", user);
console.log(localStorage.getItem("user_wrong")); // "[object Object]" ❌

// Đúng: stringify trước khi lưu
localStorage.setItem("user", JSON.stringify(user));
const savedUser = JSON.parse(localStorage.getItem("user"));
console.log(savedUser.name); // "An" ✅
console.log(savedUser.roles); // ["admin", "user"] ✅

// ──── Thông tin về storage ────
console.log(localStorage.length);  // Số lượng items
console.log(localStorage.key(0));   // Tên key đầu tiên`,
      },
      {
        type: "code",
        language: "javascript",
        label: "Ứng Dụng Thực Tế — Dark Mode & User Preferences",
        code: `// ──── Helper functions an toàn (khuyên dùng) ────
const Storage = {
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("Không thể lưu vào localStorage:", e);
    }
  },

  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  },

  remove(key) { localStorage.removeItem(key); },
  clear()     { localStorage.clear(); },
};

// ──── Dark Mode ────
const themeToggle = document.getElementById("theme-toggle");

// Khôi phục theme khi load trang
const savedTheme = Storage.get("theme", "light");
document.documentElement.setAttribute("data-theme", savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const newTheme = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  Storage.set("theme", newTheme);
});

// ──── Lưu form data tạm thời ────
const form = document.querySelector("#register-form");
const inputs = form.querySelectorAll("input");

// Tự động lưu khi user gõ
inputs.forEach(input => {
  // Khôi phục giá trị đã lưu
  const saved = sessionStorage.getItem(\`form_\${input.name}\`);
  if (saved) input.value = saved;

  // Lưu khi thay đổi (dùng sessionStorage vì chỉ cần trong phiên)
  input.addEventListener("input", () => {
    sessionStorage.setItem(\`form_\${input.name}\`, input.value);
  });
});

// Xóa khi submit thành công
form.addEventListener("submit", (e) => {
  e.preventDefault();
  // ...xử lý form...
  inputs.forEach(input => sessionStorage.removeItem(\`form_\${input.name}\`));
});

// ──── Giỏ hàng đơn giản ────
const Cart = {
  get items() { return Storage.get("cart", []); },
  
  add(product) {
    const items = this.items;
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.qty++;
    } else {
      items.push({ ...product, qty: 1 });
    }
    Storage.set("cart", items);
  },

  remove(productId) {
    const items = this.items.filter(i => i.id !== productId);
    Storage.set("cart", items);
  },

  get total() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },
};

Cart.add({ id: 1, name: "Áo", price: 200000 });
Cart.add({ id: 2, name: "Quần", price: 350000 });
console.log(Cart.total); // 550000
console.log(Cart.items); // Vẫn có sau khi reload!`,
      },
      {
        type: "warning",
        text: "**Không lưu dữ liệu nhạy cảm** (mật khẩu, thẻ tín dụng) vào localStorage/sessionStorage vì chúng có thể bị đọc bởi JavaScript bất kỳ trên cùng domain (nguy cơ XSS). Dùng HttpOnly Cookie cho authentication token.",
      },
    ],
  },
};
