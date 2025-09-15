
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  Share2,
  Bookmark,
  Sun,
  Moon,
  Folder,
  FileText,
  Image as ImageIcon
} from "lucide-react";

const data = [
  { id: 1, title: "Design System Guide", type: "Document", desc: "A guide to UI design systems" },
  { id: 2, title: "Creative Project", type: "Folder", desc: "Assets and inspirations" },
  { id: 3, title: "UI Animation", type: "Image", desc: "Smooth transitions and effects" },
  { id: 4, title: "Frontend Checklist", type: "Document", desc: "Best practices for frontend devs" },
  { id: 5, title: "Portfolio Shots", type: "Image", desc: "Dribbble inspirations" }
];

const DribbbleSearch = () => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const filtered = data.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const getIcon = (type) => {
    switch (type) {
      case "Folder":
        return <Folder className="w-6 h-6 text-yellow-500" />;
      case "Document":
        return <FileText className="w-6 h-6 text-blue-500" />;
      case "Image":
        return <ImageIcon className="w-6 h-6 text-pink-500" />;
      default:
        return <FileText className="w-6 h-6" />;
    }
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"} min-h-screen p-10 transition-colors`}>
      {/* Header with toggle */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold flex items-center space-x-2">
          <ImageIcon className="w-6 h-6 text-indigo-500" />
          <span>Dribbble Search</span>
        </h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
        </button>
      </div>

      {/* Search bar */}
      <div className="relative max-w-xl mx-auto mb-10">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-3 rounded-2xl shadow focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
        />
      </div>

      {/* Results grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <AnimatePresence>
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelected(item)}
              className="p-5 rounded-2xl shadow cursor-pointer flex items-start space-x-4 bg-white dark:bg-gray-800 hover:scale-105 transition-transform"
            >
              {getIcon(item.type)}
              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="text-sm opacity-70">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
            className="fixed top-0 right-0 w-full md:w-1/3 h-full bg-white dark:bg-gray-900 shadow-xl p-6 overflow-y-auto z-50"
          >
            <button
              onClick={() => setSelected(null)}
              className="mb-6 text-sm text-gray-500 hover:text-gray-800 dark:hover:text-gray-300"
            >
              Close
            </button>
            <div className="flex items-center space-x-3 mb-4">
              {getIcon(selected.type)}
              <h2 className="text-xl font-bold">{selected.title}</h2>
            </div>
            <p className="mb-6 opacity-80">{selected.desc}</p>

            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition">
                <Heart className="w-4 h-4" /> <span>Like</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-500 text-white hover:bg-indigo-600 transition">
                <Share2 className="w-4 h-4" /> <span>Share</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-yellow-500 text-white hover:bg-yellow-600 transition">
                <Bookmark className="w-4 h-4" /> <span>Save</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DribbbleSearch;