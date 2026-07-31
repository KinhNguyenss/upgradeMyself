import { memo } from "react";
import { Info, Lightbulb, AlertTriangle, BookOpen } from "lucide-react";
import CodeBlock from "./CodeBlock";
import TableBlock from "./TableBlock";

// Renders inline markdown-like bold and code
function renderInline(text) {
  if (!text) return null;
  // Split on **bold** and `code`
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-gray-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="bg-surface-100 dark:bg-surface-800 text-brand-600 dark:text-brand-400 px-1.5 py-0.5 rounded-md text-[0.85em] font-mono font-medium border border-surface-200 dark:border-surface-700/60"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

// Renders a list item (supports bold and inline code)
function renderListItem(item) {
  // Split leading bold label like "**Label**:"
  const parts = item.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-gray-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="bg-surface-100 dark:bg-surface-800 text-brand-600 dark:text-brand-400 px-1.5 py-0.5 rounded-md text-[0.85em] font-mono font-medium border border-surface-200 dark:border-surface-700/60"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

const badgeColors = {
  green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60",
  blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60",
  purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200 dark:border-purple-800/60",
  red: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border border-red-200 dark:border-red-800/60",
  gray: "bg-surface-100 text-surface-600 dark:bg-surface-800/60 dark:text-surface-400 border border-surface-200 dark:border-surface-700",
};

function ContentBlock({ block }) {
  switch (block.type) {
    case "concept":
      return (
        <div className="my-6 rounded-xl overflow-hidden border border-surface-200 dark:border-surface-800 shadow-subtle bg-white dark:bg-surface-900/50">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-surface-200 dark:border-surface-800 bg-surface-50 dark:bg-surface-900">
            <BookOpen size={16} className="text-brand-600 dark:text-brand-400 shrink-0" />
            <span className="text-[13px] font-semibold uppercase tracking-wider text-surface-700 dark:text-surface-300">
              Khái Niệm Trọng Tâm
            </span>
          </div>
          <div className="px-5 py-4">
            <p className="text-[15px] text-surface-800 dark:text-surface-200 leading-relaxed">
              {renderInline(block.text)}
            </p>
          </div>
        </div>
      );

    case "paragraph":
      return (
        <p className="text-surface-700 dark:text-surface-300 leading-[1.65] mb-4 text-[15px]">
          {renderInline(block.text)}
        </p>
      );

    case "subsection":
      return (
        <div className="mt-8 mb-4">
          <h3 className="text-[1.1rem] font-semibold text-surface-900 dark:text-surface-100">
            {block.title}
          </h3>
          {block.text && (
            <p className="mt-2 text-surface-600 dark:text-surface-400 text-[15px] leading-relaxed">
              {renderInline(block.text)}
            </p>
          )}
        </div>
      );

    case "list":
      return (
        <ul className="mb-5 space-y-2.5 ml-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-[15px] text-surface-700 dark:text-surface-300">
              <span className="mt-[0.45rem] w-1.5 h-1.5 rounded-full bg-surface-300 dark:bg-surface-600 shrink-0" />
              <span className="leading-relaxed">{renderListItem(item)}</span>
            </li>
          ))}
        </ul>
      );

    case "table":
      return <TableBlock headers={block.headers} rows={block.rows} />;

    case "code":
      return (
        <CodeBlock
          code={block.code}
          language={block.language || "javascript"}
          label={block.label}
        />
      );

    case "note":
      return (
        <div className="note-box my-6">
          <Info size={16} className="text-surface-500 dark:text-surface-400 shrink-0 mt-0.5" />
          <p className="text-[14.5px] text-surface-700 dark:text-surface-300 leading-relaxed">
            {renderInline(block.text)}
          </p>
        </div>
      );

    case "tip":
      return (
        <div className="tip-box my-6">
          <Lightbulb size={16} className="text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
          <p className="text-[14.5px] text-surface-800 dark:text-surface-200 leading-relaxed">
            {renderInline(block.text)}
          </p>
        </div>
      );

    case "warning":
      return (
        <div className="warning-box my-6">
          <AlertTriangle size={16} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
          <p className="text-[14.5px] text-surface-800 dark:text-surface-200 leading-relaxed">
            {renderInline(block.text)}
          </p>
        </div>
      );

    default:
      return null;
  }
}

