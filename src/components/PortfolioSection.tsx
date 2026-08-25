import { useState } from 'react';
import { PROJECTS } from '@/data/portfolioData';
import { Project } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProjectModal } from '@/components/ProjectModal';
import { 
  ExternalLink, 
  Eye, 
  Layers, 
  Zap, 
  CheckCircle2, 
  Globe2, 
  Sparkles, 
  ArrowUpRight,
  ShieldAlert
} from 'lucide-react';

export function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filterOptions = [
    { id: 'all', label: 'جميع المشاريع' },
    { id: 'real-estate', label: 'منصات عقارية', match: 'bwabtk-mls' },
    { id: 'medical', label: 'بوابات طبية وعيادات', match: 'al-masa-medical' },
    { id: 'utility', label: 'تطبيقات تفاعلية وخدمية', match: 'sebhatk' },
    { id: 'restaurant', label: 'مطاعم وقوائم ذكية', match: 'gamelanmly' },
  ];

  const filteredProjects = PROJECTS.filter((proj) => {
    if (activeFilter === 'all') return true;
    const currentOpt = filterOptions.find((f) => f.id === activeFilter);
    return currentOpt ? proj.id === currentOpt.match : true;
  });

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-right max-w-2xl">
            <div className="mb-3 flex items-center gap-2">
              <div className="w-8 h-[1.5px] bg-[#D4AF37]"></div>
              <span className="text-[#D4AF37] text-xs uppercase tracking-wider font-bold">معرض الأعمال السابقة</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              مشاريع حية ومبتكرة تم إنجازها بجودة استثنائية
            </h2>
            <p className="mt-3 text-gray-400 text-sm sm:text-base leading-relaxed">
              استعرض نماذج من أعمالي السابقة المنشورة حياً على الويب؛ حلول واقعية صُممت وطُوّرت لتحقيق أعلى مستويات السرعة والتحويل.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#141414] p-1.5 rounded-full border border-white/10 shadow-lg self-start md:self-auto">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setActiveFilter(opt.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeFilter === opt.id
                    ? 'bg-[#D4AF37] text-black shadow-md'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              id={`portfolio-card-${project.id}`}
              className="bg-[#121212] border-white/10 hover:border-[#D4AF37]/50 shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-300 rounded-3xl overflow-hidden group flex flex-col justify-between"
            >
              <div>
                {/* Project Image Banner */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-black border-b border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Image Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#050505]/40 to-transparent flex flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/30 shadow-md font-mono">
                        {project.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-[11px] font-mono font-bold">
                        متاح حي أونلاين 🟢
                      </span>
                    </div>

                    <div className="text-white">
                      <div className="text-xs text-[#D4AF37] font-mono font-semibold">
                        {project.role}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold mt-1 text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <CardContent className="p-6 sm:p-7 space-y-4">
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                    {project.description}
                  </p>

                  {/* Key Features List */}
                  <div className="space-y-1.5 pt-2 border-t border-white/10 text-xs text-gray-300">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-white/5 text-gray-300 text-[11px] font-mono font-semibold border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 sm:p-7 pt-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-[#D4AF37] transition-colors p-2"
                >
                  <Eye className="w-4 h-4 text-[#D4AF37]" />
                  <span>تفاصيل معمارية ومعاينة داخلية</span>
                </button>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-black text-xs font-extrabold shadow-md hover:shadow-[#D4AF37]/20 transition-all active:scale-95 group/link"
                >
                  <span>زيارة الموقع الحي</span>
                  <ArrowUpRight className="w-4 h-4 text-black group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </Card>
          ))}
        </div>

        {/* Modal Trigger Container */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

      </div>
    </section>
  );
}
