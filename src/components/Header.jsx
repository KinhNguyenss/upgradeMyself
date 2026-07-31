import { Sun, Moon, Menu, ChevronRight, Home, Terminal } from "lucide-react";

export default function Header({
  darkMode,
  onToggleDark,
  breadcrumb,
  onToggleSidebar,
  onBackToHome,
  onToggleSandbox
}) {
  return (
    <header className="sticky top-0 z-30 bg-surface-50/80 dark:bg-surface-950/80 backdrop-blur-md layout-border-b">
      <div className="flex items-center justify-between px-4 md:px-6 h-14">
        {/* Left: Mobile menu + Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Sidebar Toggle (Mobile + Desktop) */}
          <button
            onClick={onToggleSidebar}
            className="p-1.5 rounded-md hover:bg-surface-200/50 dark:hover:bg-surface-800/60 text-surface-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <Menu size={20} />
          </button>

          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm min-w-0">
            <button 
              onClick={onBackToHome}
              className="text-surface-400 dark:text-surface-500 hover:text-surface-800 dark:hover:text-surface-200 shrink-0 hidden sm:block text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:underline"
            >
              KinhNguyen Courses
            </button>
            {breadcrumb.category && (
              <>
                <ChevronRight
                  size={14}
                  className="text-surface-300 dark:text-surface-700 shrink-0 hidden sm:block"
                />
                <span className="text-surface-500 dark:text-surface-400 shrink-0 hidden sm:block text-[13px] font-medium">
                  {breadcrumb.category}
                </span>
              </>
            )}
            {breadcrumb.topic && (
              <>
                <ChevronRight
                  size={14}
                  className="text-surface-300 dark:text-surface-700 shrink-0"
                />
                <span className="text-surface-900 dark:text-surface-100 font-semibold text-[13px] truncate">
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
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-900 hover:bg-surface-50 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-300 transition-all duration-150 text-[13px] font-medium shadow-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <Home size={16} />
            <span className="hidden sm:inline">Home</span>
          </button>

          {/* Sandbox Toggle */}
          <button
            onClick={onToggleSandbox}
            title="Open Code Sandbox"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-brand-600 hover:bg-brand-500 text-white transition-all duration-150 text-[13px] font-bold shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 hover:-translate-y-0.5"
          >
            <Terminal size={15} />
            <span className="hidden sm:inline">Code Editor</span>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDark}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-900 hover:bg-surface-50 dark:hover:bg-surface-800 text-surface-600 dark:text-surface-300 transition-all duration-150 text-[13px] font-medium shadow-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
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
