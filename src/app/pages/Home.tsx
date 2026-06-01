import { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { TableOfContents } from '../components/TableOfContents';
import { FullscreenProject } from '../components/FullscreenProject';
import { FooterLinks } from '../components/FooterLinks';
import { Header } from '../components/Header';

const projectsData = {
  zh: [
    {
      id: 'modern-tower',
      title: '伊豆半岛悬崖居所',
      year: '2025',
      location: '日本，静冈县',
      description: '建在陡峭海崖上的度假建筑，使用现浇混凝土和巨型落地窗，打破室内外的界限，将太平洋的壮丽海景完全引入室内。这个项目探讨了极端地形下的建筑可能性与自然灾害防范机制。',
      imageUrl: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGlmZiUyMGhvdXNlfGVufDF8fHx8MTcxMzM5MDc3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      layoutType: 'gallery',
      content: {
        intro: '利用自然的高差地形，我们将整个建筑锚固在岩盘上，悬挑的露台像海鸥的翅膀一样伸出。',
        details: ['抗台风结构', '海水淡化系统', '无边框落地玻璃']
      }
    },
    {
      id: 'minimalist-interior',
      title: '里斯本老城修复工程',
      year: '2024-2026',
      location: '葡萄牙，里斯本',
      description: '对一座拥有300年历史的阿兹勒赫瓷砖立面建筑进行保护性修复。我们保留了原有的手工瓷砖和木构架，同时在内部植入了极简主义的钢结构系统，实现了历史记忆与现代生活方式的共存。',
      imageUrl: 'https://images.unsplash.com/photo-1563604318048-cda6cb0be045?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXNib24lMjB0aWxlc3xlbnwxfHx8fDE3MTMzOTA4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      layoutType: 'chat',
      content: {
        intro: '与当地遗产保护局进行了长达三年的沟通，最终方案实现了零视觉破坏。',
        details: ['阿兹勒赫瓷砖', '钢木混合结构', '自然光井']
      }
    },
    {
      id: 'urban-renewal',
      title: '西雅图低碳办公园区',
      year: '2023-2025',
      location: '美国，西雅图',
      description: '北美最大的全木结构办公园区之一，采用交叉层压木材（CLT）建造。项目实现了全生命周期的负碳排放，不仅是建筑材料的创新，更是办公空间生态化的大胆尝试。',
      imageUrl: 'https://images.unsplash.com/photo-1517045763260-6435c7546a16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNzJTIwdGltYmVyJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTcxMzM5MDkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
      layoutType: 'chart',
      content: {
        intro: '木材固碳量超过了施工过程中的碳排放，这是一次真正的绿色建筑实践。',
        details: ['CLT木结构', '雨水回收池', '太阳能屋顶']
      }
    },
    {
      id: 'construction-innovation',
      title: '阿尔卑斯雪山避难所',
      year: '2023',
      location: '瑞士，采尔马特',
      description: '直升机吊装的模块化高山避难所，外观呈银色多面体，能够有效反射强烈的高山紫外线并抵御雪崩。内部全部由温暖的雪松木覆盖，为登山者提供极限环境下的庇护。',
      imageUrl: 'https://images.unsplash.com/photo-1550184423-ed28a07c3f87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHBzJTIwaHV0fGVufDF8fHx8MTcxMzM5MDk4OHww&ixlib=rb-4.1.0&q=80&w=1080',
      layoutType: 'gallery',
      content: {
        intro: '为了应对海拔3000米的极端天气，避难所的外壳经过了严密的风洞测试。',
        details: ['模块化组装', '自给能源系统', '流体力学外壳']
      }
    }
  ],
  en: [
    {
      id: 'modern-tower',
      title: 'Izu Peninsula Cliff Residence',
      year: '2025',
      location: 'Shizuoka, Japan',
      description: 'A holiday retreat built on steep coastal cliffs, utilizing cast-in-place concrete and massive floor-to-ceiling windows to break the boundary between indoor and outdoor spaces, bringing the majestic Pacific Ocean views completely inside.',
      imageUrl: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGlmZiUyMGhvdXNlfGVufDF8fHx8MTcxMzM5MDc3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      layoutType: 'gallery',
      content: {
        intro: 'Leveraging the natural steep terrain, the entire structure is anchored to the bedrock, with cantilevered terraces extending like gull wings.',
        details: ['Typhoon-resistant structure', 'Desalination system', 'Frameless glazing']
      }
    },
    {
      id: 'minimalist-interior',
      title: 'Lisbon Old Town Restoration',
      year: '2024-2026',
      location: 'Lisbon, Portugal',
      description: 'A protective restoration of a 300-year-old building with an Azulejo tile facade. We retained the original handmade tiles and wooden framing while implanting a minimalist steel structure system inside.',
      imageUrl: 'https://images.unsplash.com/photo-1563604318048-cda6cb0be045?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXNib24lMjB0aWxlc3xlbnwxfHx8fDE3MTMzOTA4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      layoutType: 'chat',
      content: {
        intro: 'After three years of communication with the local heritage bureau, the final plan achieved zero visual disruption.',
        details: ['Azulejo tiles', 'Steel-timber hybrid', 'Natural light wells']
      }
    },
    {
      id: 'urban-renewal',
      title: 'Seattle Mass Timber Campus',
      year: '2023-2025',
      location: 'Seattle, USA',
      description: 'One of the largest full-timber office campuses in North America, built using Cross-Laminated Timber (CLT). The project achieves net-negative carbon emissions across its life cycle.',
      imageUrl: 'https://images.unsplash.com/photo-1517045763260-6435c7546a16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNzJTIwdGltYmVyJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTcxMzM5MDkxMXww&ixlib=rb-4.1.0&q=80&w=1080',
      layoutType: 'chart',
      content: {
        intro: 'The carbon sequestration of the timber exceeds the emissions during construction, making this a true green building practice.',
        details: ['CLT structure', 'Rainwater harvesting', 'Solar roof']
      }
    },
    {
      id: 'construction-innovation',
      title: 'Alpine Mountain Bivouac',
      year: '2023',
      location: 'Zermatt, Switzerland',
      description: 'A modular high-altitude shelter airlifted by helicopter, featuring a silver polyhedral exterior that effectively reflects intense alpine UV rays and resists avalanches.',
      imageUrl: 'https://images.unsplash.com/photo-1550184423-ed28a07c3f87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHBzJTIwaHV0fGVufDF8fHx8MTcxMzM5MDk4OHww&ixlib=rb-4.1.0&q=80&w=1080',
      layoutType: 'gallery',
      content: {
        intro: 'To withstand the extreme weather at 3,000 meters altitude, the shelter’s shell underwent rigorous wind tunnel testing.',
        details: ['Modular assembly', 'Off-grid energy', 'Aerodynamic shell']
      }
    }
  ],
};

export default function Home() {
  const [language, setLanguage] = useState<'zh' | 'en'>('en');
  const projects = projectsData[language];
  const navItems = projects.map((project) => ({
    id: project.id,
    label: project.title,
  }));

  return (
    <div className="relative size-full" style={{ backgroundColor: '#F7F7EE' }}>
      {/* Fixed Header */}
      <Header onLanguageChange={setLanguage} currentLang={language} />

      {/* Table of Contents - transitions from center to corner */}
      <TableOfContents items={navItems} currentLang={language} />

      {/* Hero Section with Tunnel Background */}
      <HeroSection currentLang={language} />

      {/* Fullscreen Projects */}
      <main className="scroll-smooth">
        {projects.map((project, index) => (
          <FullscreenProject
            key={project.id}
            {...project}
            index={index}
            totalProjects={projects.length}
          />
        ))}
      </main>

      {/* Footer Links */}
      <FooterLinks currentLang={language} />
    </div>
  );
}