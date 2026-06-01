import { useState, useEffect } from 'react';

interface NavItem {
  id: string;
  label: string;
}

interface NavDotProps {
  items: NavItem[];
}

export function NavDot({ items }: NavDotProps) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-50% 0px -50% 0px',
      }
    );

    items.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed right-12 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4">
      {items.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => scrollToSection(id)}
          className="group relative"
          aria-label={`Navigate to ${label}`}
        >
          <div
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              activeSection === id
                ? 'bg-[var(--accent)] scale-150'
                : 'bg-[var(--ink)] opacity-30 hover:opacity-60'
            }`}
          ></div>
          {/* Tooltip */}
          <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[var(--ink)] text-[var(--paper)] px-2 py-1 rounded text-xs whitespace-nowrap pointer-events-none">
            {label}
          </span>
        </button>
      ))}
    </nav>
  );
}