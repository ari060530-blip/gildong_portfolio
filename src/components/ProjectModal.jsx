import { X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card w-full max-w-4xl rounded-2xl overflow-hidden border border-accent relative flex flex-col max-h-[90vh]"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-white hover:text-accent z-20 bg-black/50 p-2 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
            <div className="w-full h-64 md:h-80 bg-black flex items-center justify-center relative">
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900 border-b border-accent/20 text-accent opacity-50 z-10 font-bold text-xl tracking-wider">
                파일명: {project.image.split('/').pop()} (상세 뷰)
              </div>
            </div>
            <div className="p-8 md:p-12 overflow-y-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
                <h2 className="text-3xl md:text-4xl font-heading text-white">{project.title}</h2>
                {project.link && (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-accent hover:bg-accent/80 text-white px-5 py-2.5 rounded-lg font-medium transition-colors whitespace-nowrap"
                  >
                    결과물 보기 <ExternalLink size={18} />
                  </a>
                )}
              </div>
              <p className="text-primary mb-8 font-medium font-mono">{project.date} | {project.role}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-2">
                  <h4 className="text-xl font-bold mb-4 text-white">프로젝트 개요</h4>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {project.description}
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-4 text-white">사용 기술 및 역량</h4>
                  <div className="flex gap-2 flex-wrap mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-accent/10 text-accent rounded-full border border-accent/30 text-sm font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
