// ============================================================
//  Blockchain Tổng Quan — Course 1 (Chương 1–9)
// ============================================================

export const navigationData = [
  {
    id: "ch1-distributed-ledger",
    title: "Chương 1: Distributed Ledger",
    icon: "Network",
    topics: [
      { id: "dlt-overview", title: "Sổ Cái Phân Tán (DLT)" },
      { id: "blockchain-intro", title: "Blockchain Là Gì?" },
      { id: "node-p2p", title: "Node & Mạng P2P" },
      { id: "byzantine-fault", title: "Byzantine Fault & Fault Tolerance" },
    ],
  },
  {
    id: "ch2-blockchain-foundation",
    title: "Chương 2: Blockchain Foundation",
    icon: "Layers",
    topics: [
      { id: "block-overview", title: "Block Là Gì?" },
      { id: "block-header", title: "Block Header" },
      { id: "block-hash-prev", title: "Block Hash & Previous Hash" },
      { id: "merkle-tree", title: "Merkle Tree & Merkle Root" },
    ],
  },
  {
    id: "ch3-cryptography",
    title: "Chương 3: Mật Mã Học",
    icon: "Lock",
    topics: [
      { id: "hash-function", title: "Hàm Băm (Hash Function)" },
      { id: "digital-signature", title: "Chữ Ký Số (Digital Signature)" },
      { id: "keys-wallet-address", title: "Private Key, Public Key & Wallet" },
    ],
  },
  {
    id: "ch4-consensus",
    title: "Chương 4: Cơ Chế Đồng Thuận",
    icon: "GitMerge",
    topics: [
      { id: "consensus-overview", title: "Consensus Là Gì?" },
      { id: "pow-mining", title: "PoW & Mining" },
      { id: "pos-validators", title: "PoS & Validators" },
      { id: "other-consensus", title: "PBFT, IBFT & Raft" },
    ],
  },
  {
    id: "ch5-transaction",
    title: "Chương 5: Transaction",
    icon: "ArrowLeftRight",
    topics: [
      { id: "transaction-overview", title: "Transaction Là Gì?" },
      { id: "tx-lifecycle", title: "Vòng Đời Transaction" },
    ],
  },
  {
    id: "ch6-gas",
    title: "Chương 6: Gas",
    icon: "Zap",
    topics: [
      { id: "gas-concepts", title: "Gas & Gas Fee" },
      { id: "eip-1559", title: "EIP-1559" },
    ],
  },
  {
    id: "ch7-ethereum-architecture",
    title: "Chương 7: Ethereum Architecture",
    icon: "Cpu",
    topics: [
      { id: "state-transition", title: "State & State Transition" },
      { id: "evm-overview", title: "EVM Là Gì?" },
      { id: "execution-flow", title: "Luồng Biên Dịch & Thực Thi" },
      { id: "opcode-storage", title: "Opcode & Không Gian Lưu Trữ" },
      { id: "abi-evm", title: "ABI" },
    ],
  },
  {
    id: "ch8-rpc-layer",
    title: "Chương 8: RPC Layer",
    icon: "Globe",
    topics: [
      { id: "rpc-jsonrpc", title: "RPC & JSON-RPC" },
      { id: "provider-overview", title: "Provider" },
      { id: "signer-overview", title: "Signer" },
      { id: "provider-signer-compare", title: "Provider vs Signer" },
      { id: "wallet-types", title: "Phân Loại Wallet" },
    ],
  },
  {
    id: "ch9-smart-contract",
    title: "Chương 9: Smart Contract",
    icon: "FileCode2",
    topics: [
      { id: "sc-definition", title: "Smart Contract Là Gì?" },
      { id: "sc-execution-details", title: "Đặc Điểm Thực Thi" },
      { id: "sc-upgradability", title: "Nâng Cấp & Proxy Pattern" },
    ],
  },
];

