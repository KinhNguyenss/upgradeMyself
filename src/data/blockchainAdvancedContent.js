// ============================================================
//  Blockchain Nâng Cao — Course 3 (Chương 14–28)
//  Nội dung sắp ra mắt — Coming Soon
// ============================================================

export const navigationData = [
  {
    id: "ch14-dev-environment",
    title: "Chương 14: Development Environment",
    icon: "Wrench",
    topics: [
      { id: "adv-hardhat", title: "Hardhat Setup & Tasks" },
      { id: "adv-foundry", title: "Foundry (Forge, Cast, Anvil)" },
      { id: "adv-testing-framework", title: "Testing Framework" },
    ],
  },
  {
    id: "ch15-deployment",
    title: "Chương 15: Deployment",
    icon: "Rocket",
    topics: [
      { id: "adv-testnet", title: "Testnet (Sepolia, Goerli)" },
      { id: "adv-mainnet-deploy", title: "Mainnet Deployment Flow" },
      { id: "adv-hardhat-network", title: "Hardhat Network & Forking" },
    ],
  },
  {
    id: "ch16-dapp-frontend",
    title: "Chương 16: DApp Frontend",
    icon: "Layout",
    topics: [
      { id: "adv-metamask-integration", title: "MetaMask & WalletConnect" },
      { id: "adv-wagmi-rainbowkit", title: "Wagmi & RainbowKit" },
      { id: "adv-ethersjs-viem", title: "Ethers.js vs Viem" },
    ],
  },
  {
    id: "ch17-backend",
    title: "Chương 17: Backend & Infrastructure",
    icon: "Server",
    topics: [
      { id: "adv-event-listening", title: "Event Listening & Indexing" },
      { id: "adv-relayer", title: "Relayer & Meta-transactions" },
      { id: "adv-rpc-infra", title: "RPC Infrastructure" },
    ],
  },
  {
    id: "ch18-indexing",
    title: "Chương 18: Indexing & Storage",
    icon: "Database",
    topics: [
      { id: "adv-the-graph", title: "The Graph & Subgraph" },
      { id: "adv-ipfs-arweave", title: "IPFS & Arweave" },
      { id: "adv-nft-metadata", title: "NFT Metadata Standards" },
    ],
  },
  {
    id: "ch19-defi",
    title: "Chương 19: DeFi Deep Dive",
    icon: "TrendingUp",
    topics: [
      { id: "adv-amm-dex", title: "AMM & DEX Architecture" },
      { id: "adv-lending-protocol", title: "Lending Protocol" },
      { id: "adv-yield-farming", title: "Yield Farming & Staking" },
    ],
  },
  {
    id: "ch20-dao",
    title: "Chương 20: DAO & Governance",
    icon: "Users",
    topics: [
      { id: "adv-governance-token", title: "Governance Token" },
      { id: "adv-proposal-voting", title: "Proposal & Voting" },
      { id: "adv-timelock-multisig", title: "Timelock & Multisig" },
    ],
  },
  {
    id: "ch21-crosschain",
    title: "Chương 21: Cross-Chain",
    icon: "Link",
    topics: [
      { id: "adv-bridge", title: "Bridge Architecture" },
      { id: "adv-layerzero-ccip", title: "LayerZero & Chainlink CCIP" },
      { id: "adv-wormhole", title: "Wormhole & Cross-chain Messaging" },
    ],
  },
  {
    id: "ch22-enterprise-architecture",
    title: "Chương 22: Enterprise Architecture",
    icon: "Building",
    topics: [
      { id: "adv-upgradeable-system", title: "Upgradeable Contract System" },
      { id: "adv-multisig-ops", title: "Multisig Operations" },
      { id: "adv-contract-architecture", title: "Large Scale Architecture" },
    ],
  },
  {
    id: "ch23-audit",
    title: "Chương 23: Audit & Bug Bounty",
    icon: "Shield",
    topics: [
      { id: "adv-slither-mythril", title: "Slither & Mythril" },
      { id: "adv-foundry-fuzz", title: "Foundry Fuzz & Invariant" },
      { id: "adv-bug-bounty", title: "Bug Bounty (Immunefi)" },
    ],
  },
  {
    id: "ch24-production",
    title: "Chương 24: Production & Monitoring",
    icon: "Activity",
    topics: [
      { id: "adv-cicd-blockchain", title: "CI/CD for Blockchain" },
      { id: "adv-tenderly-monitoring", title: "Tenderly & Monitoring" },
      { id: "adv-defender", title: "OpenZeppelin Defender" },
    ],
  },
];

