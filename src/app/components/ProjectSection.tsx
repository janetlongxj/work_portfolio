import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

interface ProjectSectionProps {
  id: string;
  title: string;
  year: string;
  location: string;
  description: string;
  imageUrl: string;
  imagePosition?: 'left' | 'right';
}

export function ProjectSection({
  id,
  title,
  year,
  location,
  description,
  imageUrl,
  imagePosition = 'right',
}: ProjectSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-8 py-24 relative overflow-hidden"
    >
      {/* Background gradient overlay */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-transparent pointer-events-none"
      />
      
      <motion.div 
        style={{ opacity, scale }}
        className="max-w-7xl w-full relative z-10"
      >
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
            imagePosition === 'left' ? 'lg:grid-flow-dense' : ''
          }`}
        >
          {/* Text Content */}
          <motion.div 
            className={imagePosition === 'left' ? 'lg:col-start-2' : ''}
            initial={{ opacity: 0, x: imagePosition === 'left' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: false, margin: '-100px' }}
          >
            <div className="space-y-6">
              <div>
                <h2 className="text-5xl lg:text-6xl mb-4">{title}</h2>
                <div className="flex gap-4 text-gray-500">
                  <span>{year}</span>
                  <span>•</span>
                  <span>{location}</span>
                </div>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                {description}
              </p>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div 
            className={imagePosition === 'left' ? 'lg:col-start-1 lg:row-start-1' : ''}
            style={{ y }}
          >
            <motion.div 
              className="aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: false, margin: '-100px' }}
            >
              <ImageWithFallback
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Image blur overlay for better integration */}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-20 pointer-events-none" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}