export const sections = {
  // ─────────────────────────────────────────────────────────────
  //  CH1: DISTRIBUTED LEDGER
  // ─────────────────────────────────────────────────────────────

  "dlt-overview": {
    id: "dlt-overview",
    title: "Sổ Cái Phân Tán (DLT)",
    category: "Chương 1: Distributed Ledger",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Distributed Ledger (Sổ cái phân tán)** là hệ thống lưu trữ dữ liệu không tập trung tại một máy chủ, mà được **phân phối và sao chép** đồng bộ trên nhiều node trong mạng. Blockchain là một hình thức triển khai (implementation) của DLT.",
      },
      {
        type: "subsection",
        title: "Distributed (Phân tán) là gì?",
      },
      {
        type: "list",
        items: [
          "Dữ liệu không được tập trung tại một máy chủ (server)",
          "Dữ liệu được phân phối và sao chép trên nhiều node trong mạng",
          "Mỗi node giữ một bản sao đầy đủ của dữ liệu",
          "Các node phải luôn đồng bộ dữ liệu với nhau",
          "Không phụ thuộc vào bất kỳ máy chủ trung tâm nào",
        ],
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "Centralized", "Decentralized (DLT)"],
        rows: [
          ["Lưu trữ dữ liệu", "Tại 1 máy chủ trung tâm", "Phân tán trên nhiều node"],
          ["Điểm lỗi", "Single point of failure", "Không có điểm lỗi trung tâm"],
          ["Tin cậy", "Cần tin vào bên trung gian", "Tin vào thuật toán và mạng lưới"],
          ["Khả năng chịu lỗi", "Node lỗi → hệ thống ngừng", "Vài node lỗi → hệ thống vẫn chạy"],
          ["Ví dụ", "Database ngân hàng, Gmail", "Bitcoin, Ethereum"],
        ],
      },
      {
        type: "note",
        text: "**Lưu ý:** Distributed Ledger là khái niệm rộng. Blockchain là một hình thức triển khai (implementation) cụ thể của DLT — nổi bật nhất vì cơ chế Hash Chain và Consensus.",
      },
    ],
  },

  "blockchain-intro": {
    id: "blockchain-intro",
    title: "Blockchain Là Gì?",
    category: "Chương 1: Distributed Ledger",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Blockchain** là công nghệ Sổ cái phân tán (DLT). Dữ liệu được sao chép và lưu trữ đồng bộ, liên tục trên hàng nghìn máy tính (Node) qua mạng P2P. Sử dụng **Cryptography** và **Consensus** để đảm bảo tính toàn vẹn, minh bạch mà **không cần bên thứ ba trung gian**.",
      },
      {
        type: "subsection",
        title: "Cơ Chế Tính Bất Biến",
      },
      {
        type: "list",
        items: [
          "Các node sắp xếp dữ liệu vào các **Block** (Khối)",
          "Mỗi block chứa **Hash** của chính nó và Hash của block liền trước",
          "Nếu có bất kỳ sự sửa đổi nào → Hash thay đổi → Toàn bộ các block phía sau bị sai lệch",
          "Sổ cái sẽ từ chối → **Chống gian lận hiệu quả**",
        ],
      },
      {
        type: "subsection",
        title: "3 Trụ Cột Cốt Lõi",
      },
      {
        type: "list",
        items: [
          "**Distributed Ledger:** Dữ liệu phân tán, không tập trung",
          "**Cryptography:** Mật mã học đảm bảo tính toàn vẹn và xác thực",
          "**Consensus:** Cơ chế đồng thuận để mọi node đồng ý về dữ liệu",
        ],
      },
      {
        type: "tip",
        text: "Blockchain = DLT + Cryptography + Consensus. Thiếu bất kỳ yếu tố nào, hệ thống không đạt được tính phi tập trung thực sự.",
      },
    ],
  },

  "node-p2p": {
    id: "node-p2p",
    title: "Node & Mạng P2P",
    category: "Chương 1: Distributed Ledger",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Node** là máy tính hoặc thiết bị tham gia mạng Blockchain, có nhiệm vụ lưu trữ, xác thực và truyền dữ liệu. **Mạng P2P (Peer-to-Peer)** là mô hình mà các Node kết nối và giao tiếp trực tiếp với nhau, không cần máy chủ trung tâm.",
      },
      {
        type: "table",
        headers: ["Loại Node", "Đặc Điểm", "Ví Dụ"],
        rows: [
          ["Full Node", "Lưu toàn bộ dữ liệu blockchain, tự xác thực, không phụ thuộc node khác", "Bitcoin Core, Geth"],
          ["Light Node (SPV)", "Không lưu đầy đủ, phụ thuộc Full Node, phù hợp thiết bị nhẹ", "MetaMask, ví di động"],
          ["Archive Node", "Lưu toàn bộ lịch sử state — tốn storage rất lớn", "Dùng cho indexing, analytics"],
          ["Validator Node", "Tham gia đồng thuận PoS, stake coin để xác thực block", "Ethereum Beacon Chain"],
        ],
      },
      {
        type: "subsection",
        title: "Mạng P2P — Vai Trò",
      },
      {
        type: "list",
        items: [
          "Mỗi node vừa gửi, vừa nhận dữ liệu — không phân biệt client/server",
          "Loại bỏ **Single Point of Failure** (điểm lỗi tập trung)",
          "Dữ liệu lan truyền nhanh trên toàn mạng",
          "**Quan trọng:** Một mạng không có P2P thì KHÔNG phải là Blockchain",
        ],
      },
      {
        type: "note",
        text: "**Node không phải là Blockchain.** Node là *thành viên* của mạng blockchain. Số lượng Node không cố định — Public Blockchain (Bitcoin, Ethereum) có hàng nghìn node, Private Blockchain có thể chỉ vài chục node.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH1 (tiếp): BYZANTINE FAULT & CAP THEOREM
  // ─────────────────────────────────────────────────────────────

  "byzantine-fault": {
    id: "byzantine-fault",
    title: "Byzantine Fault & Fault Tolerance",
    category: "Chương 1: Distributed Ledger",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Byzantine Fault** là loại lỗi nguy hiểm nhất trong hệ thống phân tán — node không chỉ bị crash mà còn gửi thông tin **sai hoặc mâu thuẫn có chủ ý** để phá hoại mạng. **Fault Tolerance** là khả năng hệ thống tiếp tục hoạt động đúng khi có một số node bị lỗi.",
      },
      {
        type: "subsection",
        title: "Byzantine Generals Problem",
      },
      {
        type: "list",
        items: [
          "**Bài toán:** Nhiều tướng (General) cần phối hợp tấn công, nhưng có kẻ phản bội (Byzantine) gửi thông tin sai khác nhau cho từng người",
          "**Trong Blockchain:** Byzantine node = node gửi block/transaction sai có chủ ý để gian lận hoặc phá mạng",
          "**BFT:** Hệ thống đạt đồng thuận đúng khi có ≤ 1/3 số node là Byzantine",
          "**PBFT & IBFT** có Byzantine Fault Tolerance — **Raft** chỉ chịu crash fault, KHÔNG chịu Byzantine fault",
        ],
      },
      {
        type: "table",
        headers: ["Loại Fault", "Đặc Điểm", "Giải Pháp Consensus"],
        rows: [
          ["Crash Fault", "Node bị crash/offline — ngừng phản hồi hoàn toàn", "Raft, PoS, PoW"],
          ["Byzantine Fault", "Node gửi thông tin SAI có chủ ý — gian lận hoặc bị hack", "PBFT, IBFT, PoW (>51% honest), PoS (>67% honest)"],
        ],
      },
      {
        type: "subsection",
        title: "CAP Theorem",
      },
      {
        type: "concept",
        text: "**CAP Theorem** (định lý CAP): Hệ thống phân tán chỉ có thể đảm bảo tối đa **2 trong 3** tính chất: **C**onsistency (nhất quán), **A**vailability (luôn hoạt động), **P**artition Tolerance (chịu phân vùng mạng). Blockchain chọn **CP** — đảm bảo nhất quán và chịu phân vùng mạng.",
      },
      {
        type: "table",
        headers: ["Tính Chất", "Ý Nghĩa", "Blockchain"],
        rows: [
          ["Consistency (C)", "Mọi node đọc đều thấy dữ liệu mới nhất như nhau", "Đảm bảo sau Finality"],
          ["Availability (A)", "Mọi request đều nhận được response", "Tạm hy sinh khi có fork"],
          ["Partition Tolerance (P)", "Hệ thống hoạt động dù mạng bị phân vùng", "Bắt buộc — P2P luôn có thể bị phân vùng"],
        ],
      },
      {
        type: "note",
        text: "**Bitcoin/Ethereum = CP System:** Khi có network partition (fork), hệ thống ưu tiên nhất quán (Consistency) — eventual consistency đạt được qua Longest Chain Rule (PoW) hoặc Finality (PoS). Availability tạm thời bị hy sinh.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH3: CRYPTOGRAPHY
  // ─────────────────────────────────────────────────────────────

  "hash-function": {
    id: "hash-function",
    title: "Hàm Băm (Hash Function)",
    category: "Chương 3: Mật Mã Học",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Hàm Băm (Hash Function)** là hàm toán học nhận dữ liệu đầu vào (Input) và trả về một giá trị có độ dài cố định (Output). Mục đích: đại diện và bảo vệ **tính toàn vẹn** của dữ liệu. **Không dùng để mã hóa** và **không dùng để giấu dữ liệu**.",
      },
      {
        type: "subsection",
        title: "5 Đặc Điểm Cốt Lõi",
      },
      {
        type: "list",
        items: [
          "**Deterministic (Định danh):** Cùng 1 input luôn cho ra cùng 1 Hash",
          "**Fixed Length:** Output luôn có độ dài cố định dù input lớn hay nhỏ",
          "**One-way Function:** Không thể suy ngược lại dữ liệu gốc từ Hash",
          "**Avalanche Effect (Hiệu ứng tuyết lở):** Thay đổi nhỏ ở input → Hash thay đổi hoàn toàn",
          "**Collision Resistance:** Rất khó tìm 2 input khác nhau tạo ra cùng 1 Hash",
        ],
      },
      {
        type: "table",
        headers: ["Hash Function", "Output Size", "Dùng Trong"],
        rows: [
          ["SHA256", "256 bit (64 ký tự hex)", "Bitcoin — hash block, transaction"],
          ["Keccak256", "256 bit (64 ký tự hex)", "Ethereum — hash mọi thứ, địa chỉ ví"],
          ["SHA3", "256 bit", "Nhiều ứng dụng bảo mật"],
        ],
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "Hash (Hàm Băm)", "Encryption (Mã Hóa)"],
        rows: [
          ["Chiều hoạt động", "Một chiều (không thể giải mã)", "Hai chiều (có thể giải mã với key)"],
          ["Mục đích", "Kiểm tra tính toàn vẹn (Integrity)", "Bảo mật dữ liệu"],
          ["Cần Key?", "Không", "Có — cần key để mã hóa/giải mã"],
          ["Dùng trong BC", "Hash block, hash transaction, địa chỉ ví", "Không dùng trực tiếp"],
        ],
      },
    ],
  },

  "digital-signature": {
    id: "digital-signature",
    title: "Chữ Ký Số (Digital Signature)",
    category: "Chương 3: Mật Mã Học",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Chữ ký số (Digital Signature)** là cơ chế bảo mật dùng **Private Key** để ký dữ liệu và **Public Key** để xác minh. Đạt được 3 mục tiêu: **Authentication** (xác minh người gửi), **Integrity** (dữ liệu không bị thay đổi), **Non-Repudiation** (không thể chối bỏ).",
      },
      {
        type: "subsection",
        title: "Quy Trình Ký & Xác Minh (ECDSA)",
      },
      {
        type: "list",
        items: [
          "**Ký (Sign):** Người gửi dùng **Private Key** ký dữ liệu → tạo ra Signature (v, r, s)",
          "**Gửi đi:** Gửi dữ liệu + Signature (không cần gửi Private Key)",
          "**Xác minh (Verify):** Người nhận dùng **Public Key** kiểm tra Signature có hợp lệ không",
          "**Thuật toán:** ECDSA (Elliptic Curve Digital Signature Algorithm) — dùng trong cả Bitcoin và Ethereum",
        ],
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "Hash", "Digital Signature"],
        rows: [
          ["Công dụng", "Kiểm tra tính toàn vẹn dữ liệu", "Xác minh toàn vẹn + Danh tính người ký"],
          ["Cần Key?", "Không", "Cần Public Key + Private Key"],
          ["Giá trị tạo ra", "Mã Hash", "Chữ ký số (v, r, s)"],
          ["Xác minh người tạo?", "Không", "Có — chứng minh được ai đã ký"],
        ],
      },
      {
        type: "tip",
        text: "Trong Blockchain, mỗi Transaction đều được ký số bằng Private Key của người gửi. Chữ ký chứng minh quyền sở hữu tài sản mà không cần tiết lộ Private Key.",
      },
    ],
  },

  "keys-wallet-address": {
    id: "keys-wallet-address",
    title: "Private Key, Public Key & Wallet Address",
    category: "Chương 3: Mật Mã Học",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "Hệ thống **Private Key → Public Key → Wallet Address** là nền tảng của quyền sở hữu tài sản trong Blockchain. Đây là mối quan hệ một chiều — không thể suy ngược lại.",
      },
      {
        type: "table",
        headers: ["Thành Phần", "Đặc Điểm & Chức Năng"],
        rows: [
          ["Private Key (Khóa riêng tư)", "Chỉ chủ sở hữu được biết — tuyệt đối không chia sẻ. Dùng để ký giao dịch. Chứng minh quyền sở hữu. Mất Private Key = Mất tài sản vĩnh viễn. Blockchain không lưu Private Key."],
          ["Public Key (Khóa công khai)", "Được tạo từ Private Key (một chiều). Mọi người có thể biết. Dùng để xác minh chữ ký số. Không thể dùng để ký."],
          ["Wallet Address (Địa chỉ ví)", "Được tạo từ Hash của Public Key. Là định danh tài khoản trên Blockchain. Dùng để nhận tài sản."],
        ],
      },
      {
        type: "subsection",
        title: "Mối Quan Hệ (Một Chiều)",
      },
      {
        type: "list",
        items: [
          "**Private Key** (256 bit ngẫu nhiên) → ECDSA → **Public Key**",
          "**Public Key** → Keccak256 → lấy 20 bytes cuối → **Wallet Address** (Ethereum)",
          "**Không thể:** Suy ra Private Key từ Public Key",
          "**Không thể:** Suy ra Public Key từ Address",
        ],
      },
      {
        type: "warning",
        text: "**Ví không chứa tiền!** Tiền nằm trên Blockchain. Ví chỉ lưu Private Key và giúp ký giao dịch. Mất Ví/Private Key = Không thể ký giao dịch = Mất quyền truy cập tài sản.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH4: CONSENSUS
  // ─────────────────────────────────────────────────────────────

  "consensus-overview": {
    id: "consensus-overview",
    title: "Consensus Là Gì?",
    category: "Chương 4: Cơ Chế Đồng Thuận",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Consensus (Cơ chế đồng thuận)** là cơ chế giúp tất cả Node trong mạng thống nhất về một trạng thái dữ liệu chung **mà không cần bên thứ ba trung gian**. Đảm bảo mọi node đều nhìn thấy dữ liệu giống nhau.",
      },
      {
        type: "subsection",
        title: "3 Mục Đích Cốt Lõi",
      },
      {
        type: "list",
        items: [
          "**Đồng bộ dữ liệu** trên toàn bộ mạng lưới",
          "**Ngăn chặn Double Spending** — dùng 1 tài sản chi tiêu ở nhiều chỗ cùng lúc",
          "**Chống lại các node xấu** (gian lận hoặc bị tấn công)",
        ],
      },
      {
        type: "note",
        text: "**Phân biệt:** Consensus ≠ Mining. Mining chỉ là một *phương pháp* để đạt Consensus trong PoW. PoW cũng không phải là Consensus — PoW là một *thuật toán* Consensus.",
      },
      {
        type: "table",
        headers: ["Thuật Toán", "Tên Đầy Đủ", "Dùng Bởi"],
        rows: [
          ["PoW", "Proof of Work", "Bitcoin"],
          ["PoS", "Proof of Stake", "Ethereum (sau The Merge 2022)"],
          ["PBFT", "Practical Byzantine Fault Tolerance", "Hyperledger Fabric"],
          ["IBFT", "Istanbul Byzantine Fault Tolerance", "Private Ethereum (Quorum, Besu)"],
          ["Raft", "—", "Private networks, CockroachDB"],
          ["PoA", "Proof of Authority", "Testnet, consortium chains"],
        ],
      },
    ],
  },

  "pow-mining": {
    id: "pow-mining",
    title: "PoW & Mining",
    category: "Chương 3: Cơ Chế Đồng Thuận",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Proof of Work (PoW)** yêu cầu các node (Miner) phải thực hiện một lượng tính toán lớn để có quyền thêm Block mới. Node đầu tiên tìm ra đáp án hợp lệ sẽ được thưởng coin (Block Reward).",
      },
      {
        type: "subsection",
        title: "Cơ Chế Mining",
      },
      {
        type: "list",
        items: [
          "Miner thay đổi **Nonce** liên tục trong Block Header",
          "Tính Hash của Block Header cho đến khi Hash bắt đầu bằng n số 0 (Difficulty Target)",
          "Mạng lưới xác nhận kết quả rất nhanh — chỉ cần hash lại 1 lần",
          "Miner đầu tiên tìm ra đáp án được thêm Block và nhận **Block Reward**",
          "Bitcoin: ~10 phút / block, phần thưởng giảm đi một nửa sau mỗi 210,000 block (Halving)",
        ],
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "Đặc Điểm PoW"],
        rows: [
          ["Yêu cầu phần cứng", "CPU/GPU/ASIC mạnh, tiêu thụ điện năng lớn"],
          ["Bảo mật", "Cần 51% hashrate để tấn công — cực kỳ tốn kém"],
          ["Tốc độ", "Chậm — Bitcoin ~10 phút/block, Ethereum cũ ~13 giây/block"],
          ["Ví dụ", "Bitcoin — dùng từ 2009"],
        ],
      },
    ],
  },

  "pos-validators": {
    id: "pos-validators",
    title: "PoS & Validators",
    category: "Chương 3: Cơ Chế Đồng Thuận",
    badge: { text: "Hiện Đại", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**Proof of Stake (PoS)** yêu cầu các node (Validator) phải **stake (khóa)** coin làm tài sản thế chấp để tham gia xác thực Block. Validator được chọn ngẫu nhiên dựa trên lượng stake. Ethereum chuyển sang PoS sau **The Merge** (tháng 9/2022).",
      },
      {
        type: "list",
        items: [
          "Thay thế Mining bằng **Staking** — không cần GPU mạnh",
          "Validator bị phạt (**Slashing**) nếu gian lận — mất một phần stake",
          "Tiết kiệm năng lượng ~99.95% so với PoW",
          "Staking tối thiểu trên Ethereum: **32 ETH** để trở thành Validator độc lập",
          "Staking pool: Stake ít hơn 32 ETH thông qua Lido, Rocket Pool...",
        ],
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "PoW", "PoS"],
        rows: [
          ["Yêu cầu", "Phần cứng mạnh (GPU/ASIC)", "Stake coin (32 ETH với Ethereum)"],
          ["Tiêu thụ điện", "Rất cao", "Thấp (~99.95% ít hơn PoW)"],
          ["Bảo mật", "Cần 51% hashrate", "Cần 51% stake bị tấn công"],
          ["Ví dụ", "Bitcoin", "Ethereum, Cardano, Solana"],
        ],
      },
    ],
  },

  "other-consensus": {
    id: "other-consensus",
    title: "PBFT, IBFT & Raft",
    category: "Chương 3: Cơ Chế Đồng Thuận",
    badge: { text: "Enterprise", color: "red" },
    content: [
      {
        type: "concept",
        text: "Các mạng **Private/Enterprise Blockchain** thường dùng PBFT, IBFT, Raft — phù hợp cho môi trường có số lượng node nhỏ, cần hiệu suất cao và block finality ngay lập tức.",
      },
      {
        type: "table",
        headers: ["Thuật Toán", "Đặc Điểm", "Phù Hợp"],
        rows: [
          ["PBFT", "Chịu tối đa f node xấu trong 3f+1 node. Có Byzantine Fault Tolerance. Nhiều message qua lại.", "Hyperledger Fabric, private chains"],
          ["IBFT", "Phiên bản cải tiến PBFT. Block finality ngay lập tức — không cần chờ confirmations.", "Quorum, Besu, private Ethereum"],
          ["Raft", "Leader-based. Đơn giản, hiệu quả cao. KHÔNG chịu Byzantine fault.", "Database, private networks tin cậy nhau"],
        ],
      },
      {
        type: "note",
        text: "**Byzantine Fault Tolerance (BFT):** Khả năng chịu đựng các node gian lận (gửi thông tin sai có chủ đích). PBFT và IBFT có BFT, còn Raft chỉ chịu được node bị crash/offline, không chống được node gửi thông tin sai. Tên gọi 'Byzantine' đến từ bài toán \"Byzantine Generals Problem\" — bài toán phối hợp khi có kẻ phản bội.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH2: BLOCKCHAIN FOUNDATION
  // ─────────────────────────────────────────────────────────────

  "block-overview": {
    id: "block-overview",
    title: "Block Là Gì?",
    category: "Chương 2: Blockchain Foundation",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Block** là đơn vị lưu trữ cơ bản trong Blockchain, chứa một tập hợp các giao dịch cùng với Metadata. Block không hoạt động độc lập — luôn liên kết chặt với block liền trước để tạo thành **chuỗi (Chain)**.",
      },
      {
        type: "subsection",
        title: "3 Nhiệm Vụ Của Block",
      },
      {
        type: "list",
        items: [
          "**Gom Transaction:** Thay vì ghi từng giao dịch nhỏ lẻ, block gom nhiều giao dịch ghi cùng lúc — hiệu quả hơn",
          "**Lưu Metadata:** Timestamp, hash, nonce, merkle root...",
          "**Liên kết:** Tạo thành chuỗi (Chain) với block trước và sau",
        ],
      },
      {
        type: "subsection",
        title: "Cấu Trúc Block (2 Phần)",
      },
      {
        type: "list",
        items: [
          "**Block Header:** Chứa Metadata định danh block (Previous Hash, Timestamp, Nonce, Merkle Root, Version)",
          "**Block Body:** Chứa toàn bộ danh sách các Transaction của block đó",
        ],
      },
      {
        type: "tip",
        text: "**Tại sao chia Header và Body?** Miner chỉ cần xử lý phần Header nhỏ gọn, không phải tải hàng nghìn giao dịch trong Body. Light Node có thể xác minh nhanh mà không cần tải toàn bộ dữ liệu.",
      },
    ],
  },

  "block-header": {
    id: "block-header",
    title: "Block Header",
    category: "Chương 2: Blockchain Foundation",
    badge: { text: "Kỹ Thuật", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Block Header** là phần đầu của Block, chứa các Metadata dùng để định danh, xác thực và liên kết Block với phần còn lại của chuỗi.",
      },
      {
        type: "table",
        headers: ["Field", "Mô Tả", "Vai Trò"],
        rows: [
          ["Version", "Phiên bản giao thức Blockchain", "Tương thích giao thức"],
          ["Previous Hash", "Hash của Block liền trước", "Liên kết thành chuỗi (Chain)"],
          ["Merkle Root", "Hash đại diện cho tất cả Transaction trong Block", "Xác minh tính toàn vẹn dữ liệu"],
          ["Timestamp", "Thời điểm Block được tạo (Unix timestamp)", "Thứ tự thời gian"],
          ["Nonce", "Số thay đổi liên tục khi Mining (PoW)", "Tìm Block Hash hợp lệ"],
          ["Difficulty Target", "Độ khó yêu cầu (n số 0 ở đầu Hash)", "Điều chỉnh tốc độ tạo block"],
        ],
      },
      {
        type: "note",
        text: "**Tại sao Nonce quan trọng?** Trong PoW, Miner liên tục thay đổi Nonce và tính lại Block Hash cho đến khi Hash bắt đầu bằng đủ số 0 theo Difficulty Target. Đây chính là 'công việc' (Proof of Work) mà Miner phải làm.",
      },
    ],
  },

  "block-hash-prev": {
    id: "block-hash-prev",
    title: "Block Hash & Previous Hash",
    category: "Chương 2: Blockchain Foundation",
    badge: { text: "Quan Trọng", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Block Hash** là giá trị Hash tính từ toàn bộ nội dung Block — dùng để định danh Block. **Previous Hash** là Hash của Block liền trước, được lưu vào Block Header hiện tại để tạo sự liên kết thành chuỗi.",
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "Block Hash", "Previous Hash"],
        rows: [
          ["Định nghĩa", "Hash tính từ toàn bộ nội dung Block hiện tại", "Hash của Block liền trước, sao chép vào Block hiện tại"],
          ["Mục đích", "Định danh Block, kiểm tra tính toàn vẹn", "Liên kết các Block thành chuỗi"],
          ["Vai trò bảo mật", "Dữ liệu thay đổi → Block Hash thay đổi ngay", "Block bị sửa → chuỗi phía sau mất liên kết"],
        ],
      },
      {
        type: "note",
        text: "**Lưu ý:** Previous Hash không tự nó làm blockchain bất biến. Nó chỉ tạo mối liên kết giúp **phát hiện mọi sự thay đổi** dù nhỏ nhất. Tính bất biến thực sự đến từ: Hash Chain + Consensus (nếu muốn sửa 1 block phải tính lại toàn bộ block phía sau và vượt qua consensus).",
      },
      {
        type: "tip",
        text: "**Genesis Block** là block đầu tiên trong chuỗi, không có Previous Hash (hoặc Previous Hash = 000...0). Mọi blockchain đều bắt đầu từ Genesis Block.",
      },
    ],
  },

  "merkle-tree": {
    id: "merkle-tree",
    title: "Merkle Tree & Merkle Root",
    category: "Chương 2: Blockchain Foundation",
    badge: { text: "Kỹ Thuật", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Merkle Tree** là cấu trúc dữ liệu dạng cây. Hash của các Transaction được ghép cặp liên tục cho đến khi chỉ còn lại 1 Hash duy nhất — **Merkle Root** — đại diện cho toàn bộ Transaction trong Block.",
      },
      {
        type: "subsection",
        title: "Cách Hoạt Động",
      },
      {
        type: "list",
        items: [
          "Hash(Tx1) + Hash(Tx2) → Hash12",
          "Hash(Tx3) + Hash(Tx4) → Hash34",
          "Hash12 + Hash34 → **Merkle Root (HR)**",
          "Merkle Root được lưu trong Block Header",
        ],
      },
      {
        type: "subsection",
        title: "2 Mục Đích Chính",
      },
      {
        type: "list",
        items: [
          "**Phát hiện thay đổi:** Bất kỳ Transaction nào bị sửa → Merkle Root thay đổi → Block Hash thay đổi ngay lập tức",
          "**Merkle Proof:** Light Node có thể chứng minh 1 Transaction có trong Block hay không **mà không cần tải toàn bộ Block** — chỉ cần 1 đường dẫn nhỏ trong cây",
        ],
      },
      {
        type: "tip",
        text: "Merkle Tree được dùng rộng rãi ngoài Blockchain: Git dùng để track file changes, BitTorrent dùng để verify dữ liệu download, các hệ thống phân tán dùng để đảm bảo tính nhất quán.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH5: TRANSACTION
  // ─────────────────────────────────────────────────────────────

  "transaction-overview": {
    id: "transaction-overview",
    title: "Transaction Là Gì?",
    category: "Chương 5: Transaction",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Transaction** là bản ghi (Record) mang yêu cầu thực hiện một hành động làm **thay đổi trạng thái** của dữ liệu trên Blockchain. Mọi thay đổi trạng thái đều phải thông qua Transaction.",
      },
      {
        type: "table",
        headers: ["Thành Phần", "Mô Tả"],
        rows: [
          ["Sender", "Địa chỉ ví người gửi (from)"],
          ["Receiver", "Địa chỉ ví người nhận hoặc Smart Contract (to)"],
          ["Value", "Lượng ETH gửi đi (có thể = 0 khi gọi Contract)"],
          ["Data", "Calldata — dữ liệu khi tương tác với Smart Contract (rỗng khi chuyển ETH)"],
          ["Signature (v, r, s)", "Chữ ký số từ Private Key — chứng minh quyền sở hữu và authorization"],
          ["Nonce", "Số thứ tự giao dịch của tài khoản — chống Replay Attack, đảm bảo đúng thứ tự"],
          ["Gas Limit", "Lượng Gas tối đa cho phép tiêu thụ"],
          ["Max Fee Per Gas", "Mức phí tối đa sẵn sàng trả mỗi đơn vị Gas (EIP-1559)"],
        ],
      },
      {
        type: "note",
        text: "**Nonce trong Transaction** khác với Nonce trong Mining (PoW). Nonce giao dịch là số thứ tự của một tài khoản, tăng dần mỗi khi gửi giao dịch. Nonce mining là số thay đổi để tìm Hash hợp lệ.",
      },
    ],
  },

  "tx-lifecycle": {
    id: "tx-lifecycle",
    title: "Vòng Đời Transaction",
    category: "Chương 5: Transaction",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "Từ khi được tạo đến khi lưu vĩnh viễn trên Blockchain, một Transaction trải qua 8 bước quan trọng.",
      },
      {
        type: "list",
        items: [
          "**1. Create:** Người dùng tạo lệnh giao dịch (sender, receiver, value, data...)",
          "**2. Sign:** Dùng Private Key để ký → tạo ra Signature (v, r, s)",
          "**3. Broadcast:** Giao dịch đã ký được gửi đến 1 Node → lan truyền ra toàn mạng P2P",
          "**4. Mempool:** Giao dịch vào vùng chờ (bộ nhớ đệm). Chưa nằm trên Blockchain. Có thể bị thay thế bằng giao dịch cùng Nonce gas cao hơn (RBF — Replace By Fee)",
          "**5. Validate:** Các Node kiểm tra tính hợp lệ (Chữ ký, số dư, Nonce, Gas limit...)",
          "**6. Consensus:** Mạng lưới thống nhất Transaction nào hợp lệ để đưa vào Block tiếp theo",
          "**7. Create Block:** Validator/Miner đóng gói Transaction từ Mempool vào Block mới",
          "**8. Confirmation:** Block được thêm vào chuỗi. Transaction chính thức được xác nhận vĩnh viễn",
        ],
      },
      {
        type: "tip",
        text: "**Confirmation Count:** Mỗi Block mới thêm sau Block chứa TX của bạn = +1 confirmation. Nhiều confirmations = khó bị double-spend hơn. Bitcoin: thường cần 6 confirmations (~60 phút). Ethereum: thường cần 12 confirmations (~2.5 phút sau The Merge).",
      },
    ],
  },

  "gas-concepts": {
    id: "gas-concepts",
    title: "Gas & Gas Fee",
    category: "Chương 6: Gas",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Gas** là đơn vị đo lường tài nguyên tính toán (Computational Resource) cần thiết để thực hiện một giao dịch hoặc chạy Smart Contract. Gas **không phụ thuộc** vào giá ETH. Mục đích: trả công cho Validator/Miner và chống Spam mạng lưới.",
      },
      {
        type: "table",
        headers: ["Thuật Ngữ", "Mô Tả"],
        rows: [
          ["Gas", "Đơn vị đo tài nguyên tính toán — không đổi theo giá ETH"],
          ["Gas Limit", "Lượng Gas tối đa người dùng cho phép giao dịch sử dụng"],
          ["Gas Used", "Lượng Gas thực tế đã tiêu thụ sau khi thực thi xong"],
          ["Gas Price", "Số tiền (Gwei) trả cho mỗi đơn vị Gas (pre EIP-1559)"],
          ["Base Fee", "Phí cơ bản tự động điều chỉnh — bị đốt (burned) sau EIP-1559"],
          ["Priority Fee (Tip)", "Tiền thưởng cho Validator — khuyến khích xử lý nhanh"],
        ],
      },
      {
        type: "subsection",
        title: "Công Thức Tính Gas Fee",
      },
      {
        type: "list",
        items: [
          "**Cơ bản (trước EIP-1559):** `Gas Fee = Gas Used × Gas Price`",
          "**Sau EIP-1559:** `Gas Fee = Gas Used × (Base Fee + Priority Fee)`",
          "Base Fee bị **đốt (burn)** — giảm supply ETH",
          "Priority Fee (Tip) vào tay **Validator**",
        ],
      },
      {
        type: "warning",
        text: "**Quan trọng:** Khi EVM thực thi và giao dịch thất bại (Revert), **trạng thái Blockchain không thay đổi, nhưng Gas đã tiêu thụ vẫn bị trừ** — để trả công cho tính toán Node đã thực hiện.",
      },
    ],
  },

  "eip-1559": {
    id: "eip-1559",
    title: "EIP-1559",
    category: "Chương 6: Gas",
    badge: { text: "Ethereum", color: "purple" },
    content: [
      {
        type: "concept",
        text: "**EIP-1559** là bản nâng cấp Ethereum (tháng 8/2021 — London Hard Fork) thay đổi hoàn toàn cơ chế phí Gas. Thay vì đấu giá, phí chia thành **Base Fee** (tự động điều chỉnh) + **Priority Fee** (tip tùy chọn).",
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "Trước EIP-1559", "Sau EIP-1559"],
        rows: [
          ["Cơ chế phí", "Đấu giá Gas Price — ai trả cao hơn được ưu tiên", "Base Fee tự động + Priority Fee (tip)"],
          ["Base Fee", "Không tồn tại", "Tự động điều chỉnh ±12.5% mỗi block theo nhu cầu"],
          ["Số phận phí", "100% vào tay Miner", "Base Fee bị burn, Priority Fee vào Validator"],
          ["Dự đoán phí", "Khó — phụ thuộc demand hiện tại", "Dễ hơn — Base Fee có thể dự đoán cho block tiếp theo"],
          ["Max Fee", "Chỉ có Gas Price", "Max Fee Per Gas = giới hạn tối đa sẵn sàng trả"],
        ],
      },
      {
        type: "note",
        text: "**Deflationary Effect:** Khi Base Fee bị đốt, nếu lượng ETH burn > lượng ETH phát hành (staking reward), mạng Ethereum trở nên **deflationary** — tổng supply giảm. Cộng đồng gọi đây là 'Ultra Sound Money'. Có thể theo dõi tại ultrasound.money.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH7: ETHEREUM ARCHITECTURE
  // ─────────────────────────────────────────────────────────────

  "state-transition": {
    id: "state-transition",
    title: "State & State Transition",
    category: "Chương 7: Ethereum Architecture",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "Blockchain vận hành như một **Máy trạng thái (State Machine)**. **State** là trạng thái hiện tại của mạng lưới. **State Transition** là quá trình chuyển từ State cũ → State mới khi có Transaction hợp lệ.",
      },
      {
        type: "list",
        items: [
          "**Input:** Transaction (Giao dịch)",
          "**Processing:** EVM thực thi Transaction",
          "**Output:** New State (Trạng thái mới)",
          "Blockchain **chỉ thay đổi dữ liệu** khi có Transaction hợp lệ",
        ],
      },
      {
        type: "subsection",
        title: "Ethereum State Bao Gồm",
      },
      {
        type: "list",
        items: [
          "**Số dư ETH** của mọi tài khoản (EOA và Contract)",
          "**Nonce** của mọi tài khoản",
          "**Bytecode** của Smart Contract",
          "**Storage** của Smart Contract (biến state)",
          "Toàn bộ được lưu trong **Patricia Merkle Trie**",
        ],
      },
    ],
  },

  "evm-overview": {
    id: "evm-overview",
    title: "EVM Là Gì?",
    category: "Chương 7: Ethereum Architecture",
    badge: { text: "Quan Trọng", color: "red" },
    content: [
      {
        type: "concept",
        text: "**EVM (Ethereum Virtual Machine)** là môi trường thực thi (Execution Environment) chịu trách nhiệm chạy Smart Contract trên Ethereum. Là máy tính ảo được **tất cả các Node** chạy theo cùng quy tắc, tạo ra một **State duy nhất toàn cầu**.",
      },
      {
        type: "subsection",
        title: "4 Vai Trò Cốt Lõi",
      },
      {
        type: "list",
        items: [
          "**Execute Smart Contract:** Thực thi code theo từng Opcode",
          "**Update State:** Cập nhật trạng thái (Current State → New State)",
          "**Calculate Gas:** Tính toán phí Gas tiêu thụ cho mỗi Opcode",
          "**Ensure Determinism:** Cùng input phải luôn cho cùng output trên mọi Node",
        ],
      },
      {
        type: "note",
        text: "**EVM-compatible chains:** Polygon, Arbitrum, Optimism, BSC, Avalanche C-Chain... đều tương thích với EVM. Smart Contract viết bằng Solidity có thể deploy trực tiếp lên các chain này mà không cần sửa đổi.",
      },
    ],
  },

  "execution-flow": {
    id: "execution-flow",
    title: "Luồng Biên Dịch & Thực Thi",
    category: "Chương 7: Ethereum Architecture",
    badge: { text: "Kỹ Thuật", color: "blue" },
    content: [
      {
        type: "concept",
        text: "EVM không hiểu Solidity — chỉ hiểu **Bytecode**. Quá trình: Solidity Source Code → Compiler (solc) → Bytecode + ABI → Transaction → EVM → Execute → New State.",
      },
      {
        type: "list",
        items: [
          "**Solidity:** Code do người viết (Human-readable)",
          "**solc (Solidity Compiler):** Trình biên dịch chuyển Solidity → Bytecode",
          "**Bytecode:** Mã máy EVM có thể đọc — chuỗi Opcode nhị phân",
          "**ABI (Application Binary Interface):** Schema mô tả hàm và sự kiện — giúp Frontend biết cách gọi Contract",
          "**Deploy:** Gói Bytecode vào Transaction đặc biệt (to = null) và gửi lên Blockchain",
          "**Execute:** Khi gọi Contract, EVM đọc Bytecode và thực thi từng Opcode",
        ],
      },
      {
        type: "code",
        language: "solidity",
        label: "Ví dụ — Solidity → Bytecode",
        code: `// Solidity (Human-readable)
pragma solidity ^0.8.0;
contract Counter {
    uint public count;
    function increment() external {
        count += 1;
    }
}

// Sau khi compile → Bytecode (EVM reads)
// 0x608060405234801561001057600080fd...
// → ABI: [{"name":"increment","type":"function",...}]`,
      },
    ],
  },

  "opcode-storage": {
    id: "opcode-storage",
    title: "Opcode & Không Gian Lưu Trữ",
    category: "Chương 7: Ethereum Architecture",
    badge: { text: "Kỹ Thuật", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Opcode (Operation Code)** là các lệnh cơ bản EVM thực thi. Bytecode là tập hợp các Opcode. Mỗi Opcode tốn một lượng Gas nhất định. EVM dùng 3 không gian lưu trữ khi thực thi.",
      },
      {
        type: "table",
        headers: ["Opcode", "Ý Nghĩa", "Gas Cost"],
        rows: [
          ["PUSH1..32", "Đẩy giá trị vào Stack", "3 gas"],
          ["ADD / SUB / MUL", "Phép tính số học", "3–5 gas"],
          ["SLOAD", "Đọc từ Storage (Blockchain)", "2100 gas (cold access)"],
          ["SSTORE", "Ghi vào Storage", "20000–22100 gas"],
          ["CALL", "Gọi contract khác, gửi ETH", "100+ gas"],
          ["KECCAK256", "Tính Keccak hash", "30+ gas"],
        ],
      },
      {
        type: "table",
        headers: ["Không Gian", "Đặc Điểm", "Phí Gas"],
        rows: [
          ["Stack", "Tạm thời, LIFO, tối đa 1024 phần tử mỗi 256-bit", "Rất rẻ"],
          ["Memory", "Tạm thời — như RAM, mất sau khi function kết thúc", "Rẻ (tăng theo kích thước)"],
          ["Storage", "Vĩnh viễn trên Blockchain — state của Contract", "Rất đắt (SLOAD/SSTORE)"],
        ],
      },
    ],
  },

  "abi-evm": {
    id: "abi-evm",
    title: "ABI (Application Binary Interface)",
    category: "Chương 7: Ethereum Architecture",
    badge: { text: "Quan Trọng", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**ABI** là 'giao diện' của Smart Contract — mô tả các hàm (Functions) và sự kiện (Events) cùng kiểu dữ liệu của chúng. ABI là **cầu nối giữa Frontend (JavaScript) và Blockchain (EVM)**.",
      },
      {
        type: "list",
        items: [
          "**Encode:** Chuyển lời gọi hàm (JS) → Call data (nhị phân) để gửi cho EVM",
          "**Decode:** Chuyển Return data (nhị phân) của EVM → dữ liệu JS có thể đọc",
          "**Function Selector:** 4 bytes đầu của calldata = `keccak256(functionSignature)`",
          "Ví dụ: `transfer(address,uint256)` → keccak256 → lấy 4 bytes → `0xa9059cbb`",
          "EVM dùng Function Selector để nhảy đúng vào hàm cần gọi",
        ],
      },
      {
        type: "note",
        text: "ABI được tạo tự động bởi Solidity Compiler. Frontend cần ABI để tương tác với Contract — không có ABI thì không biết hàm nào tồn tại hay cần tham số gì.",
      },
      {
        type: "code",
        language: "javascript",
        label: "Ethers.js — Dùng ABI",
        code: `const abi = [
  "function transfer(address to, uint256 amount) returns (bool)",
  "function balanceOf(address) view returns (uint256)"
];

const contract = new ethers.Contract(contractAddress, abi, provider);

// Read (eth_call — không tốn Gas)
const balance = await contract.balanceOf(userAddress);

// Write (eth_sendRawTransaction — tốn Gas)
await contract.connect(signer).transfer(recipient, amount);`,
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH8: RPC LAYER
  // ─────────────────────────────────────────────────────────────

  "rpc-jsonrpc": {
    id: "rpc-jsonrpc",
    title: "RPC & JSON-RPC",
    category: "Chương 7: RPC Layer",
    badge: { text: "Thực Tế", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**RPC (Remote Procedure Call)** cho phép gọi và thực thi hàm trên máy remote (Ethereum Node) giống như gọi hàm cục bộ. **JSON-RPC** là RPC dùng định dạng JSON. Blockchain không có Database truyền thống — ứng dụng phải giao tiếp qua RPC.",
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "REST API", "JSON-RPC"],
        rows: [
          ["Hướng", "Hướng Tài nguyên (Resource)", "Hướng Hành động/Hàm (Method)"],
          ["URL", "Định danh tài nguyên (/user, /product)", "Endpoint duy nhất, method trong body"],
          ["Ví dụ", "GET /accounts/0x.../balance", `{"method":"eth_getBalance","params":["0x..","latest"]}`],
        ],
      },
      {
        type: "table",
        headers: ["JSON-RPC Method", "Mô Tả", "Loại"],
        rows: [
          ["eth_getBalance", "Đọc số dư ETH", "Read"],
          ["eth_blockNumber", "Số Block hiện tại", "Read"],
          ["eth_call", "Gọi view function Contract (không tốn Gas)", "Read"],
          ["eth_sendRawTransaction", "Gửi Transaction đã ký lên mạng", "Write"],
          ["eth_getTransactionByHash", "Thông tin Transaction theo hash", "Read"],
          ["eth_getLogs", "Lấy Event logs (theo filter)", "Read"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "JSON-RPC Request Example",
        code: `// Gửi thủ công (cách hiểu nguyên lý)
fetch("https://mainnet.infura.io/v3/YOUR_KEY", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    jsonrpc: "2.0",
    id: 1,
    method: "eth_getBalance",
    params: ["0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", "latest"]
  })
});
// Response: { result: "0x152d02c7e14af6800000" }  (hex wei)`,
      },
    ],
  },

  "provider-overview": {
    id: "provider-overview",
    title: "Provider",
    category: "Chương 8: RPC Layer",
    badge: { text: "Thực Tế", color: "blue" },
    content: [
      {
        type: "concept",
        text: "**Provider** là đối tượng đại diện cho kết nối giữa Ứng dụng và Ethereum Node. Là **Abstraction Layer** bọc bên ngoài JSON-RPC — tự động chuyển đổi hàm JS thành JSON-RPC Request và ngược lại. **Chỉ dùng để ĐỌC dữ liệu.**",
      },
      {
        type: "list",
        items: [
          "Đọc số dư tài khoản (balance)",
          "Lấy thông tin Block",
          "Lắng nghe Events (Logs)",
          "Gọi `view`/`pure` function của Contract",
          "**Không thể ký giao dịch** — không giữ Private Key",
        ],
      },
      {
        type: "table",
        headers: ["Loại Provider", "Giao Thức", "Đặc Điểm"],
        rows: [
          ["HTTP Provider", "HTTP/HTTPS", "Request-Response, không realtime, phổ biến nhất"],
          ["WebSocket Provider", "WebSocket (ws://, wss://)", "Realtime, lắng nghe events hiệu quả"],
          ["IPC Provider", "Local IPC", "Chỉ dùng cho local node — nhanh nhất"],
        ],
      },
      {
        type: "tip",
        text: "**RPC Provider phổ biến:** Infura, Alchemy, QuickNode — cung cấp endpoint HTTP/WebSocket mà không cần tự chạy node.",
      },
    ],
  },

  "signer-overview": {
    id: "signer-overview",
    title: "Signer",
    category: "Chương 7: RPC Layer",
    badge: { text: "Quan Trọng", color: "red" },
    content: [
      {
        type: "concept",
        text: "**Signer** là đối tượng đại diện cho một tài khoản có **Private Key**. Có khả năng tạo chữ ký số. Dùng để: tạo Transaction, ký Transaction, và gửi Transaction lên mạng.",
      },
      {
        type: "list",
        items: [
          "Nắm giữ **Private Key** (hoặc delegate cho Wallet như MetaMask)",
          "Tạo được **chữ ký số (Digital Signature)**",
          "Tạo và ký **Transaction hợp lệ** để thay đổi State",
          "Đẩy Transaction đã ký cho Provider để broadcast",
        ],
      },
      {
        type: "subsection",
        title: "Quy Trình Phối Hợp Provider + Signer",
      },
      {
        type: "list",
        items: [
          "**Bước 1:** Signer tạo Transaction và ký bằng Private Key",
          "**Bước 2:** Signer đẩy Transaction đã ký cho Provider",
          "**Bước 3:** Provider dịch thành JSON-RPC (`eth_sendRawTransaction`) → gửi đến Ethereum Node",
          "**Bước 4:** Ethereum Node lan truyền vào mạng lưới Blockchain",
        ],
      },
    ],
  },

  "provider-signer-compare": {
    id: "provider-signer-compare",
    title: "Provider vs Signer",
    category: "Chương 7: RPC Layer",
    badge: { text: "Reference", color: "gray" },
    content: [
      {
        type: "concept",
        text: "Provider và Signer là 2 đối tượng cốt lõi trong Ethers.js / Viem. Hiểu rõ sự khác biệt giúp thiết kế đúng kiến trúc dApp.",
      },
      {
        type: "table",
        headers: ["Tiêu Chí", "Provider", "Signer"],
        rows: [
          ["Chức năng", "ĐỌC dữ liệu từ Blockchain", "GHI dữ liệu / Thay đổi State"],
          ["Bảo mật", "Không giữ Private Key", "Nắm giữ Private Key"],
          ["Khả năng ký", "Không thể", "Có — tạo Digital Signature"],
          ["Tạo Transaction", "Không thể", "Có — tạo và ký Transaction hợp lệ"],
          ["Ví dụ dùng", "Đọc balance, lấy block info, nghe events", "Gửi ETH, gọi write function của Contract"],
          ["Ví dụ Ethers.js", "`provider.getBalance(address)`", "`signer.sendTransaction(tx)`"],
        ],
      },
      {
        type: "code",
        language: "javascript",
        label: "Ethers.js v6 — Provider & Signer",
        code: `import { ethers } from "ethers";

// Provider — chỉ đọc
const provider = new ethers.JsonRpcProvider("https://mainnet.infura.io/v3/KEY");
const balance = await provider.getBalance("0x...");

// Signer từ Private Key (Backend)
const signer = new ethers.Wallet(privateKey, provider);

// Signer từ MetaMask (Frontend)
const browserProvider = new ethers.BrowserProvider(window.ethereum);
const signer = await browserProvider.getSigner();

// Write — cần Signer
const tx = await signer.sendTransaction({ to: "0x...", value: ethers.parseEther("0.1") });`,
      },
    ],
  },

  "wallet-types": {
    id: "wallet-types",
    title: "Phân Loại Wallet",
    category: "Chương 7: RPC Layer",
    badge: { text: "Thực Tế", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Wallet (Ví)** là ứng dụng quản lý **Private Key**, tạo chữ ký số và giao tiếp với Blockchain qua Provider. **Ví không chứa tiền** — tiền nằm trên Blockchain. Ví chứa Private Key = Chứa quyền truy cập.",
      },
      {
        type: "table",
        headers: ["Loại Wallet", "Đặc Điểm", "Ví Dụ"],
        rows: [
          ["Hot Wallet (Ví nóng)", "Luôn kết nối Internet. Thao tác nhanh, tiện lợi. Rủi ro bảo mật cao hơn.", "MetaMask, Trust Wallet, Coinbase Wallet"],
          ["Cold Wallet (Ví lạnh)", "Private Key trong thiết bị phần cứng ngoại tuyến. An toàn nhất — cách ly khỏi Internet.", "Ledger, Trezor"],
          ["Smart Contract Wallet", "Ví triển khai dạng Smart Contract. Hỗ trợ multi-sig, social recovery, gas abstraction.", "Safe (Gnosis Safe), Argent"],
          ["Paper Wallet", "Private Key in ra giấy. An toàn khỏi hack nhưng dễ hỏng/mất vật lý.", "—"],
        ],
      },
      {
        type: "note",
        text: "Ví **không cần Internet để ký giao dịch** (ký offline — Cold Wallet), nhưng **cần Internet** để gửi giao dịch lên mạng (thông qua Provider). Cấu tạo ví: Private Key + Address + Signer. Một ví có thể chứa nhiều Account/Address.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  //  CH9: SMART CONTRACT
  // ─────────────────────────────────────────────────────────────

  "sc-definition": {
    id: "sc-definition",
    title: "Smart Contract Là Gì?",
    category: "Chương 9: Smart Contract",
    badge: { text: "Nền Tảng", color: "green" },
    content: [
      {
        type: "concept",
        text: "**Smart Contract** là chương trình (program) được triển khai (deploy) lên Blockchain. Nó tự động được thực thi bởi EVM theo các quy tắc đã lập trình sẵn — **không cần bên thứ ba**, không thể dừng hoặc thay đổi sau khi deploy.",
      },
      {
        type: "list",
        items: [
          "**Chương trình trên Blockchain** — không phải server truyền thống",
          "**Immutable (Bất biến):** Sau khi deploy, Bytecode không thể thay đổi hoặc xóa",
          "**Self-executing:** Tự động thực thi khi điều kiện thỏa mãn",
          "**Trustless:** Không cần tin vào bên thứ ba — mọi thứ do code quyết định",
          "**Transparent:** Bytecode và State có thể xem bởi bất kỳ ai",
          "**Permissionless:** Ai cũng có thể deploy và tương tác",
        ],
      },
      {
        type: "subsection",
        title: "Ứng Dụng Thực Tế",
      },
      {
        type: "list",
        items: [
          "**DeFi:** Lending (Aave), DEX (Uniswap), Yield Farming",
          "**NFT:** Mint, Transfer, Marketplace (OpenSea)",
          "**DAO:** Governance, Voting, Treasury",
          "**Token:** ERC20 (USDT, UNI), ERC721 (CryptoPunks, BAYC)",
          "**Bridge:** Cross-chain asset transfer",
          "**Stablecoin:** DAI, FRAX — on-chain collateral management",
        ],
      },
    ],
  },

  "sc-execution-details": {
    id: "sc-execution-details",
    title: "Đặc Điểm Thực Thi",
    category: "Chương 9: Smart Contract",
    badge: { text: "Kỹ Thuật", color: "blue" },
    content: [
      {
        type: "concept",
        text: "Smart Contract có những đặc điểm thực thi khác biệt hoàn toàn so với Backend truyền thống.",
      },
      {
        type: "table",
        headers: ["Đặc Điểm", "Smart Contract", "Backend Truyền Thống"],
        rows: [
          ["Môi trường", "EVM trên Ethereum Node", "Server/Cloud (AWS, GCP...)"],
          ["Khi nào chạy?", "'Ngủ đông' — chỉ chạy khi có Transaction/Call", "Chạy liên tục 24/7"],
          ["Truy cập Internet", "Không thể — hoàn toàn cô lập", "Tự gọi API bên ngoài được"],
          ["Dữ liệu bên ngoài", "Cần Oracle (Chainlink...)", "Tự gọi API trực tiếp"],
          ["Thay đổi dữ liệu", "Cần Transaction (tốn Gas, cần ký)", "Ghi DB tức thì, miễn phí"],
          ["Tính tất định", "Mọi Node cho cùng kết quả", "Phụ thuộc server state"],
          ["Vá lỗi", "Cực kỳ khó — phải dùng Proxy Pattern", "Deploy lại hoặc hotfix ngay"],
        ],
      },
      {
        type: "warning",
        text: "**Smart Contract không thể tự gọi API ra bên ngoài và không thể truy cập Internet.** Dữ liệu nó cần phải có sẵn trên Blockchain hoặc được truyền vào qua Transaction. Đây là thiết kế có chủ đích để đảm bảo tính tất định (Determinism) trên mọi Node.",
      },
    ],
  },

  "sc-upgradability": {
    id: "sc-upgradability",
    title: "Nâng Cấp & Proxy Pattern",
    category: "Chương 9: Smart Contract",
    badge: { text: "Nâng Cao", color: "purple" },
    content: [
      {
        type: "concept",
        text: "Do tính **Immutable (Bất biến)**, Bytecode của Smart Contract sau khi deploy không thể sửa đổi. Nếu muốn nâng cấp, phải thiết kế **Proxy Pattern** ngay từ đầu — tách riêng Contract chứa Storage và Contract chứa Logic.",
      },
      {
        type: "subsection",
        title: "Nguyên Lý Proxy Pattern",
      },
      {
        type: "list",
        items: [
          "**Proxy Contract:** Giữ Storage (dữ liệu người dùng) và Address cố định không đổi",
          "User gọi vào **Proxy** → Proxy dùng `delegatecall` → thực thi code từ **Logic Contract**",
          "Khi upgrade: Deploy Logic Contract mới → cập nhật địa chỉ trong Proxy",
          "**Dữ liệu người dùng không bị mất** vì vẫn nằm trong Proxy",
        ],
      },
      {
        type: "table",
        headers: ["Loại Proxy", "Đặc Điểm"],
        rows: [
          ["Transparent Proxy", "Admin không gọi business function. User không gọi upgrade function. OpenZeppelin dùng mặc định."],
          ["UUPS (ERC-1822)", "Hàm upgradeTo() trong Logic contract. Proxy nhẹ hơn → gas rẻ hơn. Enterprise ưu tiên hiện nay."],
          ["Beacon Proxy", "Nhiều Proxy cùng trỏ về 1 Beacon. Upgrade 1 lần → tất cả đổi đồng loạt. Phù hợp NFT collection factory."],
        ],
      },
      {
        type: "note",
        text: "Sẽ học chi tiết về Proxy Pattern, `delegatecall`, Storage Layout và các kỹ thuật nâng cao trong **Khóa Nhập Môn Blockchain Dev** (Chương 11: Solidity Advanced).",
      },
    ],
  },
};
