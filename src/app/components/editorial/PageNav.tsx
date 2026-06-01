import { Link, useLocation } from 'react-router';

export function PageNav() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="fixed top-8 right-8 z-50 flex items-center gap-4">
      <Link
        to="/"
        className={`px-4 py-2 rounded-full transition-all text-sm ${
          isHome
            ? 'bg-white/20 backdrop-blur-md border border-white/30'
            : 'bg-white/80 backdrop-blur-md border border-gray-200/50 hover:border-gray-300'
        }`}
        style={{
          fontFamily: 'Inter, sans-serif',
          color: isHome ? '#F7F7EE' : '#111111',
        }}
      >
        Portfolio
      </Link>
      <Link
        to="/editorial-timeline"
        className={`px-4 py-2 rounded-full transition-all text-sm ${
          !isHome
            ? 'bg-[var(--ink)] text-[var(--paper)]'
            : 'bg-white/20 backdrop-blur-md border border-white/30 hover:border-white/40'
        }`}
        style={{
          fontFamily: 'Inter, sans-serif',
          color: !isHome ? '#F7F7EE' : '#F7F7EE',
        }}
      >
        Editorial
      </Link>
    </div>
  );
}