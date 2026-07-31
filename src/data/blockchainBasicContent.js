// ============================================================
//  Nhập Môn Blockchain Dev — Course 2 (Chương 10–13)
//  Solidity Language | Solidity Advanced | Security | OpenZeppelin
// ============================================================

export const navigationData = [
  {
    id: "ch10-solidity-language",
    title: "Chương 10: Solidity Language",
    icon: "Code2",
    topics: [
      { id: "sol-file-structure", title: "Cấu Trúc File Solidity" },
      { id: "sol-variables", title: "Biến & Kiểu Dữ Liệu" },
      { id: "sol-visibility", title: "Visibility & Scope" },
      { id: "sol-constructor-modifier", title: "Constructor & Modifier" },
      { id: "sol-event-mapping", title: "Event & Mapping" },
      { id: "sol-storage-memory", title: "Storage, Memory & Calldata" },
      { id: "sol-contract-interaction", title: "Tương Tác Giữa Contract" },
      { id: "sol-receive-fallback", title: "Receive & Fallback" },
      { id: "sol-gas-opt", title: "Gas Optimization Cơ Bản" },
      { id: "sol-enterprise-convention", title: "Enterprise Code Convention" },
    ],
  },
  {
    id: "ch11-solidity-advanced",
    title: "Chương 11: Solidity Advanced",
    icon: "Binary",
    topics: [
      { id: "adv-inheritance", title: "Inheritance & Abstract Contract" },
      { id: "adv-interface-library", title: "Interface & Library" },
      { id: "adv-virtual-override", title: "Virtual, Override & Using For" },
      { id: "adv-immutable-constant-error", title: "Immutable, Constant & Custom Error" },
      { id: "adv-abi-function-selector", title: "Function Selector & ABI Encode/Decode" },
    ],
  },
  {
    id: "ch12-security",
    title: "Chương 12: Smart Contract Security",
    icon: "Shield",
    topics: [
      { id: "sec-mindset", title: "Tư Duy Bảo Mật & Zero Trust" },
      { id: "sec-reentrancy", title: "Reentrancy Attack" },
      { id: "sec-overflow-access", title: "Overflow & Access Control" },
      { id: "sec-frontrun-flashloan", title: "Front Running & Flash Loan" },
      { id: "sec-oracle-replay", title: "Oracle Manipulation & Signature Replay" },
      { id: "sec-dos-misc", title: "DOS, Timestamp & Randomness" },
      { id: "sec-design-patterns", title: "CEI, Pausable, Timelock, Multisig" },
      { id: "sec-audit-tools", title: "Audit Process & Công Cụ" },
      { id: "sec-checklist", title: "Security Checklist Trước Khi Deploy" },
    ],
  },
  {
    id: "ch13-openzeppelin",
    title: "Chương 13: OpenZeppelin",
    icon: "Shield",
    topics: [
      { id: "oz-ownable", title: "Ownable" },
      { id: "oz-access-control", title: "AccessControl" },
      { id: "oz-pausable-reentrancy", title: "Pausable & ReentrancyGuard" },
      { id: "oz-erc20", title: "ERC20" },
      { id: "oz-erc721", title: "ERC721" },
      { id: "oz-erc1155", title: "ERC1155" },
    ],
  },
];

