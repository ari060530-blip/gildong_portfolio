import { Code, Mail, Phone, Download } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-gray-800 pt-20 pb-10 px-6 mt-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
        <div>
          <h2 className="text-3xl font-heading text-white mb-6">NAM ARI</h2>
          <p className="text-gray-400 mb-8 font-medium leading-relaxed">
            의료 현장의 데이터를 가치 있게 만드는<br />
            보건의료정보관리사가 되겠습니다.
          </p>
          <button className="flex items-center gap-3 px-8 py-4 bg-white text-black font-black rounded-full hover:bg-primary hover:text-black hover:scale-105 transition-all duration-300">
            <Download size={20} /> DOWNLOAD RESUME (PDF)
          </button>
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-white mb-6 font-heading tracking-wide">SITEMAP</h3>
          <ul className="space-y-4 font-medium">
            <li><a href="#intro" className="text-gray-500 hover:text-primary transition-colors flex items-center gap-2">Intro Section</a></li>
            <li><a href="#profile" className="text-gray-500 hover:text-primary transition-colors flex items-center gap-2">Profile Section</a></li>
            <li><a href="#projects" className="text-gray-500 hover:text-primary transition-colors flex items-center gap-2">Projects Section</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-white mb-6 font-heading tracking-wide">CONTACT</h3>
          <ul className="space-y-5 font-medium">
            <li className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors cursor-pointer">
              <div className="p-2 bg-accent/10 rounded-lg text-accent"><Mail size={20} /></div>
              ari.nam@example.com
            </li>
            <li className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors cursor-pointer">
              <div className="p-2 bg-primary/10 rounded-lg text-primary"><Phone size={20} /></div>
              010-0000-0000
            </li>
            <li className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors cursor-pointer">
              <a href="https://github.com/arinam" target="_blank" rel="noreferrer" className="flex items-center gap-4 w-full">
                <div className="p-2 bg-white/10 rounded-lg text-white"><Code size={20} /></div>
                GitHub Profile
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto text-center border-t border-gray-900 pt-10 text-gray-600 font-medium">
        <p className="text-sm">© 2026 Nam Ari. All rights reserved.</p>
      </div>
    </footer>
  );
}
