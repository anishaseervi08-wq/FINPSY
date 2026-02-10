import { Globe } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImage from "figma:asset/37dc15ca8fea272dc638015fa7cee670f13d096b.png";

export function Header() {
  const [language, setLanguage] = useState("en");

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <ImageWithFallback 
              src={logoImage} 
              alt="finpsy logo" 
              className="h-14 w-auto object-contain"
            />
          </div>
          <nav className="hidden md:flex gap-6 items-center">
            <a href="#topics" className="text-gray-600 hover:text-gray-900 transition-colors">
              Topics
            </a>
            <a href="#resources" className="text-gray-600 hover:text-gray-900 transition-colors">
              Resources
            </a>
            <div className="relative group">
              <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Globe className="size-4" />
                <span className="text-sm font-medium">
                  {language === "en" ? "English" : language === "hi" ? "हिंदी" : "Español"}
                </span>
              </button>
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <button
                  onClick={() => setLanguage("en")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-t-lg"
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage("hi")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50"
                >
                  हिंदी (Hindi)
                </button>
                <button
                  onClick={() => setLanguage("es")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-b-lg"
                >
                  Español
                </button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}