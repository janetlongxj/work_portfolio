import { useState } from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

type TextContainerStyle = 'blur' | 'solid';

interface ProjectCardProps {
  title: string;
  description: string;
  imageA: string;
  imageB: string;
  textStyle?: TextContainerStyle;
}

export function ProjectCard({
  title,
  description,
  imageA,
  imageB,
  textStyle = 'blur',
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative overflow-hidden cursor-pointer"
      style={{
        width: '480px',
        height: '600px',
        borderRadius: '24px',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={false}
    >
      {/* Background Image A (Always visible) */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={imageA}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Background Image B (Fades in on hover) */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{
          duration: 0.7,
          ease: [0.42, 0, 0.58, 1], // Ease In Out
        }}
      >
        <ImageWithFallback
          src={imageB}
          alt={`${title} alternate`}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Text Container */}
      <motion.div
        className={`absolute ${
          textStyle === 'blur'
            ? 'backdrop-blur-md bg-white/10 border border-white/20'
            : 'bg-black/80'
        } rounded-2xl px-6 py-5 max-w-[400px]`}
        initial={{
          left: '50%',
          top: '50%',
          x: '-50%',
          y: '-50%',
        }}
        animate={
          isHovered
            ? {
                left: '24px',
                top: 'auto',
                bottom: '24px',
                x: 0,
                y: 0,
              }
            : {
                left: '50%',
                top: '50%',
                bottom: 'auto',
                x: '-50%',
                y: '-50%',
              }
        }
        transition={{
          duration: 0.7,
          ease: [0.42, 0, 0.58, 1], // Ease In Out
        }}
      >
        <h3 className="text-white font-semibold text-xl mb-2">{title}</h3>
        <motion.p
          className="text-white/90 text-sm leading-relaxed"
          initial={{ opacity: 0, height: 0 }}
          animate={
            isHovered
              ? { opacity: 1, height: 'auto' }
              : { opacity: 0, height: 0 }
          }
          transition={{
            duration: 0.7,
            ease: [0.42, 0, 0.58, 1],
          }}
        >
          {description}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
