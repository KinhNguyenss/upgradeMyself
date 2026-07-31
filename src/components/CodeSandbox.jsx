import { useState, useRef, useEffect } from "react";
import Editor from "@monaco-editor/react";
import { Play, Terminal, X, Code, MonitorPlay, Maximize2, Minimize2 } from "lucide-react";

export default function CodeSandbox({ isOpen, onClose }) {
  const [language, setLanguage] = useState("javascript"); // "javascript" or "html"
  const [code, setCode] = useState("// Viết mã JavaScript của bạn ở đây...\nconsole.log('Hello, Upgrade Myself!');");
  const [output, setOutput] = useState([]);
  const [htmlPreview, setHtmlPreview] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const editorRef = useRef(null);

  // Auto-change default code when switching languages
  useEffect(() => {
    if (language === "javascript" && code.includes("<html>")) {
      setCode("// Viết mã JavaScript của bạn ở đây...\nconsole.log('Hello, Upgrade Myself!');");
    } else if (language === "html" && !code.includes("<html>")) {
      setCode(`<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; padding: 1rem; color: #333; }
    .btn { background: #3b82f6; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; }
  </style>
</head>
<body>
  <h1>Xin chào!</h1>
  <button class="btn" onclick="alert('Đã click!')">Bấm vào đây</button>
</body>
</html>`);
    }
  }, [language, code]);

  function handleEditorDidMount(editor, monaco) {
    editorRef.current = editor;
  }

  const runCode = () => {
    if (language === "javascript") {
      setOutput([]);
      const logs = [];
      
      // Override console to capture logs
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;

      const captureLog = (type, ...args) => {
        const msg = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
        logs.push({ type, msg });
        setOutput([...logs]); // React state update
      };

      console.log = (...args) => captureLog("log", ...args);
      console.error = (...args) => captureLog("error", ...args);
      console.warn = (...args) => captureLog("warn", ...args);

      try {
        // Execute the code
        // eslint-disable-next-line no-new-func
        const fn = new Function(code);
        fn();
        if (logs.length === 0) {
          logs.push({ type: "info", msg: "Execution finished with no output." });
        }
      } catch (err) {
        logs.push({ type: "error", msg: err.toString() });
      } finally {
        setOutput([...logs]);
        // Restore console
        console.log = originalLog;
        console.error = originalError;
        console.warn = originalWarn;
      }
    } else if (language === "html") {
      setHtmlPreview(code);
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed top-0 right-0 z-50 h-screen bg-surface-950 shadow-2xl flex flex-col transition-all duration-300 ${
        isFullscreen ? "w-full" : "w-full md:w-[600px] lg:w-[800px] border-l border-surface-800"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-surface-800 bg-surface-900 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-surface-100">
            <Terminal size={18} className="text-brand-400" />
            <span className="font-semibold text-sm tracking-wide">Sandbox</span>
          </div>

          <div className="flex items-center p-0.5 bg-surface-800 rounded-lg">
            <button
              onClick={() => setLanguage("javascript")}
              className={`px-3 py-1 text-[13px] font-medium rounded-md transition-all ${
                language === "javascript" 
                  ? "bg-surface-700 text-surface-50 shadow-subtle" 
                  : "text-surface-400 hover:text-surface-200"
              }`}
            >
              JS Console
            </button>
            <button
              onClick={() => setLanguage("html")}
              className={`px-3 py-1 text-[13px] font-medium rounded-md transition-all ${
                language === "html" 
                  ? "bg-surface-700 text-surface-50 shadow-subtle" 
                  : "text-surface-400 hover:text-surface-200"
              }`}
            >
              HTML/CSS
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={runCode}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-600 hover:bg-brand-500 text-white rounded-md text-[13px] font-semibold transition-colors shadow-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <Play size={14} fill="currentColor" />
            Run
          </button>
          
          <div className="w-px h-5 bg-surface-700 mx-1" />

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 text-surface-400 hover:bg-surface-800 hover:text-surface-100 rounded-md transition-colors hidden md:block"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>

          <button
            onClick={onClose}
            className="p-1.5 text-surface-400 hover:bg-red-500/20 hover:text-red-400 rounded-md transition-colors"
            title="Close Sandbox"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main Content Area: Split vertically */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Editor Pane (Top half) */}
        <div className="flex-1 min-h-[300px] bg-[#1e1e1e]">
          <div className="px-4 py-2 border-b border-surface-800/50 flex items-center gap-2">
            <Code size={14} className="text-surface-500" />
            <span className="text-xs text-surface-500 font-mono tracking-wider uppercase">
              {language === "javascript" ? "index.js" : "index.html"}
            </span>
          </div>
          <Editor
            height="calc(100% - 37px)"
            language={language}
            theme="vs-dark"
            value={code}
            onChange={(val) => setCode(val)}
            onMount={handleEditorDidMount}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              padding: { top: 16 },
              scrollBeyondLastLine: false,
              smoothScrolling: true,
              cursorBlinking: "smooth",
            }}
          />
        </div>

        {/* Output Pane (Bottom half) */}
        <div className="h-[40%] min-h-[200px] flex flex-col border-t border-surface-800 bg-surface-950 shrink-0">
          <div className="px-4 py-2 border-b border-surface-800/50 flex items-center gap-2 bg-surface-900/50">
            <MonitorPlay size={14} className="text-surface-500" />
            <span className="text-xs text-surface-500 font-mono tracking-wider uppercase">
              {language === "javascript" ? "Console Output" : "Preview"}
            </span>
          </div>
          
          <div className="flex-1 overflow-auto p-4 font-mono text-[13px]">
            {language === "javascript" ? (
              <div className="space-y-1">
                {output.length === 0 && (
                  <span className="text-surface-600">No output. Press Run to execute.</span>
                )}
                {output.map((log, i) => (
                  <div 
                    key={i} 
                    className={`pb-1 ${
                      log.type === 'error' ? 'text-red-400' :
                      log.type === 'warn' ? 'text-yellow-400' :
                      log.type === 'info' ? 'text-surface-500 italic' :
                      'text-surface-200'
                    }`}
                  >
                    <span className="text-surface-600 mr-2 select-none">&gt;</span>
                    {log.msg}
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full h-full bg-white rounded overflow-hidden">
                <iframe
                  title="html-preview"
                  srcDoc={htmlPreview || "<div style='padding:1rem;color:#666;font-family:sans-serif;'>Press Run to render HTML preview.</div>"}
                  className="w-full h-full border-none"
                  sandbox="allow-scripts"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
