import { useState } from 'react';
import { Project } from '@/types';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Gauge, 
  Eye, 
  Sparkles,
  Smartphone,
  Monitor
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [viewMode, setViewMode] = useState<'details' | 'live-preview'>('details');

  if (!project) return null;

  return (
    <div 
      id="project-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-[#121212] rounded-3xl border border-white/15 shadow-2xl overflow-hidden text-white my-auto text-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/10 bg-[#161616]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 text-[#D4AF37] border border-[#D4AF37]/30 flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                {project.title}
              </h3>
              <p className="text-xs text-gray-400 font-medium">
                {project.category} • إنجاز: {project.completionYear}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="hidden sm:inline-flex items-center bg-[#1E1E1E] p-1 rounded-xl text-xs font-bold border border-white/10">
              <button
                onClick={() => setViewMode('details')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  viewMode === 'details' ? 'bg-[#D4AF37] text-black font-bold' : 'text-gray-400 hover:text-white'
                }`}
              >
                التفاصيل المعمارية
              </button>
              <button
                onClick={() => setViewMode('live-preview')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  viewMode === 'live-preview' ? 'bg-[#D4AF37] text-black font-bold' : 'text-gray-400 hover:text-white'
                }`}
              >
                المعاينة الحية
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 max-h-[75vh] overflow-y-auto">
          
          {viewMode === 'live-preview' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-gray-400 bg-white/5 border border-white/10 p-2.5 rounded-xl">
                <span className="flex items-center gap-1.5 font-semibold text-gray-200">
                  <Monitor className="w-4 h-4 text-emerald-400" />
                  معاينة الموقع المباشر من خوادم Netlify
                </span>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] hover:underline flex items-center gap-1 font-bold"
                >
                  <span>فتح في تبويب خارجي</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="w-full h-[480px] rounded-2xl border border-white/10 overflow-hidden shadow-inner bg-black">
                <iframe
                  src={project.url}
                  title={project.title}
                  className="w-full h-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Project Hero Banner Image */}
              <div className="relative h-60 sm:h-72 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#D4AF37] text-black font-mono font-bold">
                      {project.role}
                    </span>
                    <h4 className="text-xl font-bold text-white mt-2">
                      {project.titleEn}
                    </h4>
                  </div>
                </div>
              </div>

              {/* Project Overview */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 font-mono">
                  نبذة عن المشروع
                </h4>
                <p className="text-base text-gray-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Technical Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                    <div className="text-base font-bold text-[#D4AF37]">
                      {metric.value}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Implemented Features */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 font-mono">
                  الميزات البرمجية والتجربة المنفذة
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-gray-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 font-mono">
                  التقنيات المستخدمة (Tech Stack)
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-xl bg-black text-[#D4AF37] border border-[#D4AF37]/30 font-mono text-xs font-semibold shadow-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Engineering Highlight */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-300 leading-relaxed">
                <strong className="text-[#D4AF37] font-bold block mb-1 font-mono">💡 القيمة المضافة والإنجاز التقني:</strong>
                {project.highlights}
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6 border-t border-white/10 bg-[#161616]">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>العميل المستهدف: <strong className="text-white">{project.clientType}</strong></span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#F3E5AB] text-black text-xs font-extrabold shadow-md transition-all"
            >
              <span>زيارة الموقع الحي (Live Demo)</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors text-xs font-bold border border-white/10"
            >
              إغلاق
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
