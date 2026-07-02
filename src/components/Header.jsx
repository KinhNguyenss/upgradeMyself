import { Sun, Moon, Menu, ChevronRight, Home } from "lucide-react";

export default function Header({
  darkMode,
  onToggleDark,
  breadcrumb,
  onMobileMenuOpen,
  onBackToHome,
}) {
  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex items-center justify-between px-4 md:px-6 h-14">
        {/* Left: Mobile menu + Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile hamburger */}
          <button
            onClick={onMobileMenuOpen}
            className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
          >
            <Menu size={20} />
          </button>

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm min-w-0">
            <button 
              onClick={onBackToHome}
              className="text-gray-400 dark:text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 shrink-0 hidden sm:block text-xs font-bold uppercase tracking-wider transition-colors"
            >
              KinhNguyen Courses
            </button>
            {breadcrumb.category && (
              <>
                <ChevronRight
                  size={14}
                  className="text-gray-300 dark:text-gray-600 shrink-0 hidden sm:block"
                />
                <span className="text-gray-500 dark:text-gray-400 shrink-0 hidden sm:block text-xs">
                  {breadcrumb.category}
                </span>
              </>
            )}
            {breadcrumb.topic && (
              <>
                <ChevronRight
                  size={14}
                  className="text-gray-300 dark:text-gray-600 shrink-0"
                />
                <span className="text-gray-900 dark:text-white font-semibold text-sm truncate">
                  {breadcrumb.topic}
                </span>
              </>
            )}
          </nav>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2 shrink-0 ml-4">
          <button
            onClick={onBackToHome}
            title="Back to Courses"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-all duration-200 text-sm font-medium shadow-sm"
          >
            <Home size={16} />
            <span className="hidden sm:inline">Home</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDark}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-all duration-200 text-sm font-medium shadow-sm"
          >
            <span className="relative w-4 h-4">
              <Sun
                size={15}
                className={`absolute inset-0 transition-all duration-300 ${darkMode ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
                  } text-amber-500`}
              />
              <Moon
                size={15}
                className={`absolute inset-0 transition-all duration-300 ${darkMode ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
                  } text-blue-400`}
              />
            </span>
            <span className="hidden sm:inline text-xs">
              {darkMode ? "Dark" : "Light"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
