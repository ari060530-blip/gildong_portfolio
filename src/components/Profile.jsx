import { motion } from "framer-motion";
import { User, Calendar, Briefcase, Award, Code, CheckCircle2 } from "lucide-react";

export default function Profile() {
  const skills = ["Excel(데이터 관리)", "토익", "영어회화"];
  const certs = ["보건의료정보관리사", "컴퓨터활용능력 2급"];

  return (
    <section id="profile" className="py-24 px-6 max-w-7xl mx-auto border-t border-gray-800">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-heading text-white">
          <span className="text-primary mr-4 text-5xl">01.</span> PROFILE
        </h2>
        <p className="text-gray-400 mt-4 text-lg">Built for Makers 스타일의 나를 소개하는 섹션</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Intro Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-1 bg-card border border-gray-800 rounded-3xl p-8 hover:border-primary/50 transition-all duration-300 group"
        >
          <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
            <User size={40} />
          </div>
          <h3 className="text-3xl font-heading mb-6 tracking-wide text-white">남아리</h3>
          <ul className="space-y-4 text-gray-300 font-medium">
            <li className="flex items-center gap-4"><Calendar className="text-accent" size={20} /> 2006. 05. 30</li>
            <li className="flex items-center gap-4"><Briefcase className="text-highlight" size={20} /> 보건의료정보관리직</li>
          </ul>
        </motion.div>

        {/* Certificates & Skills Card */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-gray-800 rounded-3xl p-8 hover:border-accent/50 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-white"><Award className="text-accent" /> 자격증 <span className="text-gray-500 font-normal text-sm ml-2">Certificates</span></h3>
            <ul className="space-y-4">
              {certs.map((cert, idx) => (
                <li key={idx} className="flex items-center gap-4 bg-black p-4 rounded-xl border border-gray-800 hover:border-white/20 transition-colors">
                  <CheckCircle2 className="text-accent mt-0.5" size={20} />
                  <span className="font-semibold text-gray-200">{cert}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-gray-800 rounded-3xl p-8 hover:border-highlight/50 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-white"><Code className="text-highlight" /> 스킬 <span className="text-gray-500 font-normal text-sm ml-2">Skills</span></h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, idx) => (
                <span key={idx} className="px-5 py-3 bg-black border border-gray-800 rounded-lg text-sm font-bold text-gray-300 hover:text-black hover:bg-highlight hover:border-highlight transition-all duration-300 cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
