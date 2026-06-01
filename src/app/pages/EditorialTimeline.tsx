import { TopNav } from '../components/editorial/TopNav';
import { NavDot } from '../components/editorial/NavDot';
import { YearSection } from '../components/editorial/YearSection';
import { StyleCard } from '../components/editorial/StyleCard';

const navItems = [
  { id: 'intro', label: 'Intro' },
  { id: 'year-2020', label: '2020' },
  { id: 'year-2021', label: '2021' },
  { id: 'year-2022', label: '2022' },
  { id: 'year-2023', label: '2023' },
  { id: 'about', label: 'About' },
];

const yearSections = [
  {
    id: 'year-2020',
    year: '2020',
    subtitle: 'Transformation',
    mainImage: {
      src: 'https://images.unsplash.com/photo-1769458711046-23eab6a083b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwZWRpdG9yaWFsJTIwbWFnYXppbmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzA2OTAwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Abstract transformation artwork 2020',
      caption: 'A moment frozen in time, capturing the essence of global transformation.',
    },
    content: {
      title: 'The Pandemic Shift',
      paragraphs: [
        'As the world entered an unprecedented global health crisis, the way we interact with space and each other transformed fundamentally. Architecture and design faced their greatest challenge in a century.',
        'This period demanded rapid innovation and reimagination of every built environment. From residential spaces becoming multifunctional work zones to public areas requiring complete reconceptualization for safety.',
      ],
      metadata: {
        medium: 'Mixed media on canvas',
        dimensions: '120 × 90 cm',
        year: '2020',
      },
    },
    secondaryImages: [
      {
        src: 'https://images.unsplash.com/photo-1697224689275-d2c2827112d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydHdvcmslMjBwYWludHxlbnwxfHx8fDE3NzA2OTAzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Study 1',
        caption: 'Preliminary study',
      },
      {
        src: 'https://images.unsplash.com/photo-1770573215406-c392122436b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwc2N1bHB0dXJlJTIwYXJ0fGVufDF8fHx8MTc3MDY5MDM2NXww&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Study 2',
        caption: 'Form exploration',
      },
      {
        src: 'https://images.unsplash.com/photo-1612370432785-aeda121d730c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZGV0YWlsJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3NzA2NjU4OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Study 3',
        caption: 'Spatial details',
      },
    ],
  },
  {
    id: 'year-2021',
    year: '2021',
    subtitle: 'Adaptation',
    mainImage: {
      src: 'https://images.unsplash.com/photo-1697238724718-29cc8b1a2340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FtZXJhJTIwZmlsbXxlbnwxfHx8fDE3NzA2NzEzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Vintage documentation tools',
      caption: 'Tools of memory and preservation from an era of adaptation.',
    },
    content: {
      title: 'New Ways of Seeing',
      paragraphs: [
        'In a year defined by adaptation, designers and architects learned to work within constraints that once seemed impossible. Remote collaboration became not just necessary but transformative.',
        'The tools we used to document and share our work evolved. Digital platforms replaced in-person critiques, yet somehow the work became more accessible, more democratic.',
      ],
      metadata: {
        medium: 'Digital photography',
        dimensions: 'Variable',
        year: '2021',
      },
    },
    secondaryImages: [
      {
        src: 'https://images.unsplash.com/photo-1635182473361-1f72e7b4be83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBkZXNpZ24lMjBzdHVkaW98ZW58MXx8fHwxNzcwNjkwMzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Process 1',
        caption: 'Studio setup',
      },
      {
        src: 'https://images.unsplash.com/photo-1653053151840-a35f2002a2fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMGRlc2t8ZW58MXx8fHwxNzcwNjczNzI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Process 2',
        caption: 'Working methods',
      },
    ],
  },
  {
    id: 'year-2022',
    year: '2022',
    subtitle: 'Renaissance',
    mainImage: {
      src: 'https://images.unsplash.com/photo-1767033074412-ecb519408df6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpY2FsJTIwYXJjaGl0ZWN0dXJlJTIwbW9udW1lbnR8ZW58MXx8fHwxNzcwNjkwMDc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Historic architecture renewed',
      caption: 'Timeless structures adapted for contemporary needs.',
    },
    content: {
      title: 'Cultural Awakening',
      paragraphs: [
        'A return to gathering spaces marked this period. Museums, galleries, and cultural institutions reopened with renewed purpose, their architecture reimagined to balance safety with human connection.',
        'The built environment became a bridge between isolation and community. Every spatial decision carried new weight, every material choice reflected our collective values.',
      ],
      metadata: {
        medium: 'Architectural photography',
        dimensions: 'Large format',
        year: '2022',
      },
    },
  },
  {
    id: 'year-2023',
    year: '2023',
    subtitle: 'Integration',
    mainImage: {
      src: 'https://images.unsplash.com/photo-1760120482171-d9d5468f75fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwbGl0ZXJhdHVyZSUyMGJvb2t8ZW58MXx8fHwxNzcwNjE5NjA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Classic literature and knowledge',
      caption: 'The enduring power of tangible knowledge in a digital age.',
    },
    content: {
      title: 'Preserving Wisdom',
      paragraphs: [
        'In an increasingly digital age, physical spaces of learning took on new significance. Libraries evolved beyond repositories to become community anchors, blending scholarship with innovation.',
        'The lessons of recent years informed every design decision. Flexibility without compromise, technology without losing humanity, progress while honoring tradition.',
      ],
      metadata: {
        medium: 'Installation view',
        dimensions: 'Site-specific',
        year: '2023',
      },
    },
    secondaryImages: [
      {
        src: 'https://images.unsplash.com/photo-1697224689275-d2c2827112d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFydHdvcmslMjBwYWludHxlbnwxfHx8fDE3NzA2OTAzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Detail 1',
        caption: 'Material studies',
      },
      {
        src: 'https://images.unsplash.com/photo-1612370432785-aeda121d730c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZGV0YWlsJTIwYmxhY2slMjB3aGl0ZXxlbnwxfHx8fDE3NzA2NjU4OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Detail 2',
        caption: 'Architectural elements',
      },
      {
        src: 'https://images.unsplash.com/photo-1770573215406-c392122436b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwc2N1bHB0dXJlJTIwYXJ0fGVufDF8fHx8MTc3MDY5MDM2NXww&ixlib=rb-4.1.0&q=80&w=1080',
        alt: 'Detail 3',
        caption: 'Form language',
      },
    ],
  },
];