// ── Helper để tạo coming soon section ──────────────────────────
function comingSoon(id, title, category, topicsList) {
  return {
    id,
    title,
    category,
    badge: { text: "Sắp Ra Mắt", color: "gray" },
    content: [
      {
        type: "note",
        text: "🚧 **Nội dung đang được biên soạn.** Chương này sẽ được cập nhật sớm. Hãy hoàn thiện Khóa Nhập Môn trước để sẵn sàng cho phần nâng cao này.",
      },
      {
        type: "paragraph",
        text: "Chương này sẽ bao gồm các chủ đề sau:",
      },
      {
        type: "list",
        items: topicsList,
      },
      {
        type: "tip",
        text: "**Yêu cầu trước:** Hoàn thành đầy đủ Solidity Language (Chương 10), Solidity Advanced (Chương 11), Security (Chương 12) và Token Standards (Chương 13) trước khi bắt đầu khóa nâng cao.",
      },
    ],
  };
}

export const sections = {
  // ─── CH14: DEVELOPMENT ENVIRONMENT ────────────────────────────

  "adv-hardhat": comingSoon(
    "adv-hardhat",
    "Hardhat Setup & Tasks",
    "Chương 14: Development Environment",
    [
      "Cài đặt Hardhat, cấu hình `hardhat.config.ts`",
      "Viết Script deploy với `hardhat-deploy` hoặc `ignition`",
      "Custom Task với Hardhat — automated scripts",
      "Gas Reporter — phân tích gas tiêu thụ",
      "Coverage — đo độ bao phủ test",
      "Hardhat Plugins ecosystem",
    ]
  ),

  "adv-foundry": comingSoon(
    "adv-foundry",
    "Foundry (Forge, Cast, Anvil)",
    "Chương 14: Development Environment",
    [
      "Cài đặt Foundry: `forge`, `cast`, `anvil`, `chisel`",
      "Forge: Compile, Test, Deploy",
      "Anvil: Local node — fork mainnet",
      "Cast: Command-line EVM interaction",
      "Chisel: Interactive Solidity REPL",
      "So sánh Foundry vs Hardhat — khi nào dùng cái nào",
    ]
  ),

  "adv-testing-framework": comingSoon(
    "adv-testing-framework",
    "Testing Framework",
    "Chương 14: Development Environment",
    [
      "Unit Testing với Foundry / Hardhat",
      "Integration Testing — contract interaction",
      "Fuzz Testing với Foundry `forge fuzz`",
      "Invariant Testing với Foundry `forge invariant`",
      "Mainnet Fork Testing — test với real state",
      "Test Coverage — đạt 100% branch coverage",
    ]
  ),

  // ─── CH15: DEPLOYMENT ──────────────────────────────────────────

  "adv-testnet": comingSoon(
    "adv-testnet",
    "Testnet Deployment",
    "Chương 15: Deployment",
    [
      "Sepolia Testnet — faucet, explorer",
      "Deploy với `forge create` hoặc `hardhat deploy`",
      "Verify contract trên Etherscan",
      "Manage private key an toàn (`.env`, Ledger)",
      "Testnet vs Mainnet: cạm bẫy cần tránh",
    ]
  ),

  "adv-mainnet-deploy": comingSoon(
    "adv-mainnet-deploy",
    "Mainnet Deployment Flow",
    "Chương 15: Deployment",
    [
      "Pre-deploy checklist hoàn chỉnh",
      "Multisig deploy — không dùng EOA deploy mainnet",
      "Contract verification — Etherscan, Sourcify",
      "Constructor arguments encoding",
      "Post-deploy monitoring setup",
      "Emergency response plan",
    ]
  ),

  "adv-hardhat-network": comingSoon(
    "adv-hardhat-network",
    "Hardhat Network & Forking",
    "Chương 15: Deployment",
    [
      "Hardhat Network — local node nhanh nhất",
      "Mainnet Forking — test với real data",
      "Impersonate account — debug mainnet state",
      "Snapshot/Revert — reset state cho testing",
      "Anvil fork — alternative với Foundry",
    ]
  ),

  // ─── CH16: DAPP FRONTEND ───────────────────────────────────────

  "adv-metamask-integration": comingSoon(
    "adv-metamask-integration",
    "MetaMask & WalletConnect",
    "Chương 16: DApp Frontend",
    [
      "MetaMask EIP-1193 Provider API",
      "Connect wallet flow — request accounts",
      "Switch network — add chain",
      "WalletConnect v2 — mobile wallets",
      "Sign message — SIWE (Sign-In with Ethereum)",
      "Handle disconnect, account change events",
    ]
  ),

  "adv-wagmi-rainbowkit": comingSoon(
    "adv-wagmi-rainbowkit",
    "Wagmi & RainbowKit",
    "Chương 16: DApp Frontend",
    [
      "Wagmi v2 — React hooks for Ethereum",
      "`useAccount`, `useBalance`, `useReadContract`, `useWriteContract`",
      "RainbowKit — beautiful wallet connect UI",
      "Transaction lifecycle hooks",
      "Multicall — batch read queries",
      "TanStack Query integration",
    ]
  ),

  "adv-ethersjs-viem": comingSoon(
    "adv-ethersjs-viem",
    "Ethers.js vs Viem",
    "Chương 16: DApp Frontend",
    [
      "Ethers.js v6 — Provider, Signer, Contract",
      "Viem — type-safe, tree-shakable, modern alternative",
      "Khi nào chọn Ethers.js, khi nào chọn Viem?",
      "ABIType — type-safe contract interactions",
      "Reading events, filtering logs",
      "Gas estimation trước khi gửi tx",
    ]
  ),

  // ─── CH17: BACKEND ─────────────────────────────────────────────

  "adv-event-listening": comingSoon(
    "adv-event-listening",
    "Event Listening & Indexing",
    "Chương 17: Backend & Infrastructure",
    [
      "WebSocket provider — real-time event listening",
      "Filter logs — topic0 (event signature), topic1-3 (indexed params)",
      "Historical event query — `eth_getLogs`",
      "Database storage — index event data",
      "Retry logic — handle disconnect",
      "Queue + Worker pattern cho event processing",
    ]
  ),

  "adv-relayer": comingSoon(
    "adv-relayer",
    "Relayer & Meta-transactions",
    "Chương 17: Backend & Infrastructure",
    [
      "Meta-transaction — user ký, relayer trả gas",
      "EIP-2771 — trusted forwarder pattern",
      "Gasless UX — user không cần ETH để interact",
      "OpenZeppelin Defender Relay",
      "Gelato Network automation",
      "Rate limiting relayer — chống spam",
    ]
  ),

  "adv-rpc-infra": comingSoon(
    "adv-rpc-infra",
    "RPC Infrastructure",
    "Chương 17: Backend & Infrastructure",
    [
      "Infura, Alchemy, QuickNode — so sánh",
      "Self-hosted node — Geth, Erigon",
      "Archive Node — full history access",
      "Load balancing RPC",
      "Rate limit handling — exponential backoff",
      "RPC method limits và workarounds",
    ]
  ),

  // ─── CH18: INDEXING & STORAGE ─────────────────────────────────

  "adv-the-graph": comingSoon(
    "adv-the-graph",
    "The Graph & Subgraph",
    "Chương 18: Indexing & Storage",
    [
      "The Graph Protocol — decentralized indexing",
      "Subgraph Schema — GraphQL entities",
      "Mapping handlers — event/call/block handlers",
      "Deploy Subgraph lên The Graph Network",
      "Query Subgraph với GraphQL",
      "Alternatives: Ponder, Envio, Moralis Stream",
    ]
  ),

  "adv-ipfs-arweave": comingSoon(
    "adv-ipfs-arweave",
    "IPFS & Arweave",
    "Chương 18: Indexing & Storage",
    [
      "IPFS — content-addressed storage",
      "Pin file với Pinata, NFT.Storage, Web3.Storage",
      "IPFS gateway — access file từ browser",
      "Arweave — permanent, pay-once storage",
      "Bundlr Network — cheap Arweave upload",
      "IPFS vs Arweave — khi nào dùng cái nào?",
    ]
  ),

  "adv-nft-metadata": comingSoon(
    "adv-nft-metadata",
    "NFT Metadata Standards",
    "Chương 18: Indexing & Storage",
    [
      "OpenSea Metadata Standard — JSON schema",
      "On-chain metadata vs Off-chain (IPFS)",
      "Base64 encoded SVG on-chain",
      "Dynamic metadata — thay đổi theo state",
      "ERC721A — gas optimized minting",
      "Reveal mechanism — pre-reveal, post-reveal",
    ]
  ),

  // ─── CH19: DEFI ────────────────────────────────────────────────

  "adv-amm-dex": comingSoon(
    "adv-amm-dex",
    "AMM & DEX Architecture",
    "Chương 19: DeFi Deep Dive",
    [
      "AMM (Automated Market Maker) — x*y=k formula",
      "Uniswap V2: pair, reserve, price impact",
      "Uniswap V3: concentrated liquidity, ticks, range",
      "Liquidity Provider — LP token, impermanent loss",
      "Price Oracle từ Uniswap V3 TWAP",
      "DEX Aggregator — 1inch, Paraswap",
    ]
  ),

  "adv-lending-protocol": comingSoon(
    "adv-lending-protocol",
    "Lending Protocol",
    "Chương 19: DeFi Deep Dive",
    [
      "Aave V3 architecture — Pool, aToken, debtToken",
      "Collateral Factor, LTV, Health Factor",
      "Liquidation — liquidation bonus",
      "Interest Rate Model — variable vs stable",
      "Flash Loan trong Aave — use cases hợp lệ",
      "Compound V3 — comet architecture",
    ]
  ),

  "adv-yield-farming": comingSoon(
    "adv-yield-farming",
    "Yield Farming & Staking",
    "Chương 19: DeFi Deep Dive",
    [
      "Yield Farming — cơ chế reward distribution",
      "Synthetix StakingRewards — rewardPerToken pattern",
      "ERC4626 Vault — share-based accounting",
      "Auto-compounding — harvester bot",
      "Lock period — ve-token (veToken) model",
      "APY vs APR — tính toán đúng",
    ]
  ),

  // ─── CH20: DAO ─────────────────────────────────────────────────

  "adv-governance-token": comingSoon(
    "adv-governance-token",
    "Governance Token",
    "Chương 20: DAO & Governance",
    [
      "ERC20Votes — delegate voting power",
      "Token distribution — fair launch vs investor allocation",
      "Vote escrow (veCRV model)",
      "Quadratic Voting — giảm whale dominance",
      "Snapshot — off-chain governance",
      "On-chain governance — Governor contract",
    ]
  ),

  "adv-proposal-voting": comingSoon(
    "adv-proposal-voting",
    "Proposal & Voting",
    "Chương 20: DAO & Governance",
    [
      "Governor (OpenZeppelin) — proposal lifecycle",
      "Proposal: Pending → Active → Succeeded/Defeated → Queued → Executed",
      "Quorum requirements",
      "Voting delay vs Voting period",
      "On-chain vs Snapshot voting",
      "DAO Treasury management",
    ]
  ),

  "adv-timelock-multisig": comingSoon(
    "adv-timelock-multisig",
    "Timelock & Multisig",
    "Chương 20: DAO & Governance",
    [
      "TimelockController — schedule, execute, cancel",
      "Minimum delay design (24h vs 48h vs 72h)",
      "Safe (Gnosis Safe) — multisig setup",
      "Safe Modules — automation với Safe",
      "Defender Actions + Relayer",
      "Emergency multisig vs Governance path",
    ]
  ),

  // ─── CH21: CROSS-CHAIN ─────────────────────────────────────────

  "adv-bridge": comingSoon(
    "adv-bridge",
    "Bridge Architecture",
    "Chương 21: Cross-Chain",
    [
      "Lock-and-Mint vs Burn-and-Mint bridge",
      "Native bridge (Arbitrum, Optimism official)",
      "Third-party bridge (Stargate, Across, Hop)",
      "Bridge security risks — reentrancy, validation bugs",
      "Nomad Bridge hack (2022) — phân tích",
      "Canonical vs wrapped token",
    ]
  ),

  "adv-layerzero-ccip": comingSoon(
    "adv-layerzero-ccip",
    "LayerZero & Chainlink CCIP",
    "Chương 21: Cross-Chain",
    [
      "LayerZero V2 — omnichain messaging protocol",
      "OApp, OFT (Omnichain Fungible Token)",
      "Chainlink CCIP — enterprise cross-chain",
      "Message reliability — ordering, retry",
      "Gas payment on source vs destination",
      "Cross-chain smart contract patterns",
    ]
  ),

  "adv-wormhole": comingSoon(
    "adv-wormhole",
    "Wormhole & Cross-chain Messaging",
    "Chương 21: Cross-Chain",
    [
      "Wormhole — Guardians network",
      "VAA (Verified Action Approval)",
      "NTT (Native Token Transfer)",
      "Cross-chain NFT minting",
      "CCTP (Circle Cross-Chain Transfer Protocol) — native USDC bridge",
      "Axelar — general message passing",
    ]
  ),

  // ─── CH22: ENTERPRISE ARCHITECTURE ────────────────────────────

  "adv-upgradeable-system": comingSoon(
    "adv-upgradeable-system",
    "Upgradeable Contract System",
    "Chương 22: Enterprise Architecture",
    [
      "UUPS trong production — safe upgrade workflow",
      "Multi-step upgrade với Timelock",
      "Storage gap — `__gap` pattern cho upgradeable",
      "Initializer vs Constructor",
      "OZ Upgrades plugin — automated storage check",
      "Audit trail cho mỗi upgrade",
    ]
  ),

  "adv-multisig-ops": comingSoon(
    "adv-multisig-ops",
    "Multisig Operations",
    "Chương 22: Enterprise Architecture",
    [
      "Safe Wallet — production setup 4/7",
      "Transaction Builder — batch safe transactions",
      "Safe API — programmatic interaction",
      "Hardware wallet signer (Ledger + Safe)",
      "Emergency procedures với Safe",
      "Role separation: proposer vs executor vs guardian",
    ]
  ),

  "adv-contract-architecture": comingSoon(
    "adv-contract-architecture",
    "Large Scale Architecture",
    "Chương 22: Enterprise Architecture",
    [
      "Contract Registry pattern",
      "Protocol-owned liquidity",
      "Fee switch mechanism",
      "Protocol pause — emergency circuit breaker",
      "Contract versioning strategy",
      "Real-world case study: Aave V3 architecture",
    ]
  ),

  // ─── CH23: AUDIT ───────────────────────────────────────────────

  "adv-slither-mythril": comingSoon(
    "adv-slither-mythril",
    "Slither & Mythril",
    "Chương 23: Audit & Bug Bounty",
    [
      "Slither — static analysis setup & CI/CD integration",
      "Slither detectors — false positive tuning",
      "Mythril — symbolic execution deep dive",
      "Manticore — formal verification tool",
      "Reading audit report — Severity: Critical/High/Medium/Low",
      "Remediate audit findings",
    ]
  ),

  "adv-foundry-fuzz": comingSoon(
    "adv-foundry-fuzz",
    "Foundry Fuzz & Invariant Testing",
    "Chương 23: Audit & Bug Bounty",
    [
      "Fuzz testing — `testFuzz_` pattern",
      "Invariant testing — `invariant_` pattern",
      "Handler contract — guide fuzzer",
      "Foundry cheatcodes — `vm.assume`, `vm.bound`",
      "Stateful fuzzing — ghost variables",
      "Finding real bugs with fuzzing",
    ]
  ),

  "adv-bug-bounty": comingSoon(
    "adv-bug-bounty",
    "Bug Bounty (Immunefi)",
    "Chương 23: Audit & Bug Bounty",
    [
      "Immunefi — DeFi bug bounty platform",
      "Scope definition — in-scope vs out-of-scope",
      "Severity levels — Critical (> $1M) to Low",
      "Proof of Concept — viết PoC exploit",
      "Responsible disclosure — báo cáo đúng cách",
      "Case study — notable bugs & payouts",
    ]
  ),

  // ─── CH24: PRODUCTION ──────────────────────────────────────────

  "adv-cicd-blockchain": comingSoon(
    "adv-cicd-blockchain",
    "CI/CD for Blockchain",
    "Chương 24: Production & Monitoring",
    [
      "GitHub Actions — forge test, slither, coverage",
      "Automated deployment pipeline",
      "Environment management — dev/staging/mainnet",
      "Secret management — không hardcode private key",
      "Pre-commit hooks — format, lint, test",
      "Release workflow — tag, changelog, deploy",
    ]
  ),

  "adv-tenderly-monitoring": comingSoon(
    "adv-tenderly-monitoring",
    "Tenderly & Monitoring",
    "Chương 24: Production & Monitoring",
    [
      "Tenderly — debug failed transaction",
      "Simulate transaction trước khi gửi",
      "Tenderly Alerts — notify khi có event",
      "Dune Analytics — on-chain data dashboard",
      "Grafana + custom metrics",
      "On-chain monitoring với bot",
    ]
  ),

  "adv-defender": comingSoon(
    "adv-defender",
    "OpenZeppelin Defender",
    "Chương 24: Production & Monitoring",
    [
      "Defender 2.0 — overview & setup",
      "Relayer — gasless transaction service",
      "Actions — automated scripts (cron, webhook)",
      "Monitor — alert trên event / state change",
      "Upgrade with Defender — multisig + timelock",
      "Access Control Center — manage roles",
    ]
  ),
};
