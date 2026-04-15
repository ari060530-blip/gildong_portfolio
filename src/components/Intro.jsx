import { motion } from "framer-motion";

export default function Intro() {
  return (
    <section id="intro" className="relative w-full h-screen flex justify-center items-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <iframe 
          src="https://my.spline.design/cutecomputerfollowcursor-P8nT09IL0mExbUPa5KRdOChf/" 
          frameBorder="0" 
          width="100%" 
          height="100%"
          className="pointer-events-auto"
        ></iframe>
      </div>
      
      <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black"></div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="z-10 text-center pointer-events-none mt-40"
      >
        <h1 className="text-5xl md:text-7xl font-sans font-extrabold tracking-tight text-white drop-shadow-2xl">
          <span className="text-stroke-black">남아리의</span> <span className="text-primary tracking-tighter text-stroke-white">포트폴리오</span>
        </h1>
        <p className="text-lg md:text-xl mt-6 font-sans font-semibold text-gray-200 tracking-[0.2em] uppercase bg-black/40 backdrop-blur-md mx-auto inline-block px-8 py-3 rounded-none border-l-4 border-primary">
          Health Information Management
        </p>
      </motion.div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center animate-bounce pointer-events-none">
        <span className="text-xs font-bold tracking-[0.3em] text-white/50 mb-2 uppercase">Explore</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary/50 to-transparent"></div>
      </div>
    </section>
  );
}
