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
          className="bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 px-1.5 py-0.5 rounded text-[0.82em] font-mono font-medium"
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
          className="bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 px-1.5 py-0.5 rounded text-[0.82em] font-mono font-medium"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

const badgeColors = {
  green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800",
  blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400 border border-blue-200 dark:border-blue-800",
  purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400 border border-purple-200 dark:border-purple-800",
  red: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400 border border-red-200 dark:border-red-800",
  gray: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400 border border-gray-200 dark:border-gray-600",
};

function ContentBlock({ block }) {
  switch (block.type) {
    case "concept":
      return (
        <div className="my-5 rounded-2xl overflow-hidden border border-brand-200 dark:border-brand-800/60 shadow-sm">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-brand-500 to-blue-600">
            <BookOpen size={14} className="text-white shrink-0" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/90">
              Khái Niệm
            </span>
          </div>
          <div className="px-5 py-4 bg-brand-50/60 dark:bg-brand-900/10">
            <p className="text-[0.93rem] text-gray-800 dark:text-gray-200 leading-relaxed">
              {renderInline(block.text)}
            </p>
          </div>
        </div>
      );

    case "paragraph":
      return (
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4 text-[0.95rem]">
          {renderInline(block.text)}
        </p>
      );

    case "subsection":
      return (
        <div className="mt-6 mb-3">
          <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100 flex items-center gap-2">
            <span className="w-1 h-5 rounded-full bg-brand-500 inline-block" />
            {block.title}
          </h3>
          {block.text && (
            <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm leading-relaxed ml-3">
              {renderInline(block.text)}
            </p>
          )}
        </div>
      );

    case "list":
      return (
        <ul className="mb-4 space-y-2 ml-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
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
        <div className="my-4 flex gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/15 border border-amber-200 dark:border-amber-800/40">
          <Info size={16} className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800 dark:text-amber-300 leading-relaxed">
            {renderInline(block.text)}
          </p>
        </div>
      );

    case "tip":
      return (
        <div className="my-4 flex gap-3 p-4 rounded-xl bg-brand-50 dark:bg-brand-900/15 border border-brand-200 dark:border-brand-800/40">
          <Lightbulb size={16} className="text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
          <p className="text-sm text-brand-800 dark:text-brand-300 leading-relaxed">
            {renderInline(block.text)}
          </p>
        </div>
      );

    case "warning":
      return (
        <div className="my-4 flex gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-900/15 border border-red-200 dark:border-red-800/40">
          <AlertTriangle size={16} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
          <p className="text-sm text-red-800 dark:text-red-300 leading-relaxed">
            {renderInline(block.text)}
          </p>
        </div>
      );

    default:
      return null;
  }
}

const MainContent = memo(({ section }) => {
  if (!section) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 min-h-[60vh]">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center mx-auto mb-5 shadow-lg">
            <span className="text-3xl">📚</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            HTML CSS Course
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Chọn một chủ đề từ sidebar bên trái để bắt đầu học.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2 text-xs text-gray-400 dark:text-gray-500">
            {["HTML Core", "HTML Tags", "HTML Forms", "HTML Tables", "HTML Embeds", "HTML Semantic"].map((item) => (
              <div key={item} className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const badgeColor = badgeColors[section.badge?.color] || badgeColors.gray;

  return (
    <article className="flex-1 max-w-4xl mx-auto px-4 md:px-8 py-8 w-full">
      {/* Section Header */}
      <header className="mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-start justify-between gap-4">
          <div>
            {section.category && (
              <p className="text-xs text-brand-600 dark:text-brand-400 font-semibold uppercase tracking-widest mb-2">
                {section.category}
              </p>
            )}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
              {section.title}
            </h1>
          </div>
          {section.badge && (
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 mt-1 ${badgeColor}`}>
              {section.badge.text}
            </span>
          )}
        </div>
      </header>

      {/* Section Content */}
      <div className="space-y-1">
        {section.content.map((block, i) => (
          <ContentBlock key={i} block={block} />
        ))}
      </div>

      {/* Footer navigation hint */}
      <div className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
          💡 Chọn chủ đề tiếp theo từ sidebar để tiếp tục học
        </p>
      </div>
    </article>
  );
});

MainContent.displayName = "MainContent";
export default MainContent;
