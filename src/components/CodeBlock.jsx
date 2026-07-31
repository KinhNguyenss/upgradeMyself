import { useState, useCallback, memo } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Copy, Check } from "lucide-react";

const CodeBlock = memo(({ code, language = "javascript", label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = code;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [code]);

  return (
    <div className="rounded-xl overflow-hidden border border-surface-700 shadow-elevated my-6 group">
      {/* Code header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-surface-900 border-b border-surface-800">
        <div className="flex items-center gap-2">
          {/* Traffic light dots */}
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 opacity-80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 opacity-80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 opacity-80" />
          {label && (
            <span className="ml-3 text-xs text-surface-400 font-mono">{label}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-surface-500 font-mono uppercase tracking-wider">
            {language}
          </span>
          <button
            onClick={handleCopy}
            title="Copy code"
            className={`flex items-center justify-center gap-1.5 px-3 py-2 sm:px-2.5 sm:py-1 rounded-md text-[12px] sm:text-[11px] font-semibold tracking-wide transition-all duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 min-w-[75px] ${
              copied
                ? "bg-emerald-600/20 text-emerald-400 border border-emerald-600/30"
                : "bg-surface-800 text-surface-300 hover:bg-surface-700 hover:text-surface-100 border border-surface-700"
            }`}
          >
            {copied ? (
              <>
                <Check size={12} />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Syntax Highlighted Code */}
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        showLineNumbers
        lineNumberStyle={{
          minWidth: "2.5em",
          paddingRight: "1em",
          color: "#4b5563",
          fontSize: "0.78em",
          userSelect: "none",
        }}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          fontSize: "0.845rem",
          lineHeight: "1.65",
          background: "#1a1d23",
          padding: "1.25rem 1.5rem",
          overflowX: "auto",
        }}
        codeTagProps={{
          style: {
            fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
          },
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
});

CodeBlock.displayName = "CodeBlock";
export default CodeBlock;
