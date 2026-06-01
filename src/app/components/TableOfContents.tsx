import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface TableOfContentsProps {
  items: { id: string; label: string }[];
  currentLang: 'zh' | 'en';
}

export function TableOfContents({ items, currentLang }: TableOfContentsProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      // Transition to left side after scrolling past hero section (100vh)
      setScrolled(window.scrollY > window.innerHeight - 200);

      // Update active section based on scroll position
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      for (const item of items) {
        const element = document.getElementById(item.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveId(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      className={`fixed z-40 ${scrolled ? 'pointer-events-auto' : 'pointer-events-auto'}`}
      initial={false}
      animate={
        scrolled
          ? {
              left: 0,
              top: 0,
              bottom: 0,
              x: 0,
              y: 0,
              width: '25%',
            }
          : {
              left: '50%',
              top: '50%',
              bottom: 'auto',
              x: '-50%',
              y: '-50%',
              width: 'auto',
            }
      }
      transition={{
        duration: 0.8,
        ease: [0.42, 0, 0.58, 1],
      }}
    >
      <motion.div
        className={`h-full flex flex-col ${scrolled ? 'justify-center' : 'justify-start'}`}
        animate={{
          padding: scrolled ? '4rem 2rem' : '2rem',
        }}
        transition={{
          duration: 0.8,
          ease: [0.42, 0, 0.58, 1],
        }}
      >
        <h2 
          className="font-bold mb-6 text-xl"
          style={{ 
            fontFamily: 'Notable, sans-serif',
            color: '#F7F7EE' 
          }}
        >
          {currentLang === 'zh' ? '目录' : 'Table of Contents'}
        </h2>
        <nav className="space-y-3">
          {items.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`block text-left transition-all text-sm w-full pointer-events-auto border-l-2 pl-4 py-2`}
              style={{ 
                fontFamily: 'Playfair Display, serif',
                color: '#F7F7EE',
                opacity: activeId === item.id ? 1 : 0.5,
                borderColor: activeId === item.id ? '#F7F7EE' : 'transparent',
              }}
              whileHover={{ opacity: 1, x: 4 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ 
                opacity: activeId === item.id ? 1 : 0.5, 
                x: 0 
              }}
              transition={{ delay: index * 0.1 }}
            >
              {item.label}
            </motion.button>
          ))}
        </nav>
      </motion.div>
    </motion.div>
  );
}