export const sections = {
  // ─────────────────────────────────────────────────────────────
  //  CH10: SOLIDITY LANGUAGE
  // ─────────────────────────────────────────────────────────────

  "sol-file-structure": {
    id: "sol-file-structure",
    title: "Cấu Trúc File Solidity",
    category: "Chương 10: Solidity Language",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "Mỗi file Solidity (`.sol`) có cấu trúc bắt buộc gồm: License, Pragma, Imports, rồi đến khai báo Contract. Tuân thủ đúng cấu trúc là yêu cầu bắt buộc để compiler xử lý.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Cấu Trúc File Chuẩn",
        code: `// SPDX-License-Identifier: MIT          // 1. License
pragma solidity ^0.8.30;               // 2. Pragma

import "@openzeppelin/contracts/access/Ownable.sol"; // 3. Import

// 4. Contract Declaration
contract MyContract is Ownable {

    // 5. State Variables
    uint256 public totalSupply;
    address private owner;

    // 6. Events
    event Minted(address indexed to, uint256 amount);

    // 7. Modifiers
    modifier onlyAdmin() {
        require(msg.sender == owner, "Not admin");
        _;
    }

    // 8. Constructor
    constructor(uint256 _supply) Ownable(msg.sender) {
        totalSupply = _supply;
    }

    // 9. Functions
    function mint(address to, uint256 amount) external onlyOwner {
        totalSupply += amount;
        emit Minted(to, amount);
    }
}`,
      },
      {
        type: "list",
        items: [
          "**SPDX-License-Identifier:** Khai báo license (MIT, GPL-3.0...). Không có → compiler cảnh báo",
          "**pragma solidity ^0.8.30:** `^` nghĩa là chấp nhận 0.8.x, không chấp nhận 0.9.x+",
          "**import:** Nhập library (OpenZeppelin, interface từ file khác)",
          "**contract:** Khai báo contract — tương tự class trong OOP",
        ],
      },
    ],
  },

  "sol-variables": {
    id: "sol-variables",
    title: "Biến & Kiểu Dữ Liệu",
    category: "Chương 10: Solidity Language",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "Solidity là ngôn ngữ **statically typed** (kiểu dữ liệu được khai báo tường minh). Mọi biến đều có kiểu dữ liệu cố định và không thể thay đổi runtime.",
      },
      {
        type: "table",
        headers: ["Nhóm", "Kiểu", "Đặc Điểm"],
        rows: [
          ["Số nguyên", "`uint8` đến `uint256`, `int8` đến `int256`", "`uint256` phổ biến nhất. Solidity 0.8+ tự check overflow."],
          ["Boolean", "`bool`", "`true` / `false`. Tốn 1 bit nhưng EVM lưu 32 bytes."],
          ["Address", "`address`, `address payable`", "`address payable` mới gửi ETH được."],
          ["Bytes", "`bytes1` đến `bytes32`, `bytes`", "`bytes32` fix-size — rẻ hơn dynamic `bytes`."],
          ["String", "`string`", "Dynamic size — tốn gas hơn `bytes`."],
          ["Array", "`uint[]`, `uint[5]`", "Dynamic array vs Fixed-size array."],
          ["Mapping", "`mapping(key => value)`", "Hash map — không iterate được, không có length."],
          ["Struct", "`struct`", "Group nhiều field cùng nhau."],
          ["Enum", "`enum`", "Tập hợp giá trị hữu hạn — compile thành uint."],
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "Ví Dụ Các Kiểu Dữ Liệu",
        code: `contract DataTypes {
    uint256 public count = 0;
    bool public isPaused = false;
    address public owner;
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    string public name = "MyContract";

    uint256[] public numbers;          // dynamic array
    uint256[10] public fixedArr;       // fixed-size array

    mapping(address => uint256) public balances;

    struct User {
        string name;
        uint256 age;
        bool isActive;
    }
    mapping(address => User) public users;

    enum Status { Pending, Active, Closed }
    Status public status;
}`,
      },
      {
        type: "note",
        text: "**Junior Mistake:** Dùng `string` khi chỉ cần `bytes32` — tốn gas hơn rất nhiều. Dùng `uint256` thay vì `uint8` cho state variable — EVM đọc 32 bytes, dùng nhỏ hơn cũng tốn tương tự, chỉ tiết kiệm khi packing trong struct.",
      },
    ],
  },

  "sol-visibility": {
    id: "sol-visibility",
    title: "Visibility & Scope",
    category: "Chương 10: Solidity Language",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Visibility** kiểm soát ai có thể gọi function hoặc đọc biến. Là lớp bảo vệ đầu tiên của Smart Contract. Khai báo sai visibility = lỗ hổng bảo mật nghiêm trọng.",
      },
      {
        type: "table",
        headers: ["Visibility", "Ai Gọi Được?", "Dùng Cho"],
        rows: [
          ["`public`", "Ai cũng gọi được (external + internal)", "State variables, hàm phổ biến nhất"],
          ["`external`", "Chỉ gọi từ bên ngoài — không gọi nội bộ bằng `this.f()` trừ khi dùng `this`", "Hàm chỉ dùng bởi user/contract khác — rẻ gas hơn `public`"],
          ["`internal`", "Contract hiện tại + Contract kế thừa", "Hàm logic nội bộ, base contract"],
          ["`private`", "Chỉ contract hiện tại — không kế thừa", "Hàm/biến tuyệt đối không chia sẻ"],
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "Visibility Best Practices",
        code: `contract Visibility {
    uint256 private _secretValue;    // private — không kế thừa
    uint256 internal _sharedLogic;   // internal — kế thừa được
    uint256 public totalSupply;      // public — ai cũng đọc được

    // external — chỉ gọi từ ngoài, gas rẻ hơn public (calldata)
    function deposit(uint256 amount) external {
        _updateBalance(msg.sender, amount);
    }

    // internal — logic dùng nội bộ
    function _updateBalance(address user, uint256 amount) internal {
        // ...
    }

    // view — không thay đổi state, không tốn gas khi gọi off-chain
    function getBalance(address user) external view returns (uint256) {
        return _sharedLogic;
    }

    // pure — không đọc cũng không ghi state
    function calculate(uint a, uint b) external pure returns (uint) {
        return a + b;
    }
}`,
      },
      {
        type: "tip",
        text: "**Enterprise convention:** Dùng `external` thay `public` khi function chỉ cần gọi từ ngoài — rẻ gas hơn vì `calldata` không copy sang `memory`. State variables nội bộ dùng `private` với tiền tố `_`. Hàm internal dùng tiền tố `_`.",
      },
    ],
  },

  "sol-constructor-modifier": {
    id: "sol-constructor-modifier",
    title: "Constructor & Modifier",
    category: "Chương 10: Solidity Language",
    badge: { text: "Cơ Bản", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Constructor** là hàm đặc biệt chạy **một lần duy nhất** khi deploy Contract — dùng để khởi tạo state ban đầu. **Modifier** là đoạn code tái sử dụng được gắn vào function — dùng để kiểm tra điều kiện trước/sau khi function chạy.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Constructor & Modifier",
        code: `contract Bank {
    address public owner;
    uint256 public maxWithdrawPerDay;
    bool private _paused;

    // Constructor — chạy 1 lần khi deploy
    constructor(uint256 _maxWithdraw) {
        owner = msg.sender;
        maxWithdrawPerDay = _maxWithdraw;
        _paused = false;
    }

    // Modifier — dùng lại điều kiện
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _; // Thực thi phần thân function
    }

    modifier whenNotPaused() {
        require(!_paused, "Contract is paused");
        _;
    }

    modifier validAmount(uint256 amount) {
        require(amount > 0, "Amount must be > 0");
        require(amount <= maxWithdrawPerDay, "Exceeds daily limit");
        _;
    }

    // Gắn nhiều modifier
    function withdraw(uint256 amount)
        external
        whenNotPaused
        validAmount(amount)
    {
        // logic here
    }

    function pause() external onlyOwner {
        _paused = true;
    }
}`,
      },
      {
        type: "note",
        text: "**`_;` trong modifier** — là nơi code của function sẽ được thực thi. Đặt `_;` sau check = check trước, execute sau (pattern phổ biến). Đặt `_;` trước check = execute trước, verify sau (ít dùng).",
      },
    ],
  },

  "sol-event-mapping": {
    id: "sol-event-mapping",
    title: "Event & Mapping",
    category: "Chương 10: Solidity Language",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Event** là cơ chế log dữ liệu lên Blockchain — để Frontend lắng nghe và phản ứng khi state thay đổi. **Mapping** là cấu trúc dữ liệu Hash Map — lưu trữ key-value, không iterate được.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Event — Khai Báo & Emit",
        code: `contract Token {
    // indexed: có thể filter khi query logs
    event Transfer(address indexed from, address indexed to, uint256 amount);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    event Paused(address account);  // không indexed — không cần filter

    function transfer(address to, uint256 amount) external {
        // ... logic ...
        emit Transfer(msg.sender, to, amount);  // emit event
    }
}

// Frontend (ethers.js) — lắng nghe event
contract.on("Transfer", (from, to, amount) => {
    console.log("Transfer:", from, "->", to, amount.toString());
});`,
      },
      {
        type: "code",
        language: "solidity",
        label: "Mapping — Khai Báo & Sử Dụng",
        code: `contract ERC20 {
    mapping(address => uint256) private _balances;
    mapping(address => mapping(address => uint256)) private _allowances;

    function balanceOf(address account) external view returns (uint256) {
        return _balances[account];  // default: 0 nếu chưa có
    }

    function approve(address spender, uint256 amount) external {
        _allowances[msg.sender][spender] = amount;
    }

    function allowance(address owner, address spender) external view returns (uint256) {
        return _allowances[owner][spender];
    }
}`,
      },
      {
        type: "list",
        items: [
          "**Event `indexed`:** Tối đa 3 tham số indexed — giúp filter logs nhanh hơn (Topics)",
          "**Event không indexed:** Lưu trong data của log — không filter được nhưng rẻ gas hơn",
          "**Mapping default:** Giá trị mặc định là zero-value — `uint256` = 0, `bool` = false, `address` = address(0)",
          "**Mapping không có `.length`** và không iterate được — cần dùng array kèm để enumerate",
          "**Mapping xóa:** `delete mapping[key]` → reset về zero-value",
        ],
      },
    ],
  },

  "sol-storage-memory": {
    id: "sol-storage-memory",
    title: "Storage, Memory & Calldata",
    category: "Chương 10: Solidity Language",
    badge: { text: "Quan Trọng", color: "red" },
    content: [
      {
        type: "concept",
        text: "Solidity có 3 vùng lưu trữ dữ liệu với chi phí và đặc điểm khác nhau. Chọn sai vùng lưu trữ = tốn gas không cần thiết hoặc bug logic.",
      },
      {
        type: "table",
        headers: ["Vùng Lưu Trữ", "Đặc Điểm", "Gas Cost", "Dùng Khi"],
        rows: [
          ["`storage`", "Vĩnh viễn trên Blockchain — tồn tại giữa các lần gọi", "Rất đắt (SLOAD/SSTORE)", "State variables của contract"],
          ["`memory`", "Tạm thời — mất sau khi function kết thúc", "Rẻ hơn storage nhiều", "Biến local phức tạp (array, struct) trong function"],
          ["`calldata`", "Read-only, tạm thời — dữ liệu đầu vào từ bên ngoài", "Rẻ nhất — không copy data", "Tham số của `external` function (arrays, strings)"],
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "Storage vs Memory vs Calldata",
        code: `contract DataLocation {
    uint256[] public storageArray;  // storage — tồn tại vĩnh viễn

    // calldata: read-only, không copy → rẻ nhất cho external params
    function processCalldata(uint256[] calldata data) external pure returns (uint256) {
        uint256 sum = 0;
        for (uint i = 0; i < data.length; i++) {
            sum += data[i];  // đọc trực tiếp từ calldata
        }
        return sum;
    }

    // memory: copy sang RAM — có thể modify
    function processMemory(uint256[] memory data) internal pure returns (uint256) {
        data[0] = 999;  // ok — memory có thể sửa
        return data[0];
    }

    // storage reference — modify thẳng state!
    function updateFirst() external {
        uint256[] storage ref = storageArray;  // reference, không copy
        ref[0] = 42;  // THAY ĐỔI TRỰC TIẾP storage!
    }
}`,
      },
      {
        type: "warning",
        text: "**Junior Mistake #1:** Dùng `memory` thay `calldata` cho tham số external function — copy dữ liệu không cần thiết, tốn gas. **Junior Mistake #2:** Quên rằng `storage ref = someArray` là *reference*, không phải copy — sửa ref = sửa state gốc.",
      },
    ],
  },

  "sol-contract-interaction": {
    id: "sol-contract-interaction",
    title: "Tương Tác Giữa Contract",
    category: "Chương 10: Solidity Language",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "Smart Contract có thể gọi nhau — gọi là **Contract-to-Contract Interaction**. Có 3 cách chính: qua Interface, qua Contract object, và qua low-level call.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Cách 1: Interface (Enterprise Standard)",
        code: `// Định nghĩa interface
interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract DeFiProtocol {
    // Tương tác qua Interface — an toàn, type-checked
    function depositToken(address tokenAddr, uint256 amount) external {
        IERC20 token = IERC20(tokenAddr);

        // Kiểm tra balance trước
        require(token.balanceOf(msg.sender) >= amount, "Insufficient balance");

        // Gọi transfer
        bool success = token.transfer(address(this), amount);
        require(success, "Transfer failed");
    }
}`,
      },
      {
        type: "list",
        items: [
          "**Interface:** Cách an toàn nhất — compiler kiểm tra type, ABI đúng",
          "**Kế thừa (is):** Contract B kế thừa Contract A — dùng tất cả hàm của A",
          "**Low-level call:** `.call{}()` — linh hoạt nhưng nguy hiểm hơn (Chương 11)",
          "Khi gọi contract khác, nên kiểm tra return value — nhiều contract không revert tự động",
        ],
      },
    ],
  },

  "sol-receive-fallback": {
    id: "sol-receive-fallback",
    title: "Receive & Fallback",
    category: "Chương 10: Solidity Language",
    badge: { text: "Kỹ Thuật", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**`receive()`** và **`fallback()`** là 2 hàm đặc biệt xử lý trường hợp gửi ETH vào Contract hoặc gọi function không tồn tại.",
      },
      {
        type: "code",
        language: "solidity",
        label: "receive() và fallback()",
        code: `contract ETHReceiver {
    event Received(address from, uint256 amount, bytes data);

    // receive() — gọi khi gửi ETH với data RỖNG
    // msg.data phải là empty
    receive() external payable {
        emit Received(msg.sender, msg.value, "");
    }

    // fallback() — gọi khi:
    // 1. Gọi function không tồn tại
    // 2. Gửi ETH với data không rỗng (và không có receive())
    fallback() external payable {
        emit Received(msg.sender, msg.value, msg.data);
    }
}`,
      },
      {
        type: "table",
        headers: ["Điều Kiện", "Hàm Được Gọi"],
        rows: [
          ["Gửi ETH, msg.data = rỗng", "`receive()` nếu có, không thì `fallback()`"],
          ["Gửi ETH, msg.data ≠ rỗng", "`fallback()` (nếu có `payable`)"],
          ["Gọi function không tồn tại", "`fallback()` (nếu có, nếu không → revert)"],
          ["Cả 2 đều không có", "Gửi ETH → revert"],
        ],
      },
      {
        type: "tip",
        text: "Proxy Pattern dùng `fallback()` để forward tất cả calls đến Logic Contract qua `delegatecall`. Đây là lý do Proxy Contract luôn cần có `fallback()`.",
      },
    ],
  },

  "sol-gas-opt": {
    id: "sol-gas-opt",
    title: "Gas Optimization Cơ Bản",
    category: "Chương 10: Solidity Language",
    badge: { text: "Best Practices", color: "purple" },
    content: [
      {
        type: "concept",
        text: "Gas Optimization là kỹ năng cốt lõi của Senior Solidity Developer. Mỗi Opcode đều tốn gas — viết code tốt giúp tiết kiệm hàng triệu USD chi phí cho người dùng.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Gas Optimization Techniques",
        code: `// ✅ ĐÚNG: immutable — gán 1 lần, đọc rẻ như constant
address public immutable owner;

// ✅ ĐÚNG: constant — compile-time, không tốn storage slot
uint256 public constant MAX_SUPPLY = 1_000_000;
bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");

// ✅ ĐÚNG: calldata thay memory cho external params
function sumArray(uint256[] calldata arr) external pure returns (uint256 total) {
    for (uint256 i = 0; i < arr.length; ++i) {  // ++i rẻ hơn i++
        total += arr[i];
    }
}

// ✅ ĐÚNG: Cache storage read — SLOAD đắt (2100 gas lần đầu)
function processAll() external {
    uint256 _total = totalSupply;  // cache vào memory (MLOAD: 3 gas)
    for (uint i = 0; i < 100; i++) {
        _total += 1;   // chỉ MLOAD, không SLOAD
    }
    totalSupply = _total;  // chỉ 1 SSTORE duy nhất
}

// ✅ ĐÚNG: Custom Error — rẻ hơn require("string") vì không lưu string
error NotOwner(address caller);
function onlyOwner() internal view {
    if (msg.sender != owner) revert NotOwner(msg.sender);
}

// ✅ ĐÚNG: unchecked khi chắc chắn không overflow (sau 0.8)
function increment(uint256 i) external pure returns (uint256) {
    unchecked { return i + 1; }  // tiết kiệm ~10-40 gas
}`,
      },
      {
        type: "list",
        items: [
          "**`immutable`:** Gán trong constructor, đọc rẻ như constant sau đó",
          "**`constant`:** Compile-time, không tốn storage slot",
          "**`calldata` vs `memory`:** Calldata không copy → rẻ hơn với arrays/strings",
          "**Cache SLOAD:** Đọc storage 1 lần vào `memory` variable trước khi dùng nhiều lần",
          "**Custom Error:** `error SomeName()` + `revert SomeName()` rẻ hơn `require(false, 'string')`",
          "**`++i` thay `i++`:** Pre-increment tiết kiệm 1 opcode",
        ],
      },
    ],
  },

  "sol-enterprise-convention": {
    id: "sol-enterprise-convention",
    title: "Enterprise Code Convention",
    category: "Chương 10: Solidity Language",
    badge: { text: "Enterprise", color: "red" },
    content: [
      {
        type: "concept",
        text: "Code convention trong enterprise không chỉ là style — nó ảnh hưởng trực tiếp đến khả năng audit, bảo mật và maintainability. Tuân thủ chuẩn OpenZeppelin là yêu cầu tối thiểu.",
      },
      {
        type: "table",
        headers: ["Convention", "Quy Tắc", "Ví Dụ"],
        rows: [
          ["Private state variable", "Tiền tố `_`", "`uint256 private _balance`"],
          ["Internal function", "Tiền tố `_`", "`function _transfer()`"],
          ["Hằng số", "SCREAMING_SNAKE_CASE", "`uint256 constant MAX_SUPPLY`"],
          ["Event", "PascalCase, động từ quá khứ", "`Transfer`, `Minted`, `RoleGranted`"],
          ["Error", "PascalCase, mô tả rõ", "`error InsufficientBalance()`"],
          ["Interface", "Tiền tố `I`", "`interface IERC20`"],
          ["Thứ tự hàm", "constructor → receive → fallback → external → public → internal → private → view/pure", "OpenZeppelin convention"],
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "Pattern Chuẩn Enterprise",
        code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

/// @title Enterprise Contract Template
/// @notice Mô tả ngắn gọn chức năng
/// @dev Ghi chú cho developer
contract EnterpriseTemplate is AccessControl, ReentrancyGuard, Pausable {
    bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");
    uint256 public constant MAX_AMOUNT = 1_000_000e18;

    mapping(address => uint256) private _balances;

    error InsufficientBalance(address user, uint256 required);
    error ExceedsMaxAmount(uint256 amount, uint256 max);

    event Deposited(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);

    constructor(address admin) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(ADMIN_ROLE, admin);
    }

    function deposit(uint256 amount) external nonReentrant whenNotPaused {
        if (amount > MAX_AMOUNT) revert ExceedsMaxAmount(amount, MAX_AMOUNT);
        _balances[msg.sender] += amount;
        emit Deposited(msg.sender, amount);
    }

    function _validateBalance(address user, uint256 amount) internal view {
        if (_balances[user] < amount)
            revert InsufficientBalance(user, amount);
    }
}`,
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH11: SOLIDITY ADVANCED
  // ─────────────────────────────────────────────────────────────

  "adv-lowlevel-call": {
    id: "adv-lowlevel-call",
    title: "Low-Level Call",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Nâng Cao", color: "purple" },
    content: [
      {
        type: "concept",
        text: "Solidity có 3 low-level call: **`call`**, **`delegatecall`**, **`staticcall`**. Chúng cho phép tương tác linh hoạt với contract khác khi không biết ABI, nhưng nguy hiểm hơn nhiều so với gọi qua Interface.",
      },
      {
        type: "table",
        headers: ["Method", "Đặc Điểm", "Dùng Khi"],
        rows: [
          ["`call`", "Gọi contract khác — context của *callee* (target contract). Có thể gửi ETH.", "Gửi ETH, gọi khi không có ABI"],
          ["`delegatecall`", "Thực thi code của *callee* nhưng context của *caller* (storage, msg.sender). Không gửi ETH.", "Proxy Pattern — Logic chạy trong storage của Proxy"],
          ["`staticcall`", "Như `call` nhưng read-only — không thể thay đổi state", "Gọi view function khi không có ABI"],
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "call vs delegatecall",
        code: `contract Caller {
    uint256 public value;

    // call: thực thi trong context của Target
    function callTarget(address target, uint256 newValue) external {
        (bool success, bytes memory data) = target.call(
            abi.encodeWithSignature("setValue(uint256)", newValue)
        );
        require(success, "Call failed");
    }

    // delegatecall: thực thi code Target nhưng
    // storage thay đổi là storage của CALLER này
    function delegateToTarget(address target, uint256 newValue) external {
        (bool success,) = target.delegatecall(
            abi.encodeWithSignature("setValue(uint256)", newValue)
        );
        require(success, "Delegatecall failed");
        // Kết quả: this.value = newValue (không phải Target.value!)
    }

    // Gửi ETH đúng cách (dùng call, không dùng transfer/send)
    function sendETH(address payable recipient) external {
        (bool ok,) = recipient.call{value: 0.1 ether}("");
        require(ok, "ETH transfer failed");
    }
}`,
      },
      {
        type: "warning",
        text: "**Không dùng `transfer()` hoặc `send()`** để gửi ETH — hardcode 2300 gas stipend dễ fail sau các EIP thay đổi gas cost (EIP-2929). Luôn dùng `.call{value: ...}('')` + kiểm tra return value.",
      },
    ],
  },

  "adv-storage-layout": {
    id: "adv-storage-layout",
    title: "Storage Layout",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Nâng Cao", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Storage Layout** là cách Solidity sắp xếp các State Variable vào các **Slot** (32 bytes mỗi slot) của EVM Storage. Hiểu rõ Storage Layout là bắt buộc khi làm Proxy Pattern.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Storage Slot Allocation",
        code: `contract StorageLayout {
    // Slot 0: owner (address = 20 bytes)
    address public owner;

    // Slot 0 tiếp (packing): isPaused (bool = 1 byte) — cùng slot với owner
    bool public isPaused;

    // Slot 1: balance (uint256 = 32 bytes — chiếm toàn bộ 1 slot)
    uint256 public balance;

    // Slot 2: name (string dynamic — slot 2 lưu length, data ở keccak256(2))
    string public name;

    // Slot 3: arr (dynamic array — slot 3 lưu length, data ở keccak256(3))
    uint256[] public arr;

    // mapping — slot 4 là "anchor", giá trị ở keccak256(key . 4)
    mapping(address => uint256) public balances;
}`,
      },
      {
        type: "list",
        items: [
          "**Storage Packing:** Nhiều biến nhỏ (< 32 bytes) cùng slot → tiết kiệm gas. Sắp xếp biến nhỏ cùng nhau!",
          "**Proxy Pattern Risk:** Proxy và Logic Contract PHẢI có cùng storage layout — nếu khác → data bị đọc sai hoàn toàn",
          "**EIP-1967:** Định nghĩa các slot đặc biệt để lưu địa chỉ Implementation, Admin — tránh conflict với layout thông thường",
          "**`assembly { let v := sload(slot) }`:** Đọc storage slot trực tiếp — dùng trong Proxy và advanced patterns",
        ],
      },
      {
        type: "warning",
        text: "**Upgrade Collision Bug:** Khi upgrade Proxy, nếu thêm state variable mới làm thay đổi slot của biến cũ — toàn bộ dữ liệu bị đọc sai. Luôn thêm biến mới ở CUỐI (không bao giờ xóa hoặc chèn vào giữa).",
      },
    ],
  },

  "adv-proxy-pattern": {
    id: "adv-proxy-pattern",
    title: "Proxy Pattern (delegatecall)",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Enterprise", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Proxy Pattern** cho phép Smart Contract được 'nâng cấp' bằng cách tách Storage và Logic. Proxy giữ dữ liệu người dùng, Logic Contract giữ code. Dùng `delegatecall` để thực thi code Logic trong context của Proxy.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Minimal Proxy (ERC-1967 slots)",
        code: `// Proxy Contract — giữ Storage + delegate calls
contract ERC1967Proxy {
    // EIP-1967 slot: tránh conflict với storage thông thường
    bytes32 private constant _IMPL_SLOT =
        0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc;

    constructor(address _impl, bytes memory _data) {
        _setImplementation(_impl);
        if (_data.length > 0) {
            (bool ok,) = _impl.delegatecall(_data);
            require(ok);
        }
    }

    // Mọi call đến Proxy đều forward đến Logic Contract
    fallback() external payable {
        address impl = _getImplementation();
        assembly {
            calldatacopy(0, 0, calldatasize())
            let result := delegatecall(gas(), impl, 0, calldatasize(), 0, 0)
            returndatacopy(0, 0, returndatasize())
            switch result
            case 0 { revert(0, returndatasize()) }
            default { return(0, returndatasize()) }
        }
    }

    function _getImplementation() internal view returns (address impl) {
        assembly { impl := sload(_IMPL_SLOT) }
    }

    function _setImplementation(address newImpl) internal {
        assembly { sstore(_IMPL_SLOT, newImpl) }
    }
}`,
      },
      {
        type: "table",
        headers: ["Loại Proxy", "Đặc Điểm", "Enterprise Status"],
        rows: [
          ["Transparent Proxy", "Admin/user không thể gọi nhầm nhau. Proxy nặng hơn.", "Phổ biến, mặc định của OZ trước đây"],
          ["UUPS (ERC-1822)", "`upgradeTo()` nằm trong Logic. Proxy rất nhẹ → gas rẻ hơn.", "**Chuẩn hiện nay** — OZ khuyến nghị"],
          ["Beacon Proxy", "Nhiều proxy cùng trỏ 1 Beacon. Upgrade 1 lần → tất cả đổi.", "NFT collection, factory pattern"],
          ["Diamond (ERC-2535)", "Nhiều Facet = nhiều Logic contract. Vượt giới hạn 24KB.", "Complex enterprise systems"],
        ],
      },
    ],
  },

  "adv-create-create2": {
    id: "adv-create-create2",
    title: "CREATE & CREATE2",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Nâng Cao", color: "purple" },
    content: [
      {
        type: "concept",
        text: "Solidity có 2 opcode để deploy contract: **`CREATE`** (địa chỉ phụ thuộc sender + nonce — không dự đoán được) và **`CREATE2`** (địa chỉ dự đoán được từ salt + bytecode).",
      },
      {
        type: "code",
        language: "solidity",
        label: "CREATE vs CREATE2",
        code: `// CREATE — địa chỉ = keccak256(deployer, nonce)
// Không thể tính trước nếu không biết nonce hiện tại
contract Factory {
    function deployWithCREATE() external returns (address) {
        // new keyword = CREATE opcode
        MyContract c = new MyContract();
        return address(c);
    }

    // CREATE2 — địa chỉ = keccak256(0xFF, deployer, salt, keccak256(bytecode))
    // Tính TRƯỚC được địa chỉ
    function deployWithCREATE2(bytes32 salt) external returns (address) {
        MyContract c = new MyContract{salt: salt}();
        return address(c);
    }

    // Tính trước địa chỉ CREATE2 (off-chain hoặc on-chain)
    function computeAddress(bytes32 salt) external view returns (address) {
        bytes memory bytecode = type(MyContract).creationCode;
        bytes32 hash = keccak256(abi.encodePacked(
            bytes1(0xff),
            address(this),
            salt,
            keccak256(bytecode)
        ));
        return address(uint160(uint256(hash)));
    }
}`,
      },
      {
        type: "list",
        items: [
          "**CREATE2 Ứng Dụng:** Uniswap V2/V3 dùng CREATE2 để tính trước địa chỉ Pool — không cần lưu registry",
          "**Smart Wallet:** Counterfactual deployment — địa chỉ ví tồn tại trước khi deploy (dùng cho Account Abstraction)",
          "**Clone Factory (ERC-1167):** Deploy nhiều contract cùng logic với chi phí thấp nhờ minimal proxy",
        ],
      },
    ],
  },

  "adv-abi-function-selector": {
    id: "adv-abi-function-selector",
    title: "ABI Encoding & Function Selector",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Nâng Cao", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**ABI Encoding** là cách Solidity encode/decode dữ liệu để gửi qua calldata hoặc return. **Function Selector** là 4 bytes đầu của calldata — EVM dùng để định tuyến đến đúng function.",
      },
      {
        type: "code",
        language: "solidity",
        label: "ABI Encode & Function Selector",
        code: `contract ABIDemo {
    // Function Selector = keccak256("transfer(address,uint256)") → lấy 4 bytes đầu
    bytes4 public constant TRANSFER_SELECTOR =
        bytes4(keccak256("transfer(address,uint256)"));
    // = 0xa9059cbb

    // abi.encode — full encoding (với padding)
    function encodeData(address to, uint256 amount) external pure returns (bytes memory) {
        return abi.encode(to, amount);
    }

    // abi.encodePacked — compact, không padding — dùng cho hashing
    function hashData(address to, uint256 amount) external pure returns (bytes32) {
        return keccak256(abi.encodePacked(to, amount));
    }

    // abi.encodeWithSelector — encode calldata đầy đủ (selector + params)
    function buildCalldata(address to, uint256 amount) external pure returns (bytes memory) {
        return abi.encodeWithSelector(TRANSFER_SELECTOR, to, amount);
    }

    // abi.decode — giải mã
    function decodeData(bytes calldata data) external pure returns (address, uint256) {
        return abi.decode(data, (address, uint256));
    }
}`,
      },
      {
        type: "tip",
        text: "**Ứng dụng thực tế:** Multicall dùng `abi.encodeWithSelector` để gói nhiều calldata. Router contracts dùng Function Selector để forward call đến đúng contract. Diamond standard dùng Selector → Facet mapping.",
      },
    ],
  },

  "adv-assembly": {
    id: "adv-assembly",
    title: "Inline Assembly",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Nâng Cao", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Inline Assembly (Yul)** cho phép viết EVM Opcode trực tiếp trong Solidity. Dùng khi cần tối ưu gas tối đa hoặc làm những thứ Solidity không hỗ trợ tự nhiên (đọc returndata, truy cập slot trực tiếp...).",
      },
      {
        type: "code",
        language: "solidity",
        label: "Assembly Phổ Biến Trong Enterprise",
        code: `contract AssemblyPatterns {
    // Đọc storage slot trực tiếp (Proxy pattern)
    function getImplAddress(bytes32 slot) external view returns (address impl) {
        assembly {
            impl := sload(slot)
        }
    }

    // Ghi storage slot trực tiếp
    function setImplAddress(bytes32 slot, address newImpl) internal {
        assembly {
            sstore(slot, newImpl)
        }
    }

    // Trả về bytes từ returndata (Proxy fallback)
    function delegateAndReturn(address impl) internal {
        assembly {
            calldatacopy(0, 0, calldatasize())
            let result := delegatecall(gas(), impl, 0, calldatasize(), 0, 0)
            returndatacopy(0, 0, returndatasize())
            switch result
            case 0 { revert(0, returndatasize()) }
            default { return(0, returndatasize()) }
        }
    }

    // Đọc địa chỉ từ bytes (thường dùng trong Multicall)
    function toAddress(bytes memory data, uint256 offset) internal pure returns (address addr) {
        assembly {
            addr := mload(add(add(data, 20), offset))
        }
    }
}`,
      },
      {
        type: "warning",
        text: "**Chỉ dùng Assembly khi cần thiết.** Assembly bypass tất cả safety checks của Solidity. Audit rất khó. Dùng sai → bug nghiêm trọng. Nếu không có lý do rõ ràng (gas critical path, Proxy pattern), hãy dùng Solidity thuần.",
      },
    ],
  },

  "adv-ecdsa-signature": {
    id: "adv-ecdsa-signature",
    title: "ECDSA & Signature Verification",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Enterprise", color: "red" },
    content: [
      {
        type: "concept",
        text: "**ECDSA Signature Verification** cho phép Smart Contract xác minh chữ ký off-chain — người dùng ký message bằng Private Key (không tốn Gas), Contract verify on-chain. Nền tảng của Gasless Transaction, Meta-tx, Permit, Voucher.",
      },
      {
        type: "code",
        language: "solidity",
        label: "ECDSA Recover — OpenZeppelin",
        code: `import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/utils/cryptography/MessageHashUtils.sol";

contract SignatureVerifier {
    using ECDSA for bytes32;

    // Recover signer từ message hash + signature
    function recoverSigner(
        bytes32 messageHash,
        bytes calldata signature
    ) external pure returns (address) {
        // Chuẩn: prefix "\x19Ethereum Signed Message:\n32"
        bytes32 ethSignedHash = MessageHashUtils.toEthSignedMessageHash(messageHash);
        return ethSignedHash.recover(signature);
    }

    // Ví dụ: verify off-chain voucher
    mapping(bytes32 => bool) private _usedNonces;

    function claimVoucher(
        address user,
        uint256 amount,
        uint256 nonce,
        bytes calldata sig
    ) external {
        bytes32 hash = keccak256(abi.encodePacked(user, amount, nonce, address(this)));
        bytes32 ethHash = MessageHashUtils.toEthSignedMessageHash(hash);
        address signer = ethHash.recover(sig);

        require(signer == trustedSigner, "Invalid signature");
        require(!_usedNonces[hash], "Nonce already used");  // chống replay

        _usedNonces[hash] = true;
        _mint(user, amount);
    }
}`,
      },
      {
        type: "list",
        items: [
          "**Signature gồm (v, r, s):** `ecrecover(hash, v, r, s)` → address của signer",
          "**Luôn cần nonce + deadline:** Chống replay attack và signature không hết hạn",
          "**Ứng dụng:** Permit (ERC2612), SIWE, Gasless Transaction, Lazy Mint NFT, Voucher",
          "**Chuẩn EIP-712:** Structured data signing — type-safe, an toàn hơn plain hash. Sẽ học ngay mục tiếp theo.",
        ],
      },
    ],
  },

  "adv-eip712": {
    id: "adv-eip712",
    title: "EIP-712 Typed Data",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Enterprise", color: "red" },
    content: [
      {
        type: "concept",
        text: "**EIP-712** là chuẩn ký dữ liệu có cấu trúc (Typed Structured Data Signing). Thay vì ký raw hash (không rõ nội dung), user thấy rõ tên field, kiểu dữ liệu trước khi ký. MetaMask hiển thị đẹp, an toàn hơn.",
      },
      {
        type: "code",
        language: "solidity",
        label: "EIP-712 — OpenZeppelin EIP712.sol",
        code: `import "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";

contract EIP712Permit is EIP712 {
    // TypeHash — định nghĩa cấu trúc data
    bytes32 public constant PERMIT_TYPEHASH = keccak256(
        "Permit(address owner,address spender,uint256 value,uint256 nonce,uint256 deadline)"
    );

    mapping(address => uint256) public nonces;

    constructor() EIP712("MyToken", "1") {}

    function permit(
        address owner,
        address spender,
        uint256 value,
        uint256 deadline,
        uint8 v, bytes32 r, bytes32 s
    ) external {
        require(block.timestamp <= deadline, "Permit expired");

        // Tạo struct hash
        bytes32 structHash = keccak256(abi.encode(
            PERMIT_TYPEHASH,
            owner, spender, value,
            nonces[owner]++,   // increment nonce — chống replay
            deadline
        ));

        // hashTypedDataV4 = EIP-712 domain separator + struct hash
        bytes32 hash = _hashTypedDataV4(structHash);
        address signer = ECDSA.recover(hash, v, r, s);
        require(signer == owner, "Invalid permit");

        _approve(owner, spender, value);
    }
}`,
      },
      {
        type: "list",
        items: [
          "**Domain Separator:** Bao gồm chainId + contract address → chữ ký không replay được trên chain khác",
          "**TypeHash:** Hash của chuỗi mô tả cấu trúc data — phải match chính xác",
          "**Ứng dụng:** ERC20 Permit (ERC2612), SIWE (Sign-In With Ethereum), Gasless Meta-tx, Seaport NFT marketplace",
        ],
      },
    ],
  },

  "adv-multicall": {
    id: "adv-multicall",
    title: "Multicall Pattern",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Thực Tế", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Multicall** gộp nhiều function call vào một Transaction duy nhất — giảm số lượng Transaction, tiết kiệm Gas, cải thiện UX (approve + swap trong 1 click).",
      },
      {
        type: "code",
        language: "solidity",
        label: "Multicall Implementation",
        code: `contract Multicall {
    struct Call {
        address target;
        bytes callData;
    }

    // Aggregate nhiều call — fail nếu bất kỳ call nào fail
    function aggregate(Call[] calldata calls)
        external
        returns (bytes[] memory returnData)
    {
        returnData = new bytes[](calls.length);
        for (uint256 i = 0; i < calls.length; i++) {
            (bool success, bytes memory ret) = calls[i].target.call(calls[i].callData);
            require(success, "Multicall: call failed");
            returnData[i] = ret;
        }
    }

    // tryAggregate — không fail khi 1 call fail
    function tryAggregate(bool requireSuccess, Call[] calldata calls)
        external
        returns (bool[] memory successes, bytes[] memory returnData)
    {
        successes = new bool[](calls.length);
        returnData = new bytes[](calls.length);
        for (uint256 i = 0; i < calls.length; i++) {
            (successes[i], returnData[i]) = calls[i].target.call(calls[i].callData);
            if (requireSuccess) require(successes[i], "call failed");
        }
    }
}`,
      },
      {
        type: "list",
        items: [
          "**Uniswap Universal Router:** Gộp approve + swap + bridge trong 1 tx",
          "**Aave:** Flash loan + borrow + swap trong 1 tx",
          "**OpenZeppelin Multicall.sol:** Sẵn có, audit — kế thừa trực tiếp",
          "**Frontend:** Ethers.js + multicall3 để batch eth_call (read nhiều giá trị 1 request)",
        ],
      },
    ],
  },

  "adv-clone-diamond": {
    id: "adv-clone-diamond",
    title: "Clone Factory & Diamond Standard",
    category: "Chương 11: Solidity Advanced",
    badge: { text: "Enterprise", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Clone Factory (ERC-1167)** deploy contract rẻ bằng cách tạo minimal proxy trỏ về 1 implementation. **Diamond Standard (ERC-2535)** chia contract thành nhiều Facet, vượt giới hạn 24KB và cho phép upgrade từng module.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Clone Factory — ERC-1167",
        code: `import "@openzeppelin/contracts/proxy/Clones.sol";

contract NFTFactory {
    address public immutable nftImplementation;

    event CollectionCreated(address indexed collection, address indexed creator);

    constructor(address _impl) {
        nftImplementation = _impl;
    }

    // Clone với chi phí gas thấp hơn deploy mới ~10x
    function createCollection(bytes32 salt) external returns (address collection) {
        // Deterministic address với CREATE2
        collection = Clones.cloneDeterministic(nftImplementation, salt);

        // Initialize thay vì constructor (vì clone không chạy constructor)
        INFTCollection(collection).initialize(msg.sender);

        emit CollectionCreated(collection, msg.sender);
    }

    function predictAddress(bytes32 salt) external view returns (address) {
        return Clones.predictDeterministicAddress(nftImplementation, salt);
    }
}`,
      },
      {
        type: "subsection",
        title: "Diamond Standard (ERC-2535)",
      },
      {
        type: "list",
        items: [
          "**Vấn đề giải quyết:** Smart Contract giới hạn 24KB bytecode — Diamond chia nhỏ thành Facet",
          "**Diamond:** Proxy contract nhận tất cả call",
          "**Facet:** Logic contract chứa một nhóm chức năng liên quan",
          "**DiamondCut:** Thêm/xóa/thay thế Facet + Selector mapping",
          "**Ứng dụng:** Aavegotchi, phức tạp DeFi protocols cần nhiều chức năng",
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH12: SECURITY
  // ─────────────────────────────────────────────────────────────

  "sec-mindset": {
    id: "sec-mindset",
    title: "Tư Duy Bảo Mật & Zero Trust",
    category: "Chương 12: Smart Contract Security",
    badge: { text: "Tư Duy", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Smart Contract Security** là tập hợp nguyên tắc, kỹ thuật và quy trình đảm bảo contract hoạt động đúng thiết kế, không có lỗ hổng. Khác với Backend truyền thống — Smart Contract sau khi deploy gần như **bất biến**. Một lỗi nhỏ có thể mất hàng triệu USD trong vài phút.",
      },
      {
        type: "subsection",
        title: "3 Nguyên Lý Cốt Lõi",
      },
      {
        type: "list",
        items: [
          "**Zero Trust:** Không tin bất kỳ input nào — User, Frontend, Oracle, Contract khác, RPC đều phải verify",
          "**Fail Safe:** Nếu có lỗi → revert ngay. Không để contract ở trạng thái nửa đúng nửa sai",
          "**Assume Breach:** Luôn giả định attacker đang theo dõi mọi transaction và tìm cách khai thác",
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "Zero Trust — Luôn Validate",
        code: `// ❌ SAI — tin tưởng input
function transfer(address to, uint256 amount) external {
    balances[to] += amount;   // không check gì
}

// ✅ ĐÚNG — zero trust
function transfer(address to, uint256 amount) external {
    require(amount > 0, "Amount must be positive");
    require(to != address(0), "Invalid recipient");
    require(balances[msg.sender] >= amount, "Insufficient balance");
    require(to != msg.sender, "Self-transfer not allowed");

    balances[msg.sender] -= amount;
    balances[to] += amount;

    emit Transfer(msg.sender, to, amount);
}`,
      },
    ],
  },

  "sec-reentrancy": {
    id: "sec-reentrancy",
    title: "Reentrancy Attack",
    category: "Chương 12: Smart Contract Security",
    badge: { text: "Nguy Hiểm Nhất", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Reentrancy** là lỗ hổng nổi tiếng nhất lịch sử Ethereum. **DAO Hack 2016:** Mất 3.6 triệu ETH. Nguyên lý: Contract A gửi ETH → Contract B nhận, trong `receive()/fallback()` gọi lại withdraw() của A trước khi balance được cập nhật → rút tiếp → lặp vô hạn.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Lỗ Hổng & Cách Phòng — CEI Pattern",
        code: `// ❌ VULNERABLE — update balance SAU khi gửi ETH
function withdraw() public {
    uint256 amount = balances[msg.sender];
    require(amount > 0);
    (bool ok,) = msg.sender.call{value: amount}("");  // attacker's receive() gọi lại!
    require(ok);
    balances[msg.sender] = 0;  // quá muộn — bị reentered nhiều lần rồi
}

// ✅ SAFE — CEI Pattern: Checks → Effects → Interactions
function withdrawSafe() public {
    uint256 amount = balances[msg.sender];
    require(amount > 0, "Nothing to withdraw");  // Check

    balances[msg.sender] = 0;  // Effect TRƯỚC — balance = 0 trước khi gửi

    (bool ok,) = msg.sender.call{value: amount}("");  // Interaction SAU
    require(ok, "Transfer failed");
}

// ✅ THÊM: Reentrancy Guard (OpenZeppelin)
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
contract Vault is ReentrancyGuard {
    function withdraw() external nonReentrant {
        // nonReentrant: lock mutex, ngăn gọi lại trong cùng call stack
    }
}`,
      },
      {
        type: "list",
        items: [
          "**CEI Pattern:** Checks → Effects → Interactions — nguyên tắc vàng 95% DeFi áp dụng",
          "**ReentrancyGuard:** OpenZeppelin `nonReentrant` modifier — dùng cho hàm nhạy cảm",
          "**Cross-function Reentrancy:** Attacker gọi function B thay vì function A gốc — cần `nonReentrant` trên nhiều hàm",
          "**Read-only Reentrancy:** Attacker đọc state trong trạng thái không nhất quán — Oracle price manipulation",
        ],
      },
    ],
  },

  "sec-overflow-access": {
    id: "sec-overflow-access",
    title: "Overflow & Access Control",
    category: "Chương 12: Smart Contract Security",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Integer Overflow/Underflow** và **Access Control** là 2 lỗ hổng phổ biến nhất sau Reentrancy. Overflow xảy ra khi giá trị vượt quá giới hạn kiểu dữ liệu. Access Control sai = ai cũng gọi được hàm nhạy cảm.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Overflow (tiền Solidity 0.8) & Access Control",
        code: `// OVERFLOW — trước Solidity 0.8
// uint8 max = 255; 255 + 1 = 0 (wrap around)
// Giải pháp cũ: SafeMath library (giờ không cần)

// Solidity 0.8+: compiler tự check overflow, revert nếu xảy ra
// Nếu cần bỏ check (gas opt): unchecked { i++; }

// ❌ ACCESS CONTROL SAI — ai cũng mint được
function mint(address to, uint256 amount) external {
    _balances[to] += amount;  // không check ai gọi
}

// ✅ ACCESS CONTROL ĐÚNG — nhiều cách
// Cách 1: Ownable (đơn giản)
function mint(address to, uint256 amount) external onlyOwner {
    _balances[to] += amount;
}

// Cách 2: AccessControl (enterprise — nhiều role)
bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE");
bytes32 public constant UPGRADER_ROLE = keccak256("UPGRADER_ROLE");

function mint(address to, uint256 amount) external onlyRole(MINTER_ROLE) {
    _balances[to] += amount;
}

// ✅ Multi-sig: không để 1 người giữ admin key
// Dùng Safe (Gnosis) 3/5 hoặc 4/7 multisig cho ADMIN_ROLE`,
      },
      {
        type: "warning",
        text: "**Timelocked Admin Actions:** Các action quan trọng (upgrade contract, thay đổi parameter) nên có Timelock 24-48h để community có thể react trước khi execute.",
      },
    ],
  },

  "sec-frontrun-flashloan": {
    id: "sec-frontrun-flashloan",
    title: "Front Running & Flash Loan Attack",
    category: "Chương 12: Smart Contract Security",
    badge: { text: "DeFi", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Front Running:** Attacker nhìn thấy transaction trong Mempool (public), gửi transaction tương tự với gas cao hơn để được xử lý trước. **Flash Loan Attack:** Vay không cần thế chấp trong 1 transaction để thao túng giá hoặc khai thác lỗ hổng protocol.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Phòng Chống Front Running & Flash Loan",
        code: `// FRONT RUNNING — Phòng chống DEX
function swap(
    address tokenIn,
    address tokenOut,
    uint256 amountIn,
    uint256 amountOutMin,    // ✅ Slippage protection
    uint256 deadline         // ✅ Deadline protection
) external {
    require(block.timestamp <= deadline, "Transaction expired");
    uint256 amountOut = _getAmountOut(amountIn);
    require(amountOut >= amountOutMin, "Slippage too high"); // fail nếu bị front-run
    _executeSwap(tokenIn, tokenOut, amountIn, amountOut);
}

// FLASH LOAN ATTACK — Phòng chống Oracle Manipulation
// ❌ SAI: dùng Spot Price từ 1 DEX — dễ bị flash loan pump
function borrowAgainstCollateral(address token, uint256 amount) external {
    uint256 price = dex.getPrice(token);  // spot price — có thể bị thao túng
    ...
}

// ✅ ĐÚNG: TWAP Oracle (Time-Weighted Average Price)
function borrowSafe(address token, uint256 amount) external {
    uint256 twapPrice = uniswapV3Pool.observe(1800);  // average 30 phút
    // hoặc
    uint256 chainlinkPrice = priceFeed.latestAnswer(); // Chainlink
    // Flash loan không thể duy trì price manipulation qua nhiều block
}`,
      },
      {
        type: "list",
        items: [
          "**Slippage + Deadline:** Bắt buộc với mọi DEX swap — ngăn front-run và stale transaction",
          "**Commit-Reveal:** User gửi hash trước, reveal sau — ngăn copy strategy",
          "**Private Mempool (Flashbots):** Gửi tx trực tiếp đến builder, không qua public mempool",
          "**TWAP Oracle:** Giá trung bình theo thời gian — flash loan không thể thao túng",
        ],
      },
    ],
  },

  "sec-oracle-replay": {
    id: "sec-oracle-replay",
    title: "Oracle Manipulation & Signature Replay",
    category: "Chương 12: Smart Contract Security",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Oracle Manipulation:** Nếu contract đọc giá từ 1 DEX duy nhất, attacker có thể dùng Flash Loan pump giá rồi khai thác. **Signature Replay:** Chữ ký cũ bị tái sử dụng cho hành động khác nếu không có nonce/deadline/chainId.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Signature Replay Prevention",
        code: `contract SecureVoucher {
    mapping(bytes32 => bool) private _usedHashes;

    function claimVoucher(
        uint256 amount,
        uint256 nonce,      // ✅ Mỗi signature dùng 1 lần
        uint256 deadline,   // ✅ Hết hạn sau 1 thời gian
        bytes calldata sig
    ) external {
        require(block.timestamp <= deadline, "Expired");

        bytes32 hash = keccak256(abi.encodePacked(
            msg.sender,
            amount,
            nonce,
            deadline,
            block.chainid,   // ✅ Không replay trên chain khác
            address(this)    // ✅ Không replay trên contract khác
        ));

        require(!_usedHashes[hash], "Already claimed"); // ✅ Không replay
        _usedHashes[hash] = true;

        address signer = ECDSA.recover(
            MessageHashUtils.toEthSignedMessageHash(hash), sig
        );
        require(signer == trustedSigner, "Invalid signature");

        _mint(msg.sender, amount);
    }
}`,
      },
      {
        type: "list",
        items: [
          "**Oracle tốt:** Chainlink (decentralized, aggregated), TWAP (Uniswap V3), Median Oracle",
          "**Oracle tệ:** Spot price từ 1 AMM — dễ flash loan manipulation",
          "**Signature cần có:** nonce (tránh reuse) + deadline (tránh expired tx) + chainId (tránh cross-chain replay) + contract address (tránh cross-contract replay)",
        ],
      },
    ],
  },

  "sec-dos-misc": {
    id: "sec-dos-misc",
    title: "DOS, Timestamp & Randomness",
    category: "Chương 12: Smart Contract Security",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**DOS (Denial of Service)** làm contract không hoạt động được. **Timestamp Manipulation** — Validator có thể chỉnh block.timestamp vài giây. **Randomness** — on-chain không thể thực sự random vì mọi thứ là deterministic.",
      },
      {
        type: "code",
        language: "solidity",
        label: "DOS & Timestamp Anti-patterns",
        code: `// ❌ DOS — loop qua array lớn → out of gas → contract bị block
function distributeRewards() external {
    for (uint i = 0; i < 100000; i++) {  // NGUY HIỂM
        payable(users[i]).transfer(reward);
    }
}

// ✅ Pull Payment Pattern — user tự claim
mapping(address => uint256) public pendingRewards;

function claim() external {
    uint256 amount = pendingRewards[msg.sender];
    require(amount > 0);
    pendingRewards[msg.sender] = 0;
    (bool ok,) = msg.sender.call{value: amount}("");
    require(ok);
}

// ❌ Timestamp Manipulation — KHÔNG dùng cho random
function getLotteryWinner() external view returns (address) {
    uint256 random = uint256(keccak256(abi.encodePacked(
        block.timestamp,   // Validator có thể chỉnh
        msg.sender
    ))) % participants.length;
    return participants[random];
}

// ✅ ĐÚNG: Chainlink VRF cho random on-chain
// Chainlink VRF cung cấp random từ nguồn ngoài, có proof cryptographic
import "@chainlink/contracts/src/v0.8/VRFConsumerBaseV2.sol";`,
      },
      {
        type: "list",
        items: [
          "**DOS via loop:** Không loop qua mapping/array lớn không biết size — dùng Pull Payment",
          "**DOS via revert:** 1 user revert trong loop → toàn bộ fail — check từng phần tử riêng lẻ",
          "**Timestamp:** Chỉ dùng cho deadline check (sai vài giây không ảnh hưởng lớn) — không dùng cho randomness hay exact timing",
          "**Randomness đúng:** Chainlink VRF (verifiable, on-chain) hoặc commit-reveal scheme",
        ],
      },
    ],
  },

  "sec-design-patterns": {
    id: "sec-design-patterns",
    title: "CEI, Pausable, Timelock, Multisig",
    category: "Chương 12: Smart Contract Security",
    badge: { text: "Enterprise", color: "red" },
    content: [
      {
        type: "concept",
        text: "Các design pattern bảo mật quan trọng nhất trong enterprise Smart Contract: CEI Pattern (ngăn reentrancy), Pausable (emergency stop), Timelock (chống admin abuse), Multisig (phân quyền).",
      },
      {
        type: "code",
        language: "solidity",
        label: "Enterprise Security Patterns",
        code: `import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/governance/TimelockController.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract SecureVault is Pausable, ReentrancyGuard {

    // CEI Pattern + nonReentrant
    function withdraw(uint256 amount) external nonReentrant whenNotPaused {
        // Check
        require(balances[msg.sender] >= amount, "Insufficient");
        // Effect
        balances[msg.sender] -= amount;
        // Interaction
        (bool ok,) = msg.sender.call{value: amount}("");
        require(ok, "Transfer failed");
    }

    // Rate Limit — giảm thiệt hại khi bị tấn công
    uint256 public constant MAX_WITHDRAW_PER_DAY = 1000 ether;
    mapping(uint256 => uint256) private _dailyWithdrawn;

    function _checkRateLimit(uint256 amount) internal {
        uint256 today = block.timestamp / 1 days;
        _dailyWithdrawn[today] += amount;
        require(_dailyWithdrawn[today] <= MAX_WITHDRAW_PER_DAY, "Rate limit exceeded");
    }
}

// Timelock: admin action delay 48h — community có thể react
// TimelockController(minDelay=48h, proposers=[admin], executors=[admin])

// Multisig: Safe 3/5 — không để 1 người giữ key
// Gnosis Safe: 3 trên 5 owner ký → mới execute`,
      },
      {
        type: "table",
        headers: ["Pattern", "Chức Năng", "OpenZeppelin Component"],
        rows: [
          ["CEI", "Checks → Effects → Interactions — ngăn reentrancy", "Pattern (không cần import)"],
          ["ReentrancyGuard", "Mutex lock — block reentrant call", "`ReentrancyGuard.sol`"],
          ["Pausable", "Emergency stop — pause mọi operation", "`Pausable.sol`"],
          ["Timelock", "Delay 24-48h trước khi execute admin action", "`TimelockController.sol`"],
          ["Multisig", "Cần N/M chữ ký — phân tán quyền lực", "Safe (Gnosis) — external tool"],
          ["Rate Limit", "Giới hạn withdraw/day — giảm thiệt hại", "Custom implementation"],
        ],
      },
    ],
  },

  "sec-audit-tools": {
    id: "sec-audit-tools",
    title: "Audit Process & Công Cụ",
    category: "Chương 12: Smart Contract Security",
    badge: { text: "Enterprise", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Audit Process** là quy trình kiểm thử đa lớp bắt buộc trước khi deploy lên mainnet. Không có dự án enterprise nào deploy mainnet mà không qua audit.",
      },
      {
        type: "list",
        items: [
          "**Unit Test:** Kiểm tra từng hàm riêng lẻ — coverage tối thiểu 80-100%",
          "**Integration Test:** Kiểm tra contract tương tác chính xác với nhau",
          "**Fuzz Testing:** Sinh hàng triệu bộ dữ liệu ngẫu nhiên — tìm edge case",
          "**Invariant Testing:** Kiểm tra thuộc tính bất biến — VD: tổng supply = tổng balance của mọi user",
          "**Formal Verification:** Chứng minh toán học tính đúng đắn (cực kỳ nghiêm ngặt)",
          "**Audit độc lập:** OpenZeppelin, Trail of Bits, ConsenSys Diligence, Code4rena (contest)",
        ],
      },
      {
        type: "table",
        headers: ["Công Cụ", "Mục Đích", "Loại"],
        rows: [
          ["Slither", "Static analysis — tìm pattern nguy hiểm, unused variables...", "Automated"],
          ["Mythril", "Symbolic execution — tìm reentrancy, integer overflow...", "Automated"],
          ["Echidna", "Fuzz testing cho Solidity", "Automated"],
          ["Foundry Fuzz", "Property-based fuzz testing tích hợp trong Foundry", "Automated"],
          ["Foundry Invariant", "Invariant testing — kiểm tra thuộc tính hệ thống", "Automated"],
          ["Tenderly", "Debug transaction — replay, simulate, trace execution", "Developer Tool"],
          ["OpenZeppelin Defender", "Monitor contract, manage upgrade, auto-pause", "Infrastructure"],
        ],
      },
    ],
  },

  "sec-checklist": {
    id: "sec-checklist",
    title: "Security Checklist Trước Khi Deploy",
    category: "Chương 12: Smart Contract Security",
    badge: { text: "Checklist", color: "green" },
    content: [
      {
        type: "concept",
        text: "Trước khi deploy mainnet, Senior Smart Contract Engineer tự kiểm tra checklist này. Bỏ sót bất kỳ mục nào có thể dẫn đến mất tiền.",
      },
      {
        type: "list",
        items: [
          "☐ **Reentrancy:** Mọi external call theo CEI Pattern? `nonReentrant` trên hàm nhạy cảm?",
          "☐ **Access Control:** Mọi hàm nhạy cảm có modifier phù hợp? Không hàm nào public sai?",
          "☐ **Integer:** Có cần `unchecked`? Nếu có, chắc chắn không overflow?",
          "☐ **Signature:** Có nonce + deadline + chainId + contractAddress? Chống replay?",
          "☐ **Oracle:** Dùng TWAP hoặc Chainlink thay Spot Price?",
          "☐ **ETH Transfer:** Dùng `.call{value:}()` thay `transfer()`? Kiểm tra return value?",
          "☐ **Storage Layout:** Nếu là Proxy — layout không bị conflict khi upgrade?",
          "☐ **DOS:** Có loop qua array không giới hạn? Đã dùng Pull Payment?",
          "☐ **Testing:** Unit Test + Fuzz Test + Invariant Test pass? Coverage ≥ 80%?",
          "☐ **Slither:** Chạy static analysis, resolve warning quan trọng?",
          "☐ **Audit:** Đã gửi audit độc lập? Đã fix tất cả High/Critical?",
          "☐ **Timelock + Multisig:** Admin key được bảo vệ đúng cách?",
          "☐ **Emergency:** Có Pausable? Có circuit breaker? Plan khi bị hack?",
        ],
      },
      {
        type: "note",
        text: "**Doanh nghiệp:** Aave, Compound, Uniswap đều có quy trình audit nghiêm ngặt: Đội internal review → Slither/Echidna → 1-2 công ty audit bên ngoài → Bug bounty program trên Immunefi → Mainnet launch.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH13: TOKEN STANDARDS
  // ─────────────────────────────────────────────────────────────

  "tok-overview": {
    id: "tok-overview",
    title: "Token Standard Là Gì?",
    category: "Chương 13: Token Standards",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Token Standard** là tập hợp quy tắc, Interface và hành vi quy định cách một Smart Contract Token phải xây dựng để **tương thích với toàn bộ hệ sinh thái Ethereum**. Giống như 'hợp đồng' giữa Smart Contract và ứng dụng bên ngoài.",
      },
      {
        type: "list",
        items: [
          "MetaMask không biết USDT hay USDC viết thế nào — chỉ cần biết cả hai tuân ERC-20",
          "Uniswap có thể swap hàng nghìn Token khác nhau mà không cần biết implementation bên trong",
          "OpenSea có thể hiển thị NFT từ mọi collection nếu tuân ERC-721",
          "**Chuẩn = tương thích = tất cả tools, wallets, DEX, Marketplace tự động hỗ trợ**",
        ],
      },
      {
        type: "table",
        headers: ["Chuẩn", "Mục Đích", "Ứng Dụng"],
        rows: [
          ["ERC20", "Fungible Token — có thể thay thế nhau", "USDT, USDC, UNI, LINK"],
          ["ERC721", "Non-Fungible Token (NFT) — độc nhất", "CryptoPunks, BAYC, ENS"],
          ["ERC1155", "Multi Token — Fungible + NFT cùng contract", "GameFi, Metaverse items"],
          ["ERC777", "ERC20 nâng cao có hook", "Ít dùng — rủi ro reentrancy"],
          ["ERC2612", "Permit — gasless approve", "Uniswap, Aave, Curve"],
          ["ERC4626", "Vault Standard", "Yearn, Aave, Lido"],
          ["ERC2981", "NFT Royalty", "OpenSea, LooksRare, Blur"],
          ["ERC165", "Interface Detection", "Check contract hỗ trợ chuẩn gì"],
        ],
      },
    ],
  },

  "tok-erc20": {
    id: "tok-erc20",
    title: "ERC20 — Fungible Token",
    category: "Chương 13: Token Standards",
    badge: { text: "Quan Trọng Nhất", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**ERC20** là tiêu chuẩn cho **Fungible Token (Token có thể thay thế)**. 1 USDT = 1 USDT — không có Token nào khác biệt. 6 function bắt buộc + 2 event.",
      },
      {
        type: "code",
        language: "solidity",
        label: "Interface ERC20 Bắt Buộc",
        code: `interface IERC20 {
    // Đọc
    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);

    // Ghi
    function transfer(address to, uint256 amount) external returns (bool);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);

    // Events (bắt buộc)
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}`,
      },
      {
        type: "code",
        language: "solidity",
        label: "ERC20 Token — OpenZeppelin",
        code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyToken is ERC20, Ownable {
    constructor(uint256 initialSupply)
        ERC20("MyToken", "MTK")
        Ownable(msg.sender)
    {
        // Mint toàn bộ supply cho deployer
        _mint(msg.sender, initialSupply * 10 ** decimals());
    }

    // Chỉ owner mới mint thêm
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
// Chỉ cần kế thừa ERC20 — toàn bộ 6 hàm + events đã có sẵn, đã audit!`,
      },
    ],
  },

  "tok-erc20-flow": {
    id: "tok-erc20-flow",
    title: "ERC20 Flow & Infinite Approval Risk",
    category: "Chương 13: Token Standards",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "Flow **approve() + transferFrom()** là cơ chế trung tâm của DeFi. 95% giao thức sử dụng nó. Nhưng **Infinite Approval** ẩn chứa rủi ro nghiêm trọng.",
      },
      {
        type: "list",
        items: [
          "**`transfer(to, amount)`:** Chuyển trực tiếp từ msg.sender. Dùng khi người dùng tự gửi.",
          "**`approve(spender, amount)`:** Cấp quyền cho contract khác được phép tiêu token thay mình.",
          "**`transferFrom(from, to, amount)`:** Contract tiêu token thay user. Cần allowance đủ trước.",
          "**`allowance(owner, spender)`:** Đọc quyền đã cấp.",
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "DeFi Flow: Alice swap USDC lấy ETH",
        code: `// Bước 1: Alice approve Uniswap được phép tiêu 1000 USDC
usdc.approve(uniswapRouter, 1000e6);

// Bước 2: Alice gọi Uniswap swap
// Bên trong Uniswap:
function swap(...) {
    // Kéo USDC từ Alice vào Pool
    IERC20(tokenIn).transferFrom(alice, pool, amountIn);  // cần allowance
    // Gửi ETH cho Alice
    ETH.transfer(alice, amountOut);
}

// Infinite Approval — phổ biến để tránh approve nhiều lần
usdc.approve(uniswapRouter, type(uint256).max);
// Rủi ro: nếu uniswapRouter bị hack hoặc có lỗ hổng
// → attacker rút được TOÀN BỘ USDC của Alice ngay lập tức
// Khuyến nghị: approve đúng lượng, hoặc dùng Permit (ERC2612)
// Hoặc định kỳ revoke qua revoke.cash`,
      },
      {
        type: "warning",
        text: "**Infinite Approval Risk:** Đây là nguyên nhân của nhiều vụ mất ví lớn. Khi approve `type(uint256).max` cho một contract, nếu contract đó bị hack — toàn bộ token đã approve có thể bị rút sạch ngay lập tức.",
      },
    ],
  },

  "tok-decimals-extensions": {
    id: "tok-decimals-extensions",
    title: "Decimals & Extensions",
    category: "Chương 13: Token Standards",
    badge: { text: "Kỹ Thuật", color: "blue" },
    content: [
      {
        type: "concept",
        text: "EVM chỉ có số nguyên. **Decimals** là quy ước hiển thị — không phải số thực trên blockchain. ERC20 có nhiều **Extension** để mở rộng chức năng.",
      },
      {
        type: "table",
        headers: ["Token", "Decimals", "1 Token = Bao Nhiêu Wei"],
        rows: [
          ["ETH/WETH", "18", "1,000,000,000,000,000,000 (1e18)"],
          ["USDC", "6", "1,000,000 (1e6)"],
          ["USDT", "6", "1,000,000 (1e6)"],
          ["BTC (wBTC)", "8", "100,000,000 (1e8)"],
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "ERC20 Extensions — OpenZeppelin",
        code: `import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Snapshot.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Capped.sol";

// Governance Token — nhiều extension kết hợp
contract GovToken is ERC20, ERC20Burnable, ERC20Pausable, ERC20Votes, Ownable {
    uint256 private _maxSupply = 100_000_000e18;  // capped supply

    constructor() ERC20("GovToken", "GOV") EIP712("GovToken", "1") Ownable(msg.sender) {}

    function pause() external onlyOwner { _pause(); }
    function unpause() external onlyOwner { _unpause(); }
    function mint(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= _maxSupply, "Max supply exceeded");
        _mint(to, amount);
    }
}`,
      },
      {
        type: "table",
        headers: ["Extension", "Chức Năng"],
        rows: [
          ["ERC20Burnable", "`burn()`, `burnFrom()` — đốt token"],
          ["ERC20Pausable", "`pause()`, `unpause()` — dừng transfer toàn cục"],
          ["ERC20Snapshot", "Chụp số dư tại block cụ thể — dùng cho DAO voting"],
          ["ERC20Votes", "Delegate voting power, `getVotes()` — Governance"],
          ["ERC20Capped", "Giới hạn tổng supply tối đa"],
          ["ERC20FlashMint", "Cung cấp flash loan cho token của mình"],
        ],
      },
    ],
  },

  "tok-permit": {
    id: "tok-permit",
    title: "ERC2612 — Permit (Gasless Approve)",
    category: "Chương 13: Token Standards",
    badge: { text: "Modern DeFi", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**ERC2612 (Permit)** cho phép user **ký off-chain** (không tốn Gas) thay vì gửi transaction `approve()`. Contract nhận chữ ký và tự approve trong cùng 1 transaction với hành động chính. Giảm 1 transaction, tiết kiệm Gas, UX tốt hơn.",
      },
      {
        type: "code",
        language: "solidity",
        label: "ERC2612 Permit Implementation",
        code: `import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

// Token hỗ trợ Permit
contract PermitToken is ERC20, ERC20Permit {
    constructor() ERC20("PermitToken", "PMT") ERC20Permit("PermitToken") {}
}

// DeFi Protocol nhận Permit
contract DeFiProtocol {
    function depositWithPermit(
        address token,
        uint256 amount,
        uint256 deadline,
        uint8 v, bytes32 r, bytes32 s   // Chữ ký off-chain của user
    ) external {
        // Permit: approve trong 1 call (không cần tx riêng từ user)
        IERC20Permit(token).permit(msg.sender, address(this), amount, deadline, v, r, s);

        // Ngay sau đó transferFrom — trong cùng 1 transaction!
        IERC20(token).transferFrom(msg.sender, address(this), amount);

        // Xử lý deposit...
    }
}`,
      },
      {
        type: "list",
        items: [
          "**Flow:** User ký EIP-712 message off-chain (0 gas) → gửi signature → Protocol gọi `permit()` + action trong 1 tx",
          "**Uniswap Universal Router:** Dùng Permit2 — universal permit system cho mọi ERC20",
          "**Aave, Curve:** Đã tích hợp Permit cho tất cả token",
          "**Lưu ý:** Cần nonce + deadline để chống replay attack",
        ],
      },
    ],
  },

  "tok-erc721": {
    id: "tok-erc721",
    title: "ERC721 — NFT",
    category: "Chương 13: Token Standards",
    badge: { text: "NFT Standard", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**ERC721** là tiêu chuẩn cho **Non-Fungible Token (NFT)**. Mỗi Token là duy nhất — `Token #1 ≠ Token #2`. Có `tokenId` riêng biệt, có metadata (JSON với image, traits).",
      },
      {
        type: "code",
        language: "solidity",
        label: "ERC721 NFT — OpenZeppelin",
        code: `import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyNFT is ERC721, ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    constructor() ERC721("MyNFT", "MNFT") Ownable(msg.sender) {}

    function safeMint(address to, string memory uri)
        external onlyOwner returns (uint256)
    {
        uint256 tokenId = _nextTokenId++;
        _safeMint(to, tokenId);         // check onERC721Received
        _setTokenURI(tokenId, uri);     // lưu metadata URI
        return tokenId;
    }

    // phải override vì kế thừa nhiều contract có tokenURI
    function tokenURI(uint256 tokenId)
        public view override(ERC721, ERC721URIStorage) returns (string memory)
    {
        return super.tokenURI(tokenId);
    }
}`,
      },
      {
        type: "table",
        headers: ["Function", "Mô Tả", "Lưu Ý"],
        rows: [
          ["`ownerOf(tokenId)`", "Ai sở hữu NFT này?", "Revert nếu token chưa tồn tại"],
          ["`safeTransferFrom(from, to, id)`", "Transfer an toàn — check receiver", "Receiver phải impl `onERC721Received` nếu là contract"],
          ["`approve(to, tokenId)`", "Cấp quyền cho 1 tokenId cụ thể", "Rủi ro thấp — chỉ 1 NFT"],
          ["`setApprovalForAll(op, bool)`", "Cấp quyền cho toàn bộ collection", "**Rủi ro cao** — phishing vector phổ biến"],
          ["`tokenURI(tokenId)`", "Trả về URL metadata JSON", "URI → JSON → image URL + traits"],
        ],
      },
      {
        type: "warning",
        text: "**`setApprovalForAll` là vector phishing phổ biến nhất.** OpenSea yêu cầu để list nhiều NFT cùng lúc. Attacker giả mạo trang web để người dùng ký `setApprovalForAll(attacker, true)` → lấy toàn bộ NFT trong collection.",
      },
    ],
  },

  "tok-erc1155": {
    id: "tok-erc1155",
    title: "ERC1155 — Multi Token",
    category: "Chương 13: Token Standards",
    badge: { text: "GameFi", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**ERC1155** quản lý **nhiều loại token trong cùng 1 contract** — vừa Fungible vừa Non-Fungible. Lợi thế cốt lõi: **Batch Operations** — chuyển nhiều loại token trong 1 transaction, tiết kiệm gas đáng kể.",
      },
      {
        type: "code",
        language: "solidity",
        label: "ERC1155 GameFi Example",
        code: `import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GameItems is ERC1155, Ownable {
    uint256 public constant SWORD = 1;    // Fungible (nhiều cái giống nhau)
    uint256 public constant SHIELD = 2;   // Fungible
    uint256 public constant LEGENDARY_SWORD = 100;  // NFT (unique)

    constructor() ERC1155("https://game.com/api/item/{id}.json") Ownable(msg.sender) {}

    // Mint nhiều loại cùng lúc
    function mintBatch(address to, uint256[] memory ids, uint256[] memory amounts)
        external onlyOwner
    {
        _mintBatch(to, ids, amounts, "");
    }

    // Transfer nhiều loại trong 1 tx — gas rẻ hơn nhiều ERC721.transfer
    function transferItems(address from, address to, uint256[] memory ids, uint256[] memory amounts)
        external
    {
        safeBatchTransferFrom(from, to, ids, amounts, "");
    }
}`,
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "ERC721", "ERC1155"],
        rows: [
          ["Số loại token", "1 loại/1 contract", "Nhiều loại/1 contract"],
          ["Fungible + NFT", "Chỉ NFT", "Cả hai"],
          ["Batch transfer", "Không — phải gọi nhiều lần", "Có — 1 transaction cho nhiều loại"],
          ["Gas deploy", "Thấp", "Cao hơn ERC721"],
          ["Gas transfer batch", "Rất đắt (N transactions)", "Rẻ nhất — 1 tx cho N loại"],
          ["Ứng dụng", "NFT Art, PFP, Domain", "GameFi, Metaverse, Multi-class tokens"],
        ],
      },
    ],
  },

  "tok-erc777-erc4626": {
    id: "tok-erc777-erc4626",
    title: "ERC777 & ERC4626 (Vault)",
    category: "Chương 13: Token Standards",
    badge: { text: "DeFi", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**ERC777** là ERC20 nâng cao có Hook callback — ít dùng vì rủi ro reentrancy. **ERC4626** là Vault Standard — chuẩn hoá cách DeFi Vault nhận deposit và phát hành share token.",
      },
      {
        type: "subsection",
        title: "ERC777 — Tại Sao Ít Dùng?",
      },
      {
        type: "list",
        items: [
          "ERC777 có hook `tokensReceived()` — callback tự động khi nhận token",
          "**Vụ hack imBTC/Lendf.Me (2020):** Hook gây reentrancy — mất hàng triệu USD",
          "Enterprise chọn ERC20 + Permit thay vì ERC777 dù ERC777 tiện hơn",
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "ERC4626 Vault Standard",
        code: `import "@openzeppelin/contracts/token/ERC20/extensions/ERC4626.sol";

// Vault nhận USDC, phát share token sUSDC đại diện phần trăm vault
contract MyVault is ERC4626 {
    constructor(IERC20 asset)
        ERC20("Staked USDC", "sUSDC")
        ERC4626(asset)
    {}

    // Interface chuẩn ERC4626
    // deposit(assets, receiver) → shares  (gửi token, nhận share)
    // withdraw(assets, receiver, owner) → shares  (rút token, đốt share)
    // redeem(shares, receiver, owner) → assets  (đốt share, nhận token)
    // previewDeposit(assets) → shares  (xem trước sẽ nhận bao nhiêu share)
    // previewRedeem(shares) → assets   (xem trước sẽ nhận bao nhiêu asset)
    // totalAssets() → total underlying token in vault
    // convertToShares(assets) → shares
    // convertToAssets(shares) → assets
}`,
      },
      {
        type: "warning",
        text: "**ERC4626 Inflation Attack (First Depositor Attack):** Attacker deposit 1 wei rồi donate token trực tiếp vào vault → thổi phồng tỷ lệ assets/shares → depositor sau nhận 0 share. Luôn dùng OpenZeppelin ERC4626 mới nhất có virtual shares/offset protection.",
      },
    ],
  },

  "tok-erc2981-erc165": {
    id: "tok-erc2981-erc165",
    title: "ERC2981 (Royalty) & ERC165",
    category: "Chương 13: Token Standards",
    badge: { text: "NFT Tools", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**ERC2981** chuẩn hoá NFT Royalty — Creator tự động nhận phần trăm mỗi lần NFT được bán lại. **ERC165** cho phép Contract thông báo nó hỗ trợ Interface nào — giúp contract khác kiểm tra trước khi tương tác.",
      },
      {
        type: "code",
        language: "solidity",
        label: "ERC2981 + ERC165",
        code: `import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/common/ERC2981.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract RoyaltyNFT is ERC721, ERC2981, Ownable {
    uint256 private _nextTokenId;

    constructor() ERC721("RoyaltyNFT", "RNFT") Ownable(msg.sender) {
        // 5% royalty = 500 / 10000 (feeDenominator = 10000)
        _setDefaultRoyalty(msg.sender, 500);
    }

    function safeMint(address to) external onlyOwner {
        _safeMint(to, _nextTokenId++);
    }

    // ERC165 — supportsInterface bắt buộc phải override
    function supportsInterface(bytes4 interfaceId)
        public view override(ERC721, ERC2981) returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}

// Marketplace kiểm tra ERC165 trước khi gọi royaltyInfo
function handleSale(address nft, uint256 tokenId, uint256 salePrice) external {
    if (IERC165(nft).supportsInterface(type(IERC2981).interfaceId)) {
        (address creator, uint256 royalty) = IERC2981(nft).royaltyInfo(tokenId, salePrice);
        payable(creator).transfer(royalty);  // auto pay royalty
    }
}`,
      },
    ],
  },

  "tok-weth-openzeppelin": {
    id: "tok-weth-openzeppelin",
    title: "WETH Pattern & OpenZeppelin",
    category: "Chương 13: Token Standards",
    badge: { text: "Essential", color: "green" },
    content: [
      {
        type: "concept",
        text: "**WETH (Wrapped Ether)** là ứng dụng ERC20 quan trọng nhất — wrap native ETH thành ERC20 để tương thích với DeFi. **OpenZeppelin** là thư viện standard — enterprise không tự viết lại từ đầu.",
      },
      {
        type: "code",
        language: "solidity",
        label: "WETH — Wrapped Ether",
        code: `contract WETH is ERC20 {
    constructor() ERC20("Wrapped Ether", "WETH") {}

    // Gửi ETH → nhận WETH 1:1
    function deposit() external payable {
        _mint(msg.sender, msg.value);
    }

    // Đốt WETH → nhận ETH lại
    function withdraw(uint256 amount) external {
        _burn(msg.sender, amount);
        (bool ok,) = msg.sender.call{value: amount}("");
        require(ok, "ETH transfer failed");
    }

    // Cho phép gửi ETH trực tiếp → auto wrap
    receive() external payable {
        _mint(msg.sender, msg.value);
    }
}

// Tại sao cần WETH?
// AMM (Uniswap), Router... làm việc với ERC20, không xử lý native ETH trực tiếp
// → Wrap ETH thành WETH → dùng với mọi DeFi protocol
// Gần như mọi giao thức DeFi tương tác với WETH thay vì ETH thô`,
      },
      {
        type: "list",
        items: [
          "**OpenZeppelin:** Audit sẵn, battle-tested, cộng đồng lớn — enterprise tiêu chuẩn",
          "**Không tự viết:** ERC20, ERC721, AccessControl, Pausable, ReentrancyGuard từ OZ",
          "**Upgrade sẵn:** OZ cung cấp cả Upgradeable versions (`ERC20Upgradeable`)",
          "**OpenZeppelin Contracts v5:** Breaking changes so với v4 — verify version trước khi dùng",
        ],
      },
    ],
  },

  "tok-comparison": {
    id: "tok-comparison",
    title: "So Sánh & Câu Hỏi Phỏng Vấn",
    category: "Chương 13: Token Standards",
    badge: { text: "Interview Prep", color: "purple" },
    content: [
      {
        type: "concept",
        text: "Tổng hợp so sánh các Token Standard và các câu hỏi phỏng vấn thường gặp về Token Standards.",
      },
      {
        type: "table",
        headers: ["Chuẩn", "Fungible?", "Gas Transfer", "Ứng Dụng Phổ Biến"],
        rows: [
          ["ERC20", "Có", "~50k gas", "Stablecoin, Governance, Utility"],
          ["ERC721", "Không", "~80-100k gas", "NFT Art, PFP, Domain Names"],
          ["ERC1155", "Cả hai", "Thấp nhất khi batch", "GameFi, Metaverse, Multi-class"],
          ["ERC777", "Có", "Cao hơn ERC20", "Ít dùng — rủi ro reentrancy"],
          ["ERC2612", "Có (+Permit)", "Gasless approve", "DeFi, Uniswap, Aave"],
          ["ERC4626", "Có (shares)", "Tuỳ logic vault", "Yield Farming, Staking"],
          ["ERC2981", "NFT", "—", "NFT Marketplace"],
        ],
      },
      {
        type: "subsection",
        title: "Câu Hỏi Phỏng Vấn",
      },
      {
        type: "list",
        items: [
          "**Q: Tại sao DEX cần `approve()` trước khi `swap()`?** A: Token nằm trong ví user, contract không tự lấy được — cần `approve()` cấp quyền, DEX mới dùng `transferFrom()` để kéo vào Pool.",
          "**Q: Tại sao ERC20 không dùng số thực?** A: EVM chỉ có `uint` — decimals chỉ là quy ước hiển thị.",
          "**Q: ERC721 vs ERC1155?** A: ERC721 cho tài sản độc nhất; ERC1155 cho hệ thống nhiều loại tài sản (GameFi) — tiết kiệm gas qua batch.",
          "**Q: Permit (ERC2612) lợi gì?** A: Ký off-chain thay vì tx `approve()` riêng — giảm 1 tx, tiết kiệm gas, UX tốt hơn.",
          "**Q: ERC777 tại sao ít dùng?** A: Hook `tokensReceived()` tạo cơ hội reentrancy — vụ hack Lendf.Me 2020 là bằng chứng.",
          "**Q: Infinite approval nguy hiểm ở đâu?** A: Nếu spender contract bị hack → toàn bộ token approve vô hạn bị rút sạch ngay.",
        ],
      },
    ],
  },
};