export default function EditorialTimeline() {
  return (
    <div className="relative min-h-screen bg-[var(--paper)]">
      {/* Top Navigation */}
      <TopNav />

      {/* Style Card - Top Left */}
      <StyleCard />

      {/* Navigation Dots - Right Side */}
      <NavDot items={navItems} />

      {/* Intro Section */}
      <section
        id="intro"
        className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[var(--ink)] to-[var(--paper)]"
        style={{ marginBottom: 'var(--space-48)' }}
      >
        <div className="editorial-grid">
          <div className="col-span-12 lg:col-span-8 lg:col-start-3 text-center">
            <p className="editorial-caption uppercase tracking-wider mb-4 text-white/70">
              Editorial Timeline
            </p>
            <h1 className="text-[120px] leading-[1.1] font-[700] mb-6 text-white" style={{ fontFamily: 'var(--font-display)', letterSpacing: 'var(--type-h1-tracking)' }}>
              A Chronicle<br />of Change
            </h1>
            <p className="editorial-body text-white/80 max-w-2xl mx-auto">
              Exploring the evolution of architecture, design, and culture through pivotal moments in recent history
            </p>
          </div>
        </div>
      </section>

      {/* Year Sections */}
      {yearSections.map((section) => (
        <YearSection key={section.id} {...section} />
      ))}

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center bg-[var(--ink)] text-[var(--paper)]"
      >
        <div className="editorial-grid">
          <div className="col-span-12 lg:col-span-6 lg:col-start-4 text-center">
            <h2 className="editorial-h2 mb-8 text-[var(--paper)]">About This Project</h2>
            <div className="editorial-body space-y-4 text-[var(--paper)]/80">
              <p>
                This editorial timeline documents a transformative period in contemporary design and architecture. Through careful curation of visual materials and written reflection, we trace the evolution of spatial thinking across four pivotal years.
              </p>
              <p>
                Each section represents not just a chronological marker, but a thematic exploration of how designers responded to unprecedented challenges with creativity, resilience, and vision.
              </p>
            </div>
            <div className="mt-12 pt-8 border-t border-[var(--paper)]/20">
              <p className="editorial-caption text-[var(--paper)]/60">
                Studio Name · 2026<br />
                contact@studio.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}