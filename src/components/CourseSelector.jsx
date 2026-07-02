import { BookOpen, Code2, Sparkles, ArrowRight, Layers, FileCode2 } from "lucide-react";

export default function CourseSelector({ onSelectCourse }) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
      </div>

      <div className="max-w-4xl w-full z-10 text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 font-semibold text-sm mb-6 shadow-sm border border-brand-100 dark:border-brand-800/50">
          <Sparkles size={16} />
          <span>Hệ sinh thái học tập Front-End</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight mb-6">
          Nâng Tầm Kỹ Năng <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-blue-600">
            Lập Trình Web
          </span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Chọn lộ trình phù hợp với mục tiêu của bạn. Từ xây dựng giao diện tĩnh tuyệt đẹp đến lập trình logic động phức tạp với JavaScript.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full z-10 px-2">
        {/* HTML/CSS Card */}
        <button
          onClick={() => onSelectCourse('html-css')}
          className="group relative text-left p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-none hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full pointer-events-none" />
          
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
            <FileCode2 size={28} className="text-white" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            HTML & CSS Basics
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 line-clamp-3 leading-relaxed">
            Học cách xây dựng cấu trúc website vững chắc và trang trí giao diện chuyên nghiệp với HTML5, CSS3, Flexbox, Grid và Bootstrap.
          </p>
          
          <div className="flex items-center text-blue-600 dark:text-blue-400 font-bold group-hover:gap-3 transition-all duration-300">
            <span>Bắt đầu học ngay</span>
            <ArrowRight size={18} className="ml-2" />
          </div>
        </button>

        {/* JS Card */}
        <button
          onClick={() => onSelectCourse('js')}
          className="group relative text-left p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-none hover:shadow-2xl hover:shadow-amber-500/10 dark:hover:shadow-amber-900/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent rounded-bl-full pointer-events-none" />
          
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-6 shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform duration-300">
            <Code2 size={28} className="text-white" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            JavaScript Fundamentals
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 line-clamp-3 leading-relaxed">
            Khóa học chuyên sâu về tư duy lập trình logic, cấu trúc dữ liệu, thuật toán, OOP và thao tác với DOM để tạo ra web động.
          </p>
          
          <div className="flex items-center text-amber-600 dark:text-amber-400 font-bold group-hover:gap-3 transition-all duration-300">
            <span>Bắt đầu học ngay</span>
            <ArrowRight size={18} className="ml-2" />
          </div>
        </button>
      </div>

      <div className="mt-16 text-center z-10">
        <p className="text-sm text-gray-400 dark:text-gray-500 flex items-center justify-center gap-2">
          <Layers size={14} />
          <span>Hệ thống tài liệu Upgrade Myself</span>
        </p>
      </div>
    </div>
  );
}
