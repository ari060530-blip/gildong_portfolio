import { useState, useEffect } from "react";
import Intro from "./components/Intro";
import Profile from "./components/Profile";
import ProjectItem from "./components/ProjectItem";
import ProjectModal from "./components/ProjectModal";
import Skeleton from "./components/Skeleton";
import Footer from "./components/Footer";
import { projects } from "./data/projectData";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  // 시뮬레이션 로딩
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // 모달 오픈 시 body 스크롤 방지
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  return (
    <div className="bg-background min-h-screen">
      <Intro />
      
      <Profile />
      
      <section id="projects" className="py-24 px-6 max-w-5xl mx-auto border-t border-gray-800">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-heading text-white">
            <span className="text-primary mr-4 text-5xl">02.</span> PROJECTS
          </h2>
          <p className="text-gray-400 mt-4 text-lg">핵심 역량을 보여주는 프로젝트 리스트</p>
        </div>
        
        <div className="flex flex-col space-y-8">
          {loading ? (
            // 스켈레톤 UI 출력
            Array.from({ length: 5 }).map((_, idx) => (
              <Skeleton key={idx} />
            ))
          ) : (
            // 실제 프로젝트 배너 출력
            projects.map((project) => (
              <ProjectItem 
                key={project.id} 
                project={project} 
                onClick={setSelectedProject} 
              />
            ))
          )}
        </div>
      </section>

      <Footer />
      
      {/* 팝업 모달 */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}

export default App;
