import { useState, useCallback, useEffect, useMemo } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import CourseSelector from "./components/CourseSelector";
import { sections as jsSections, navigationData as jsNavigation } from "./data/content";
import { sections as htmlSections, navigationData as htmlNavigation } from "./data/htmlCssContent";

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

  const courseData = useMemo(() => {
    if (currentCourse === "html-css") {
      return {
        navigation: htmlNavigation,
        sections: htmlSections,
        title: "HTML & CSS Basics",
        subtitle: "Front-End Foundation"
      };
    }
    return {
      navigation: jsNavigation,
      sections: jsSections,
      title: "JS Fundamentals",
      subtitle: "Learning Guide"
    };
  }, [currentCourse]);

  const handleSelectTopic = useCallback((topicId, categoryTitle) => {
    setActiveTopicId(topicId);
    const section = courseData.sections[topicId];
    setBreadcrumb({
      category: categoryTitle,
      topic: section?.title || topicId,
    });
    // Scroll to top on topic change
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [courseData.sections]);

  const handleSelectCourse = useCallback((courseId) => {
    setCurrentCourse(courseId);
    // Set default topic based on course
    if (courseId === "html-css") {
      setActiveTopicId("html-intro");
      setBreadcrumb({ category: "1. HTML Cơ Bản", topic: "Khái Niệm HTML" });
    } else {
      setActiveTopicId("data-types");
      setBreadcrumb({ category: "1. Core Fundamentals", topic: "Kiểu Dữ Liệu (Data Types)" });
    }
  }, []);

  const toggleDark = useCallback(() => setDarkMode((v) => !v), []);

  const currentSection = courseData.sections[activeTopicId] || null;

  if (!currentCourse) {
    return <CourseSelector onSelectCourse={handleSelectCourse} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      {/* Left Sidebar */}
      <Sidebar
        navigationData={courseData.navigation}
        courseTitle={courseData.title}
        courseSubtitle={courseData.subtitle}
        activeTopicId={activeTopicId}
        onSelectTopic={handleSelectTopic}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
        onBackToHome={() => setCurrentCourse(null)}
      />

      {/* Right: Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          darkMode={darkMode}
          onToggleDark={toggleDark}
          breadcrumb={breadcrumb}
          onMobileMenuOpen={() => setMobileOpen(true)}
          onBackToHome={() => setCurrentCourse(null)}
        />

        {/* Scrollable Content */}
        <main className="flex-1 bg-gray-50 dark:bg-gray-950">
          <MainContent section={currentSection} />
        </main>
      </div>
    </div>
  );
}
