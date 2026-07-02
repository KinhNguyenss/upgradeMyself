import { useState, useCallback, memo } from "react";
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
  gray: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400",
};

const CategorySection = memo(({ category, activeTopicId, onSelectTopic }) => {
  const [isOpen, setIsOpen] = useState(true);
  const Icon = iconMap[category.icon] || Layers;

  const hasActiveTopic = category.topics.some((t) => t.id === activeTopicId);

  return (
    <div className="mb-1">
      <button
        onClick={() => setIsOpen((v) => !v)}
        className={`category-header w-full group ${
          hasActiveTopic
            ? "text-brand-700 dark:text-brand-300"
            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Icon
            size={15}
            className={`shrink-0 ${
              hasActiveTopic
                ? "text-brand-600 dark:text-brand-400"
                : "text-gray-400 dark:text-gray-500"
            }`}
          />
          <span className="truncate text-xs">{category.title}</span>
        </div>
        <ChevronRight
          size={14}
          className={`shrink-0 transition-transform duration-200 text-gray-400 ${
            isOpen ? "rotate-90" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-0.5 ml-4 pl-2 border-l border-gray-200 dark:border-gray-700">
          {category.topics.map((topic) => {
            const isActive = topic.id === activeTopicId;
            return (
              <button
                key={topic.id}
                onClick={() => onSelectTopic(topic.id, category.title)}
                className={`sidebar-item w-full text-left ${
                  isActive ? "sidebar-item-active" : "sidebar-item-inactive"
                }`}
              >
                <span className="truncate text-xs leading-relaxed">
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
  onSelectTopic,
  mobileOpen,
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

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo / Header */}
      <button 
        onClick={onBackToHome}
        className="flex items-center gap-3 px-4 py-5 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors w-full text-left"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center shadow-md shrink-0">
          <BookOpen size={15} className="text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-sm text-gray-900 dark:text-white truncate leading-tight">
            {courseTitle}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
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
            className="ml-auto p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 lg:hidden"
          >
            <X size={16} />
          </div>
        )}
      </button>

      {/* Nav Categories */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
          Chủ Đề
        </p>
        {navigationData && navigationData.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            activeTopicId={activeTopicId}
            onSelectTopic={handleSelectTopic}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
        <p className="text-[10px] text-gray-400 dark:text-gray-500 text-center">
          v1.0 — {courseTitle}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 shrink-0 h-screen sticky top-0 bg-white dark:bg-gray-900 sidebar-shadow overflow-hidden">
        {sidebarContent}
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={onMobileClose}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-900 shadow-2xl lg:hidden flex flex-col">
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}
