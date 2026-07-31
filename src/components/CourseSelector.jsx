import {
  BookOpen, Code2, Sparkles, ArrowRight, Layers, FileCode2,
  Shield, Coins, Network, Lock, Zap
} from "lucide-react";

function CourseCard({ courseId, gradient, shadowColor, iconBg, iconGradient, Icon, iconColor,
  title, description, badge, badgeColor, labelText, labelColor, onSelect, comingSoon }) {
  return (
    <button
      onClick={() => !comingSoon && onSelect(courseId)}
      className={`group relative text-left p-7 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-none transition-all duration-300 overflow-hidden
        ${comingSoon
          ? "cursor-default opacity-85"
          : `hover:shadow-2xl ${shadowColor} hover:-translate-y-1 cursor-pointer`
        }`}
    >
      {/* Corner Glow */}
      <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-br ${gradient} rounded-bl-full pointer-events-none`} />

      {/* Badge */}
      {badge && (
        <div className="absolute top-5 right-5 z-10">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${badgeColor}`}>
            {badge}
          </span>
        </div>
      )}

      {/* Icon */}
      <div className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${iconGradient} flex items-center justify-center mb-5 shadow-lg ${iconBg} ${!comingSoon ? "group-hover:scale-110 transition-transform duration-300" : ""}`}
        style={{ width: "52px", height: "52px" }}>
        <Icon size={26} className="text-white" />
      </div>

      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm leading-relaxed">{description}</p>

      <div className={`flex items-center font-bold text-sm ${labelColor} ${!comingSoon ? "group-hover:gap-3" : "opacity-50"} transition-all duration-300`}>
        <span>{labelText}</span>
        {!comingSoon && <ArrowRight size={16} className="ml-2" />}
        {comingSoon && <span className="ml-2 text-xs font-normal">(sắp có)</span>}
      </div>
    </button>
  );
}

export default function CourseSelector({ onSelectCourse }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-start py-12 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-500/8 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/8 blur-[140px]" />
        <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-emerald-500/6 blur-[100px]" />
      </div>

      {/* Header */}
      <div className="max-w-5xl w-full z-10 text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-semibold text-sm mb-5 shadow-sm border border-brand-100 dark:border-brand-800/50">
          <Sparkles size={15} />
          <span>Hệ sinh thái học tập — Upgrade Myself</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4 leading-tight">
          Chọn Lộ Trình{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-blue-600">
            Học Tập
          </span>
        </h1>
        <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
          Từ nền tảng Front-End đến Blockchain Enterprise — lộ trình từng bước, bài bản và thực chiến.
        </p>
      </div>

      {/* ─── Section: Front-End ─────────────────────────────────── */}
      <div className="max-w-5xl w-full z-10 mb-10">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/30">
            <Code2 size={16} className="text-white" />
          </div>
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">Lập Trình Web</h2>
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <CourseCard
            courseId="html-css"
            gradient="from-blue-500/10 to-transparent"
            shadowColor="hover:shadow-blue-500/10 dark:hover:shadow-blue-900/20"
            iconBg="shadow-blue-500/30"
            iconGradient="from-blue-500 to-indigo-600"
            Icon={FileCode2}
            title="HTML & CSS Basics"
            description="Xây dựng cấu trúc website vững chắc và trang trí giao diện chuyên nghiệp với HTML5, CSS3, Flexbox, Grid và Bootstrap."
            labelText="Bắt đầu học ngay"
            labelColor="text-blue-600 dark:text-blue-400"
            onSelect={onSelectCourse}
          />
          <CourseCard
            courseId="js"
            gradient="from-amber-500/10 to-transparent"
            shadowColor="hover:shadow-amber-500/10 dark:hover:shadow-amber-900/20"
            iconBg="shadow-amber-500/30"
            iconGradient="from-amber-400 to-orange-500"
            Icon={Code2}
            title="JavaScript Fundamentals"
            description="Tư duy lập trình logic, cấu trúc dữ liệu, thuật toán, OOP và thao tác DOM để tạo ra web động."
            labelText="Bắt đầu học ngay"
            labelColor="text-amber-600 dark:text-amber-400"
            onSelect={onSelectCourse}
          />
        </div>
      </div>

      {/* ─── Section: Blockchain ────────────────────────────────── */}
      <div className="max-w-5xl w-full z-10 mb-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-500/30">
            <Network size={16} className="text-white" />
          </div>
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">Blockchain Series</h2>
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
        </div>

        {/* Lộ trình badge */}
        <div className="flex items-center gap-2 mb-5 pl-1">
          <span className="text-xs text-gray-400 dark:text-gray-500">Lộ trình đề xuất:</span>
          {["Tổng Quan", "Nhập Môn Dev", "Nâng Cao"].map((s, i) => (
            <span key={s} className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-md">{s}</span>
              {i < 2 && <ArrowRight size={10} className="text-gray-300 dark:text-gray-600" />}
            </span>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {/* Blockchain Overview */}
          <CourseCard
            courseId="blockchain-overview"
            gradient="from-emerald-500/10 to-transparent"
            shadowColor="hover:shadow-emerald-500/10 dark:hover:shadow-emerald-900/20"
            iconBg="shadow-emerald-500/30"
            iconGradient="from-emerald-500 to-teal-600"
            Icon={Network}
            badge="Hoàn chỉnh"
            badgeColor="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
            title="Blockchain Tổng Quan"
            description="DLT, Cryptography, Consensus, Block Structure, Transaction, Gas, EVM, RPC Layer và Smart Contract — nền tảng bắt buộc."
            labelText="Bắt đầu học ngay"
            labelColor="text-emerald-600 dark:text-emerald-400"
            onSelect={onSelectCourse}
          />

          {/* Blockchain Basic */}
          <CourseCard
            courseId="blockchain-basic"
            gradient="from-violet-500/10 to-transparent"
            shadowColor="hover:shadow-violet-500/10 dark:hover:shadow-violet-900/20"
            iconBg="shadow-violet-500/30"
            iconGradient="from-violet-500 to-purple-600"
            Icon={Shield}
            badge="Hoàn chỉnh"
            badgeColor="bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400 border border-violet-200 dark:border-violet-800"
            title="Nhập Môn Blockchain Dev"
            description="Solidity Language, Solidity Advanced, Smart Contract Security và Token Standards (ERC20, ERC721, ERC1155...)."
            labelText="Bắt đầu học ngay"
            labelColor="text-violet-600 dark:text-violet-400"
            onSelect={onSelectCourse}
          />

          {/* Blockchain Advanced */}
          <CourseCard
            courseId="blockchain-advanced"
            gradient="from-rose-500/10 to-transparent"
            shadowColor="hover:shadow-rose-500/10 dark:hover:shadow-rose-900/20"
            iconBg="shadow-rose-500/30"
            iconGradient="from-rose-500 to-pink-600"
            Icon={Zap}
            badge="Sắp ra mắt"
            badgeColor="bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 border border-gray-200 dark:border-gray-700"
            title="Blockchain Nâng Cao"
            description="Dev Environment, Deployment, DApp Frontend, DeFi, DAO, Cross-Chain, Enterprise Architecture, Audit & Production."
            labelText="Xem lộ trình"
            labelColor="text-rose-600 dark:text-rose-400"
            onSelect={onSelectCourse}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 text-center z-10">
        <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center justify-center gap-2">
          <Layers size={12} />
          <span>Hệ thống tài liệu Upgrade Myself · 5 khóa học · Liên tục cập nhật</span>
        </p>
      </div>
    </div>
  );
}
