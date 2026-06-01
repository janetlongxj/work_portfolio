import { Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

interface HeaderProps {
  onLanguageChange: (lang: 'zh' | 'en') => void;
  currentLang: 'zh' | 'en';
}

export function Header({ onLanguageChange, currentLang }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-8 flex items-center justify-between pointer-events-none">
      {/* Portfolio Title & Nav - Left */}
      <div className="flex items-center gap-8 pointer-events-auto">
        <Link to="/">
          <h1
            className="text-2xl font-bold cursor-pointer hover:opacity-80 transition-opacity drop-shadow-md"
            style={{
              fontFamily: 'Notable, sans-serif',
              color: '#F7F7EE',
            }}
          >
            PORTFOLIO
          </h1>
        </Link>
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/"
            className="px-4 py-2 rounded-full transition-all text-sm bg-black/20 backdrop-blur-md border border-white/30 text-[#F7F7EE] hover:bg-black/30"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Portfolio
          </Link>
          <Link
            to="/editorial-timeline"
            className="px-4 py-2 rounded-full transition-all text-sm text-[#F7F7EE] hover:bg-black/10 border border-transparent backdrop-blur-sm"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Editorial
          </Link>
        </div>
      </div>

      {/* Search and Language - Right */}
      <div className="flex items-center gap-6 pointer-events-auto">
        {/* Search Box */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={currentLang === 'zh' ? '搜索项目...' : 'Search projects...'}
            className="pl-10 pr-4 py-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-full focus:outline-none focus:ring-2 focus:ring-white/30 transition-all w-48 focus:w-64 text-sm"
            style={{
              fontFamily: 'Playfair Display, serif',
              color: '#F7F7EE',
            }}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#F7F7EE', opacity: 0.6 }} />
        </div>

        {/* Language Toggle */}
        <div className="flex items-center gap-2 backdrop-blur-md bg-white/10 border border-white/20 rounded-full px-4 py-2">
          <button
            onClick={() => onLanguageChange('zh')}
            className={`px-3 py-1 rounded-full transition-all text-sm`}
            style={{
              fontFamily: 'Inter, sans-serif',
              backgroundColor: currentLang === 'zh' ? '#F7F7EE' : 'transparent',
              color: currentLang === 'zh' ? '#000000' : '#F7F7EE',
            }}
          >
            中文
          </button>
          <button
            onClick={() => onLanguageChange('en')}
            className={`px-3 py-1 rounded-full transition-all text-sm`}
            style={{
              fontFamily: 'Inter, sans-serif',
              backgroundColor: currentLang === 'en' ? '#F7F7EE' : 'transparent',
              color: currentLang === 'en' ? '#000000' : '#F7F7EE',
            }}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}