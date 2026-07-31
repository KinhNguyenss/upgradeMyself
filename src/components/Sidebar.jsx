import { useState, useCallback, memo, useEffect } from "react";
import {
  ChevronRight,
  Layers,
  Code2,
  GitBranch,
  Type,
  Database,
  Boxes,
  Globe,
  Layout,
  Zap,
  BookOpen,
  X,
  Menu,
} from "lucide-react";

const iconMap = {
  Layers,
  Code2,
  GitBranch,
  Type,
  Database,
  Boxes,
  Globe,
  Layout,
  Zap,
};

const badgeColors = {
  green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
  blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
  purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400",
  red: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  gray: "bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-400",
};

const CategorySection = memo(({ category, activeTopicId, visitedTopics, onSelectTopic }) => {
  const [isOpen, setIsOpen] = useState(true);
  const Icon = iconMap[category.icon] || Layers;

  const hasActiveTopic = category.topics.some((t) => t.id === activeTopicId);

  return (
    <div className="mb-1">
      <button
        onClick={() => setIsOpen((v) => !v)}
        className={`category-header w-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
          hasActiveTopic
            ? "text-surface-900 dark:text-surface-100"
            : "text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800/60"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Icon
            size={15}
            className={`shrink-0 ${
              hasActiveTopic
                ? "text-surface-800 dark:text-surface-200"
                : "text-surface-400 dark:text-surface-500"
            }`}
          />
          <span className="truncate text-xs">{category.title}</span>
        </div>
        <ChevronRight
          size={14}
          className={`shrink-0 transition-transform duration-200 ${hasActiveTopic ? 'text-surface-500' : 'text-surface-400'} ${
            isOpen ? "rotate-90" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-0.5 ml-4 pl-2 border-l border-surface-200 dark:border-surface-800">
          {category.topics.map((topic) => {
            const isActive = topic.id === activeTopicId;
            const isVisited = visitedTopics?.[topic.id] && !isActive;
            return (
              <button
                key={topic.id}
                onClick={() => onSelectTopic(topic.id, category.title)}
                className={`sidebar-item w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  isActive ? "sidebar-item-active" : "sidebar-item-inactive"
                } ${isVisited ? "text-surface-400 dark:text-surface-500" : ""}`}
              >
                <span className="truncate text-[13px] leading-relaxed">
                  {topic.title}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
});

CategorySection.displayName = "CategorySection";

export default function Sidebar({
  navigationData,
  courseTitle = "JS Fundamentals",
  courseSubtitle = "Learning Guide",
  activeTopicId,
  visitedTopics,
  onSelectTopic,
  mobileOpen,
  desktopSidebarOpen = true,
  onMobileClose,
  onBackToHome,
}) {
  const handleSelectTopic = useCallback(
    (topicId, categoryTitle) => {
      onSelectTopic(topicId, categoryTitle);
      onMobileClose?.();
    },
    [onSelectTopic, onMobileClose]
  );

  // Auto-scroll sidebar to active topic when navigating
  useEffect(() => {
    const timer = setTimeout(() => {
      const activeItems = document.querySelectorAll(".sidebar-item-active");
      activeItems.forEach(el => {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }, 50);
    return () => clearTimeout(timer);
  }, [activeTopicId]);

  const sidebarContent = (
    <div className="flex flex-col h-full w-[260px]">
      {/* Logo / Header */}
      <button 
        onClick={onBackToHome}
        className="flex items-center gap-3 px-4 py-5 layout-border-b hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors w-full text-left focus-visible:outline-none focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center shadow-md shrink-0">
          <BookOpen size={15} className="text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-[13px] text-surface-900 dark:text-white truncate leading-tight">
            {courseTitle}
          </p>
          <p className="text-[11px] text-surface-500 dark:text-surface-400 truncate mt-0.5">
            {courseSubtitle}
          </p>
        </div>
        {/* Mobile close button */}
        {onMobileClose && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              onMobileClose();
            }}
            className="ml-auto p-1 rounded-md hover:bg-surface-200 dark:hover:bg-surface-700 text-surface-400 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <X size={16} />
          </div>
        )}
      </button>

      {/* Nav Categories */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <p className="px-3 mb-3 text-[10px] font-bold uppercase tracking-[0.1em] text-surface-400 dark:text-surface-500">
          Chủ Đề
        </p>
        {navigationData && navigationData.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            activeTopicId={activeTopicId}
            visitedTopics={visitedTopics}
            onSelectTopic={handleSelectTopic}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-surface-200 dark:border-surface-800">
        <p className="text-[10px] text-surface-400 dark:text-surface-500 text-center font-medium">
          v1.0 — {courseTitle}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex flex-col shrink-0 h-screen sticky top-0 bg-surface-50/50 dark:bg-surface-950/50 overflow-hidden transition-all duration-300 ease-in-out ${desktopSidebarOpen ? "w-[260px] layout-border-r" : "w-0 border-none"}`}>
        {sidebarContent}
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-surface-950/20 dark:bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={onMobileClose}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-[260px] bg-white dark:bg-surface-950 shadow-2xl lg:hidden flex flex-col">
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}
