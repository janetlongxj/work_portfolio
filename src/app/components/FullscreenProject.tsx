import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MessageSquare, ArrowRight, Camera } from 'lucide-react';

interface FullscreenProjectProps {
  id: string;
  title: string;
  year: string;
  location: string;
  description: string;
  imageUrl: string;
  layoutType?: string;
  content?: {
    intro: string;
    details: string[];
  };
  index: number;
  totalProjects: number;
}

export function FullscreenProject({
  id,
  title,
  year,
  location,
  description,
  imageUrl,
  layoutType,
  content,
  index,
  totalProjects,
}: FullscreenProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Parallax effect for image
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '20%']);
  
  // Title reveal
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 1, 1]);
  const titleY = useTransform(scrollYProgress, [0, 0.2], [50, 0]);

  return (
    <section
      id={id}
      ref={ref}
      className="relative min-h-[150vh] w-full bg-[#F7F7EE] overflow-hidden"
    >
      {/* Container for right side (TOC is on the left 25%) */}
      <div className="ml-[25%] w-[75%] h-full flex flex-col relative z-10">
        
        {/* Main Title Section - Appears before image */}
        <motion.div 
          className="w-full pt-32 pb-16 px-12 z-20 relative"
          style={{ opacity: titleOpacity, y: titleY }}
        >
           <div className="text-xs uppercase tracking-widest mb-4 font-[Inter] text-gray-500">
             {year} · {location}
           </div>
           <h2 className="text-5xl md:text-7xl font-bold font-[Notable] text-[#111111] leading-tight mb-8">
             {title}
           </h2>
           <p className="text-xl font-[Playfair_Display] text-gray-700 max-w-2xl leading-relaxed">
             {description}
           </p>
        </motion.div>

        {/* Image Section with Parallax */}
        <div className="relative w-full h-[60vh] px-12 z-10">
          <motion.div 
            className="w-full h-full overflow-hidden shadow-2xl relative"
            style={{ y }}
          >
            <ImageWithFallback
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Paper Effect connecting to content */}
        <div 
          className="relative z-30 mx-12 -mt-16 bg-[#F7F7EE] shadow-[0_-10px_30px_rgba(0,0,0,0.05)] border-t border-gray-200"
          style={{
            clipPath: 'polygon(0 40px, 100% 0, 100% 100%, 0% 100%)',
            paddingTop: '80px',
            paddingBottom: '120px',
            paddingLeft: '40px',
            paddingRight: '40px'
          }}
        >
          {content && (
            <div className="max-w-4xl mx-auto flex flex-col gap-16">
              {/* Intro text */}
              <p className="text-2xl font-[Playfair_Display] text-[#111111] italic border-l-4 border-gray-300 pl-6">
                "{content.intro}"
              </p>

              {/* Dynamic Layout Based on Type */}
              <div className="mt-8">
                {layoutType === 'chart' && <ChartLayout details={content.details} />}
                {layoutType === 'chat' && <ChatLayout details={content.details} />}
                {layoutType === 'gallery' && <GalleryLayout details={content.details} imageUrl={imageUrl} />}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Sub-components for long layouts
function ChartLayout({ details }: { details: string[] }) {
  const data = [
    { name: 'Phase 1', carbon: 4000, expected: 2400 },
    { name: 'Phase 2', carbon: 3000, expected: 1398 },
    { name: 'Phase 3', carbon: 2000, expected: -9800 },
    { name: 'Phase 4', carbon: -2780, expected: -3908 },
    { name: 'Phase 5', carbon: -1890, expected: -4800 },
    { name: 'Phase 6', carbon: -2390, expected: -3800 },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex gap-4 mb-4">
        {details.map((d, i) => (
          <span key={i} className="px-4 py-1 bg-gray-100 rounded-full text-xs font-[Inter] tracking-wider text-gray-700">
            {d}
          </span>
        ))}
      </div>
      <div className="h-64 w-full bg-white p-4 shadow-sm border border-gray-100 rounded-xl">
        <h4 className="text-sm font-[Inter] mb-4 text-gray-500 uppercase tracking-widest">Carbon Lifecycle (Proj. vs Actual)</h4>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#888' }} />
            <Tooltip />
            <Area type="monotone" dataKey="expected" stroke="#d1d5db" fill="#f3f4f6" />
            <Area type="monotone" dataKey="carbon" stroke="#111111" fill="#111111" fillOpacity={0.1} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function ChatLayout({ details }: { details: string[] }) {
  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex gap-4 mb-4">
        {details.map((d, i) => (
          <span key={i} className="px-4 py-1 bg-gray-100 rounded-full text-xs font-[Inter] tracking-wider text-gray-700">
            {d}
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-4 font-[Inter]">
        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
            <MessageSquare size={14} className="text-gray-600" />
          </div>
          <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-sm max-w-[80%]">
            How do we balance the historical preservation with the structural integrity requirements for the new steel frames?
          </div>
        </div>
        <div className="flex items-start gap-4 flex-row-reverse">
          <div className="w-8 h-8 rounded-full bg-[#111111] flex items-center justify-center flex-shrink-0">
            <MessageSquare size={14} className="text-white" />
          </div>
          <div className="bg-[#111111] text-white p-4 rounded-2xl rounded-tr-none shadow-sm text-sm max-w-[80%]">
            We propose a non-invasive anchoring system that distributes the load away from the primary historic tile surfaces. The steel frames will act as an internal exoskeleton.
          </div>
        </div>
        <div className="flex items-start gap-4 flex-row-reverse">
          <div className="w-8 h-8 rounded-full bg-[#111111] flex items-center justify-center flex-shrink-0 opacity-0 pointer-events-none"></div>
          <div className="bg-[#111111] text-white p-4 rounded-2xl rounded-tr-none shadow-sm text-sm max-w-[80%]">
            This approach also allows for natural light wells to be introduced between the old and new structures.
          </div>
        </div>
      </div>
    </div>
  );
}

function GalleryLayout({ details, imageUrl }: { details: string[], imageUrl: string }) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex gap-4 mb-4">
        {details.map((d, i) => (
          <span key={i} className="px-4 py-1 border border-[#111111] rounded-full text-xs font-[Inter] tracking-wider text-[#111111]">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="aspect-[4/3] bg-gray-200 relative overflow-hidden group">
          <ImageWithFallback src={imageUrl} alt="Gallery 1" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
             <Camera className="text-white" />
          </div>
        </div>
        <div className="grid grid-rows-2 gap-4">
          <div className="bg-[#111111] p-6 flex flex-col justify-between text-white">
            <h4 className="font-[Notable] text-lg">Site Context</h4>
            <p className="text-sm font-[Inter] opacity-70">Documenting the extreme topography.</p>
            <ArrowRight className="mt-4" />
          </div>
          <div className="bg-gray-100 flex items-center justify-center font-[Playfair_Display] italic text-gray-500 p-6 text-center">
            "Every constraint of the site became a generator for the design language."
          </div>
        </div>
      </div>
    </div>
  );
}