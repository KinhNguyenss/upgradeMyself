import {
  ArrowRight, Code2, FileCode2, Sparkles, Layers,
  Shield, Coins, Network, Lock, Zap, Sun, Moon
} from "lucide-react";

function CourseCard({ courseId, iconBg, iconGradient, Icon, iconColor,
  title, description, badge, badgeColor, labelText, labelColor, onSelect, comingSoon }) {
  return (
    <button
      onClick={() => !comingSoon && onSelect(courseId)}
      className={`group relative text-left p-6 rounded-2xl bg-white dark:bg-surface-900 border border-surface-200 dark:border-surface-800 shadow-subtle transition-all duration-200 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
        ${comingSoon
          ? "cursor-default opacity-60"
          : `hover:shadow-elevated hover:border-surface-300 dark:hover:border-surface-700 cursor-pointer`
        }`}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute top-5 right-5 z-10">
          <span className={`inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-bold uppercase tracking-wider ${badgeColor}`}>
            {badge}
          </span>
        </div>
      )}

      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${iconGradient} flex items-center justify-center mb-4 ${iconBg}`}
        style={{ width: "44px", height: "44px" }}>
        <Icon size={22} className="text-white" />
      </div>

      <h2 className="text-lg font-bold text-surface-900 dark:text-white mb-2">{title}</h2>
      <p className="text-surface-500 dark:text-surface-400 mb-6 text-[13.5px] leading-relaxed line-clamp-3">{description}</p>

      <div className={`flex items-center font-semibold text-[13px] ${labelColor} ${!comingSoon ? "group-hover:gap-2" : "opacity-70"} transition-all duration-200 gap-1`}>
        <span>{labelText}</span>
        {!comingSoon && <ArrowRight size={14} className="mt-0.5" />}
        {comingSoon && <span className="ml-1 text-[11px] font-normal uppercase tracking-wider">(Coming Soon)</span>}
      </div>
    </button>
  );
}

export default function CourseSelector({ onSelectCourse, darkMode, onToggleDark }) {
  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 flex flex-col items-center justify-start py-12 px-4 relative overflow-hidden">
      {/* Background (Subtle grid instead of big blur blobs) */}
      <div className="absolute inset-0 z-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTUwLCAxNTAsIDE1MCwgMC4xKSIvPjwvc3ZnPg==')] opacity-50 dark:opacity-20 pointer-events-none" />

      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={onToggleDark}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-300 transition-all duration-300 shadow-subtle hover:shadow-elevated hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <span className="relative w-5 h-5 flex items-center justify-center">
            <Sun
              size={18}
              className={`absolute inset-0 transition-all duration-300 ${darkMode ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
                } text-amber-500`}
            />
            <Moon
              size={18}
              className={`absolute inset-0 transition-all duration-300 ${darkMode ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
                } text-blue-400`}
            />
          </span>
        </button>
      </div>

      {/* Header */}
      <div className="max-w-4xl w-full z-10 flex flex-col items-center text-center mb-12">
        <img 
          src="/logo.png" 
          alt="Upgrade Myself Logo" 
          className="w-24 h-24 object-contain mb-6 drop-shadow-2xl rounded-2xl" 
        />
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-semibold text-[11px] uppercase tracking-wider mb-5 border border-brand-100 dark:border-brand-800/50">
          <Sparkles size={12} />
          <span>Hệ sinh thái học tập</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-surface-950 dark:text-white tracking-tight mb-4 leading-tight">
          Kính Nguyễn Lộ Trình Lập Trình
        </h1>
        <p className="text-base text-surface-500 dark:text-surface-400 max-w-xl mx-auto leading-relaxed">
          Từ nền tảng Front-End, Backend, Fullstack và Web3 & Blockchain Dapp
        </p>
      </div>

      {/* ─── Section: Front-End ─────────────────────────────────── */}
      <div className="max-w-4xl w-full z-10 mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-7 h-7 rounded border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 flex items-center justify-center shadow-subtle">
            <Code2 size={14} className="text-surface-600 dark:text-surface-300" />
          </div>
          <h2 className="text-[15px] font-bold text-surface-900 dark:text-surface-100 uppercase tracking-wider">Lập Trình Web</h2>
          <div className="flex-1 h-px bg-surface-200 dark:bg-surface-800" />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <CourseCard
            courseId="html-css"
            iconBg=""
            iconGradient="from-blue-500 to-indigo-600"
            Icon={FileCode2}
            title="HTML & CSS Cơ bản"
            description="Xây dựng cấu trúc website vững chắc và trang trí giao diện chuyên nghiệp với HTML5, CSS3, Flexbox, Grid và Bootstrap."
            labelText="Start Learning"
            labelColor="text-blue-600 dark:text-blue-400"
            onSelect={onSelectCourse}
          />
          <CourseCard
            courseId="js"
            iconBg=""
            iconGradient="from-amber-400 to-orange-500"
            Icon={Code2}
            title="JavaScript Cơ bản"
            description="Tư duy lập trình logic, cấu trúc dữ liệu, thuật toán, OOP và thao tác DOM để tạo ra web động."
            labelText="Start Learning"
            labelColor="text-amber-600 dark:text-amber-400"
            onSelect={onSelectCourse}
          />
        </div>
      </div>

      {/* ─── Section: Blockchain ────────────────────────────────── */}
      <div className="max-w-4xl w-full z-10 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-7 h-7 rounded border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 flex items-center justify-center shadow-subtle">
            <Network size={14} className="text-surface-600 dark:text-surface-300" />
          </div>
          <h2 className="text-[15px] font-bold text-surface-900 dark:text-surface-100 uppercase tracking-wider">Blockchain Series</h2>
          <div className="flex-1 h-px bg-surface-200 dark:bg-surface-800" />
        </div>

        {/* Lộ trình badge */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-xs text-surface-400 dark:text-surface-500 font-medium uppercase tracking-wider">Lộ trình đề xuất:</span>
          {["Tổng Quan", "Cơ Bản", "Nâng Cao", "Lưu ý vừa học vừa code tìm hiểu thêm"].map((s, i) => (
            <span key={s} className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold text-surface-600 dark:text-surface-400 bg-surface-100 dark:bg-surface-800 px-2 py-0.5 rounded border border-surface-200 dark:border-surface-700">{s}</span>
              {i < 2 && <ArrowRight size={10} className="text-surface-300 dark:text-surface-600" />}
            </span>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {/* Blockchain Overview */}
          <CourseCard
            courseId="blockchain-overview"
            iconBg=""
            iconGradient="from-emerald-500 to-teal-600"
            Icon={Network}
            badge="Hoàn chỉnh"
            badgeColor="bg-emerald-100/50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/30"
            title="Blockchain Tổng Quan"
            description="DLT, Cryptography, Consensus, Block Structure, Transaction, Gas, EVM, RPC Layer và Smart Contract — nền tảng bắt buộc."
            labelText="Start Learning"
            labelColor="text-emerald-600 dark:text-emerald-400"
            onSelect={onSelectCourse}
          />

          {/* Blockchain Basic */}
          <CourseCard
            courseId="blockchain-basic"
            iconBg=""
            iconGradient="from-violet-500 to-purple-600"
            Icon={Shield}
            badge="Cập nhật"
            badgeColor="bg-violet-100/50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400 border-violet-200 dark:border-violet-800/30"
            title="Blockchain Cơ Bản"
            description="Solidity Language, Solidity Advanced, Smart Contract Security và Token Standards (ERC20, ERC721, ERC1155...)."
            labelText="Start Learning"
            labelColor="text-violet-600 dark:text-violet-400"
            onSelect={onSelectCourse}
          />

          {/* Blockchain Advanced */}
          <CourseCard
            courseId="blockchain-advanced"
            iconBg=""
            iconGradient="from-surface-400 to-surface-500"
            Icon={Zap}
            badge="Sắp ra mắt"
            badgeColor="bg-surface-100/50 text-surface-500 dark:bg-surface-800/30 dark:text-surface-400 border-surface-200 dark:border-surface-700/50"
            title="Blockchain Nâng Cao"
            description="Dev Environment, Deployment, DApp Frontend, DeFi, DAO, Cross-Chain, Enterprise Architecture, Audit & Production."
            labelText="View Details"
            labelColor="text-surface-600 dark:text-surface-400"
            onSelect={onSelectCourse}
            comingSoon={true}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-10 text-center z-10">
        <p className="text-[11px] text-surface-400 dark:text-surface-500 flex items-center justify-center gap-2 font-medium tracking-wide uppercase">
          <Layers size={12} />
          <span>Hệ thống tài liệu Upgrade Myself · 5 khóa học</span>
        </p>
      </div>
    </div>
  );
}