const MainContent = memo(({ section, navigationData, activeTopicId, onSelectTopic }) => {
  if (!section) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 min-h-[60vh]">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center mx-auto mb-6 shadow-elevated">
            <span className="text-3xl">📚</span>
          </div>
          <h2 className="text-xl font-bold text-surface-900 dark:text-white mb-2">
            Chọn Chủ Đề
          </h2>
          <p className="text-surface-500 dark:text-surface-400 text-sm leading-relaxed">
            Chọn một chủ đề từ sidebar bên trái để bắt đầu học hoặc tiếp tục lộ trình.
          </p>
        </div>
      </div>
    );
  }

  const badgeColor = badgeColors[section.badge?.color] || badgeColors.gray;

  // Calculate Previous and Next topics
  let prevTopic = null;
  let nextTopic = null;

  if (navigationData && activeTopicId) {
    // Flatten the navigation data
    const flatTopics = [];
    navigationData.forEach(cat => {
      cat.topics.forEach(t => {
        flatTopics.push({ ...t, categoryTitle: cat.title });
      });
    });

    const currentIndex = flatTopics.findIndex(t => t.id === activeTopicId);
    if (currentIndex > 0) {
      prevTopic = flatTopics[currentIndex - 1];
    }
    if (currentIndex >= 0 && currentIndex < flatTopics.length - 1) {
      nextTopic = flatTopics[currentIndex + 1];
    }
  }

  return (
    <article key={activeTopicId} className="animate-fade-in flex-1 max-w-4xl mx-auto px-5 md:px-10 py-10 w-full">
      {/* Section Header */}
      <header className="mb-10 pb-6 border-b border-surface-200 dark:border-surface-800">
        <div className="flex items-start justify-between gap-4">
          <div>
            {section.category && (
              <p className="text-[11px] text-brand-600 dark:text-brand-400 font-bold uppercase tracking-[0.15em] mb-3">
                {section.category}
              </p>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-surface-950 dark:text-white leading-[1.2] tracking-tight">
              {section.title}
            </h1>
          </div>
          {section.badge && (
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 mt-1 ${badgeColor}`}>
              {section.badge.text}
            </span>
          )}
        </div>
      </header>

      {/* Section Content */}
      <div className="space-y-2">
        {section.content.map((block, i) => (
          <ContentBlock key={i} block={block} />
        ))}
      </div>

      {/* Next/Prev Navigation */}
      {(prevTopic || nextTopic) && (
        <div className="mt-16 pt-8 border-t border-surface-200 dark:border-surface-800 flex flex-col sm:flex-row gap-4 items-stretch">
          {prevTopic ? (
            <button
              onClick={() => onSelectTopic(prevTopic.id, prevTopic.categoryTitle)}
              className="flex-1 flex flex-col items-start p-4 rounded-xl border border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-900/50 hover:bg-surface-50 dark:hover:bg-surface-800/80 transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <span className="text-[11px] text-surface-500 dark:text-surface-400 font-semibold uppercase tracking-wider mb-1">
                Previous
              </span>
              <span className="text-sm font-semibold text-surface-900 dark:text-surface-100">
                {prevTopic.title}
              </span>
            </button>
          ) : (
            <div className="flex-1" />
          )}
          
          {nextTopic ? (
            <button
              onClick={() => onSelectTopic(nextTopic.id, nextTopic.categoryTitle)}
              className="flex-1 flex flex-col items-end p-4 rounded-xl border border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-900/50 hover:bg-surface-50 dark:hover:bg-surface-800/80 transition-all text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <span className="text-[11px] text-surface-500 dark:text-surface-400 font-semibold uppercase tracking-wider mb-1">
                Next
              </span>
              <span className="text-sm font-semibold text-surface-900 dark:text-surface-100">
                {nextTopic.title}
              </span>
            </button>
          ) : (
            <div className="flex-1" />
          )}
        </div>
      )}
    </article>
  );
});

MainContent.displayName = "MainContent";
export default MainContent;
