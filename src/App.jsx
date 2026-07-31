import { useState, useCallback, useEffect, useMemo } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import CodeSandbox from "./components/CodeSandbox";
import CourseSelector from "./components/CourseSelector";
import { sections as jsSections, navigationData as jsNavigation } from "./data/content";
import { sections as htmlSections, navigationData as htmlNavigation } from "./data/htmlCssContent";
import {
  sections as bcOverviewSections,
  navigationData as bcOverviewNavigation,
} from "./data/blockchainOverviewContent";
import {
  sections as bcBasicSections,
  navigationData as bcBasicNavigation,
} from "./data/blockchainBasicContent";
import {
  sections as bcAdvancedSections,
  navigationData as bcAdvancedNavigation,
} from "./data/blockchainAdvancedContent";

// First topic of each course (used as default when entering a course)
const COURSE_DEFAULTS = {
  "html-css": {
    topicId: "html-intro",
    breadcrumb: { category: "1. HTML Cơ Bản", topic: "Khái Niệm HTML" },
  },
  js: {
    topicId: "data-types",
    breadcrumb: { category: "1. Core Fundamentals", topic: "Kiểu Dữ Liệu (Data Types)" },
  },
  "blockchain-overview": {
    topicId: "dlt-overview",
    breadcrumb: { category: "Chương 1: Distributed Ledger", topic: "Sổ Cái Phân Tán (DLT)" },
  },
  "blockchain-basic": {
    topicId: "sol-file-structure",
    breadcrumb: { category: "Chương 10: Solidity Language", topic: "Cấu Trúc File Solidity" },
  },
  "blockchain-advanced": {
    topicId: "adv-hardhat",
    breadcrumb: { category: "Chương 14: Development Environment", topic: "Hardhat Setup & Tasks" },
  },
};

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("jsguide-theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [currentCourse, setCurrentCourse] = useState(null);
  const [activeTopicId, setActiveTopicId] = useState("");
  const [breadcrumb, setBreadcrumb] = useState({ category: "", topic: "" });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [isSandboxOpen, setIsSandboxOpen] = useState(false);

  const [visitedTopics, setVisitedTopics] = useState(() => {
    const saved = localStorage.getItem("jsguide-visited");
    return saved ? JSON.parse(saved) : {};
  });

  // Apply dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("jsguide-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Persist visited topics
  useEffect(() => {
    localStorage.setItem("jsguide-visited", JSON.stringify(visitedTopics));
  }, [visitedTopics]);

  const courseData = useMemo(() => {
    switch (currentCourse) {
      case "html-css":
        return {
          navigation: htmlNavigation,
          sections: htmlSections,
          title: "HTML & CSS Basics",
          subtitle: "Front-End Foundation",
        };
      case "blockchain-overview":
        return {
          navigation: bcOverviewNavigation,
          sections: bcOverviewSections,
          title: "Blockchain Tổng Quan",
          subtitle: "Foundation Series",
        };
      case "blockchain-basic":
        return {
          navigation: bcBasicNavigation,
          sections: bcBasicSections,
          title: "Nhập Môn Blockchain Dev",
          subtitle: "Solidity & Security",
        };
      case "blockchain-advanced":
        return {
          navigation: bcAdvancedNavigation,
          sections: bcAdvancedSections,
          title: "Blockchain Nâng Cao",
          subtitle: "Enterprise Series",
        };
      default:
        // "js" and any unknown course
        return {
          navigation: jsNavigation,
          sections: jsSections,
          title: "JS Fundamentals",
          subtitle: "Learning Guide",
        };
    }
  }, [currentCourse]);

  const handleSelectTopic = useCallback(
    (topicId, categoryTitle) => {
      setActiveTopicId(topicId);
      setVisitedTopics(prev => ({ ...prev, [topicId]: true }));
      const section = courseData.sections[topicId];
      setBreadcrumb({
        category: categoryTitle,
        topic: section?.title || topicId,
      });
      // Scroll to top on topic change
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [courseData.sections]
  );

  const handleSelectCourse = useCallback((courseId) => {
    setCurrentCourse(courseId);
    const defaults = COURSE_DEFAULTS[courseId] || COURSE_DEFAULTS["js"];
    setActiveTopicId(defaults.topicId);
    setVisitedTopics(prev => ({ ...prev, [defaults.topicId]: true }));
    setBreadcrumb(defaults.breadcrumb);
  }, []);

  const toggleDark = useCallback(() => setDarkMode((v) => !v), []);

  const currentSection = courseData.sections[activeTopicId] || null;

  if (!currentCourse) {
    return <CourseSelector onSelectCourse={handleSelectCourse} darkMode={darkMode} onToggleDark={toggleDark} />;
  }

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 flex">
      {/* Left Sidebar */}
      <Sidebar
        navigationData={courseData.navigation}
        courseTitle={courseData.title}
        courseSubtitle={courseData.subtitle}
        activeTopicId={activeTopicId}
        visitedTopics={visitedTopics}
        onSelectTopic={handleSelectTopic}
        mobileOpen={mobileOpen}
        desktopSidebarOpen={desktopSidebarOpen}
        onMobileClose={() => setMobileOpen(false)}
        onBackToHome={() => setCurrentCourse(null)}
      />

      {/* Right: Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(!darkMode)}
          breadcrumb={breadcrumb}
          onToggleSidebar={() => {
            if (window.innerWidth < 1024) {
              setMobileOpen(true);
            } else {
              setDesktopSidebarOpen(!desktopSidebarOpen);
            }
          }}
          onBackToHome={() => setCurrentCourse(null)}
          onToggleSandbox={() => {
            setIsSandboxOpen(!isSandboxOpen);
            if (!isSandboxOpen && window.innerWidth >= 1024) {
              setDesktopSidebarOpen(false);
            }
          }}
        />

        {/* Scrollable Content */}
        <main className="flex-1 bg-surface-50 dark:bg-surface-950">
          <MainContent 
            section={currentSection}
            navigationData={courseData.navigation}
            activeTopicId={activeTopicId}
            onSelectTopic={handleSelectTopic}
          />
        </main>

        {/* Code Sandbox Drawer */}
        <CodeSandbox 
          isOpen={isSandboxOpen} 
          onClose={() => setIsSandboxOpen(false)} 
        />
      </div>
    </div>
  );
}
