import { motion } from "framer-motion";

export default function ProjectItem({ project, onClick }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      onClick={() => onClick(project)}
      className="group flex flex-col md:flex-row w-full bg-card border border-primary/20 rounded-xl cursor-pointer hover:border-primary transition-colors overflow-hidden h-auto md:h-48"
    >
      <div className="w-full md:w-1/3 bg-black flex items-center justify-center relative overflow-hidden h-48 md:h-full">
        {/* Placeholder styling based on PRD */}
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-primary opacity-60 z-10 font-bold border-r border-primary/20 group-hover:bg-gray-800 transition-colors">
          파일명: {project.image.split('/').pop()}
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-heading text-primary group-hover:text-accent transition-colors">{project.title}</h3>
          <p className="text-gray-400 mt-2 line-clamp-2 text-sm">{project.description}</p>
        </div>
        <div className="flex gap-2 mt-4 flex-wrap">
          {project.tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full border border-primary/20">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
