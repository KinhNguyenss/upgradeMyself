import { useState, useEffect } from "react";
import { Terminal, X, Maximize2, Minimize2, Settings2, LayoutTemplate } from "lucide-react";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
  SandpackConsole,
} from "@codesandbox/sandpack-react";
import { SandpackFileExplorer } from "sandpack-file-explorer";

export default function CodeSandbox({ isOpen, onClose }) {
  const [template, setTemplate] = useState("vanilla"); // "vanilla", "react", "static"
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showConsole, setShowConsole] = useState(true);
  const [showExplorer, setShowExplorer] = useState(true);

  // Dragging logic
  const [width, setWidth] = useState(900);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e) => {
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth > 400 && newWidth < window.innerWidth - 100) {
        setWidth(newWidth);
      }
    };

    const handlePointerUp = () => setIsDragging(false);

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging]);

  // File Explorer Dragging logic
  const [explorerWidth, setExplorerWidth] = useState(220);
  const [isDraggingExplorer, setIsDraggingExplorer] = useState(false);

  useEffect(() => {
    if (!isDraggingExplorer) return;
    const handlePointerMove = (e) => {
      setExplorerWidth(prev => Math.min(Math.max(prev + e.movementX, 150), 500));
    };
    const handlePointerUp = () => setIsDraggingExplorer(false);
    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDraggingExplorer]);

  if (!isOpen) return null;

  const isMobile = window.innerWidth < 768;
  const currentWidth = isFullscreen || isMobile ? "100%" : `${width}px`;

  return (
    <div
      style={{ width: currentWidth }}
      className={`fixed top-0 right-0 z-[60] h-screen bg-[#151515] shadow-2xl flex flex-col ${
        isFullscreen || isMobile ? "" : "border-l border-surface-800"
      } ${!isDragging ? "transition-all duration-300" : "select-none"}`}
    >
      {/* Resizer Handle */}
      {!isFullscreen && !isMobile && (
        <div 
          onPointerDown={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          className="absolute left-0 top-0 bottom-0 w-2 -translate-x-1/2 cursor-col-resize z-50 hover:bg-brand-500/50 transition-colors"
        />
      )}
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-surface-800 bg-[#151515] shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-surface-100">
            <Terminal size={18} className="text-brand-400" />
            <span className="font-semibold text-sm tracking-wide">Sandpack IDE</span>
          </div>

          <div className="flex items-center p-0.5 bg-surface-900 rounded-lg border border-surface-800">
            <div className="flex items-center pl-2 pr-1 text-surface-500">
              <LayoutTemplate size={14} />
            </div>
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="bg-transparent text-[13px] font-medium text-surface-200 outline-none pr-2 py-1 cursor-pointer"
            >
              <option value="vanilla" className="bg-surface-800 text-surface-100">Vanilla JS</option>
              <option value="vanilla-ts" className="bg-surface-800 text-surface-100">TypeScript</option>
              <option value="react" className="bg-surface-800 text-surface-100">React</option>
              <option value="node" className="bg-surface-800 text-surface-100">Node.js</option>
              <option value="vue" className="bg-surface-800 text-surface-100">Vue.js</option>
              <option value="static" className="bg-surface-800 text-surface-100">HTML/CSS</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowExplorer(!showExplorer)}
            className={`flex items-center gap-1.5 px-2 py-1.5 rounded-md text-[12px] font-medium transition-colors ${
              showExplorer ? "bg-brand-500/20 text-brand-400" : "text-surface-400 hover:text-surface-200"
            }`}
            title="Toggle File Explorer"
          >
            Files
          </button>
          
          <button
            onClick={() => setShowConsole(!showConsole)}
            className={`flex items-center gap-1.5 px-2 py-1.5 rounded-md text-[12px] font-medium transition-colors ${
              showConsole ? "bg-brand-500/20 text-brand-400" : "text-surface-400 hover:text-surface-200"
            }`}
            title="Toggle Console"
          >
            Console
          </button>

          <div className="w-px h-5 bg-surface-800 mx-1" />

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
            title="Close IDE"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-0 bg-[#151515]">
        <SandpackProvider 
          template={template} 
          theme="dark"
          options={{
            classes: {
              "sp-layout": "h-full rounded-none border-none bg-transparent",
              "sp-wrapper": "h-full",
            }
          }}
        >
          <SandpackLayout className="h-full flex-1 !flex-col rounded-none border-none">
            {/* Top row: Explorer + Editor */}
            <div className={`flex w-full flex-1 min-h-0 ${isDraggingExplorer ? "select-none transition-none" : ""}`}>
              {showExplorer && (
                <div style={{ width: `${explorerWidth}px` }} className="relative flex-shrink-0 h-full border-r border-surface-800">
                  <SandpackFileExplorer autoHiddenFiles={true} style={{ height: "100%", width: "100%" }} />
                  <div 
                    onPointerDown={(e) => {
                      e.preventDefault();
                      setIsDraggingExplorer(true);
                    }}
                    className="absolute right-0 top-0 bottom-0 w-2 translate-x-1/2 cursor-col-resize z-10 hover:bg-brand-500/50 transition-colors"
                  />
                </div>
              )}
              <SandpackCodeEditor 
                showTabs={true} 
                showLineNumbers={true} 
                showInlineErrors={true} 
                style={{ height: "100%", flex: 1 }} 
              />
            </div>
            
            {/* Bottom row: Preview + Console */}
            <div className="flex flex-col w-full border-t border-surface-800" style={{ height: "45%", minHeight: "250px" }}>
              <SandpackPreview 
                showOpenInCodeSandbox={false}
                showRefreshButton={true}
                style={{ flex: 1, borderBottom: showConsole ? "1px solid #2e2e2e" : "none" }} 
              />
              {showConsole && (
                <SandpackConsole 
                  style={{ height: "40%", minHeight: "120px" }} 
                />
              )}
            </div>
          </SandpackLayout>
        </SandpackProvider>
      </div>
    </div>
  );
}
