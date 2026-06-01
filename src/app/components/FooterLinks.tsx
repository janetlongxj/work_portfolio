import { motion } from 'motion/react';
import { Link } from 'react-router';

interface FooterLinksProps {
  currentLang: 'zh' | 'en';
}

export function FooterLinks({ currentLang }: FooterLinksProps) {
  const links = {
    zh: [
      { label: '学术研究', url: '/academia', description: '探索我的学术工作和研究' },
      { label: '艺术一面', url: '/artist', description: '发现我的艺术创作' },
      { label: '关于隧道', url: '/tunneling', description: '深入了解隧道工程' },
    ],
    en: [
      { label: 'Academia', url: '/academia', description: 'Explore my academic work' },
      { label: 'Artist Side of Me', url: '/artist', description: 'Discover my artistic journey' },
      { label: 'More About Tunneling', url: '/tunneling', description: 'Deep dive into tunneling' },
    ],
  };

  const currentLinks = links[currentLang];

  return (
    <section className="relative min-h-[50vh] w-full bg-black flex items-center justify-center py-24 px-12">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentLinks.map((link, index) => (
            <motion.div
              key={link.url}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <Link to={link.url}>
                <motion.div
                  className="relative group cursor-pointer overflow-hidden rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 p-8 h-64 flex flex-col justify-between"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Hover gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  />

                  <div className="relative z-10">
                    <h3
                      className="text-3xl font-bold mb-3"
                      style={{
                        fontFamily: 'Notable, sans-serif',
                        color: '#F7F7EE',
                      }}
                    >
                      {link.label}
                    </h3>
                    <p
                      className="text-sm opacity-70"
                      style={{
                        fontFamily: 'Playfair Display, serif',
                        color: '#F7F7EE',
                      }}
                    >
                      {link.description}
                    </p>
                  </div>

                  {/* Arrow icon */}
                  <motion.div
                    className="relative z-10 self-end"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#F7F7EE"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </motion.div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
