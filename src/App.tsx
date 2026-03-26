/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring, AnimatePresence, useMotionValue, useTransform, useInView } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Cpu, 
  Globe, 
  ChevronRight,
  Zap,
  Menu,
  X,
  Eye,
  ArrowUpRight
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";

const SKILLS = [
  { name: "Python", icon: <Terminal className="w-5 h-5" />, level: "Intermediate", color: "text-green-400" },
  { name: "C", icon: <Code2 className="w-5 h-5" />, level: "Intermediate", color: "text-blue-400" },
  { name: "C++", icon: <Code2 className="w-5 h-5" />, level: "Intermediate", color: "text-blue-500" },
  { name: "Machine Learning", icon: <Cpu className="w-5 h-5" />, level: "Learning", color: "text-pink-400" },
  { name: "GitHub", icon: <Github className="w-5 h-5" />, level: "Intermediate", color: "text-orange-400" },
  { name: "Web Dev", icon: <Globe className="w-5 h-5" />, level: "Intermediate", color: "text-purple-400" },
];

const PROJECTS = [
  {
    title: "GeoAttend",
    description: "A location-based teacher attendance system that allows attendance marking only within campus using geolocation and geofencing, eliminating biometric dependency and improving reliability. Built using HTML, CSS, JavaScript, Firebase, and deployed on Vercel.",
    tags: ["HTML", "CSS", "JS", "Firebase"],
    link: "https://auto-attendance-one.vercel.app?_vercel_share=VzvhUmKMmMH3D7faoam4j2xxfGN6tqFO",
    icon: <Globe className="w-16 h-16 text-green-400" />,
    neon: "shadow-[0_0_20px_rgba(34,197,94,0.3)]"
  },
  {
    title: "AI-Class Monitoring",
    description: "Ghost Classroom AI – CCTV-Based Attendance System. Built an AI-powered system that uses CCTV video to automatically detect and recognize students, enabling real-time attendance without biometric devices or manual effort. Tech Stack: Python, OpenCV, Face Recognition, Streamlit.",
    tags: ["Python", "OpenCV", "AI"],
    link: "https://ai-class-monitoring.vercel.app/",
    icon: <Eye className="w-16 h-16 text-blue-400" />,
    neon: "shadow-[0_0_20px_rgba(59,130,246,0.3)]"
  }
];

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="mb-10 md:mb-16 text-center md:text-left"
  >
    <span className="text-[10px] md:text-xs font-mono font-bold text-green-400 uppercase tracking-[0.5em] mb-2 md:mb-4 block">
      {subtitle}
    </span>
    <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white">
      {title}<span className="text-green-400">.</span>
    </h2>
  </motion.div>
);

const Reveal = ({ children, width = "fit-content" }: { children: React.ReactNode; width?: "fit-content" | "100%" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        {children}
      </motion.div>
      <motion.div
        variants={{
          hidden: { left: 0 },
          visible: { left: "100%" },
        }}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: 0.5, ease: "easeIn" }}
        style={{
          position: "absolute",
          top: 4,
          bottom: 4,
          left: 0,
          right: 0,
          background: "#4ade80",
          zIndex: 20,
        }}
      />
    </div>
  );
};

const DynamicBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const bgX = useTransform(mouseX, [0, window.innerWidth], [-30, 30]);
  const bgY = useTransform(mouseY, [0, window.innerHeight], [-30, 30]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-[#020202]">
      {/* Starfield Layer 1 (Distant) */}
      <motion.div 
        style={{ x: useTransform(bgX, v => v * 0.2), y: useTransform(bgY, v => v * 0.2) }}
        className="absolute inset-[-10%]"
      >
        {[...Array(100)].map((_, i) => (
          <div
            key={`star-1-${i}`}
            className="absolute w-[1px] h-[1px] bg-white/20 rounded-full"
            style={{
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
          />
        ))}
      </motion.div>

      {/* Starfield Layer 2 (Medium) */}
      <motion.div 
        style={{ x: useTransform(bgX, v => v * 0.5), y: useTransform(bgY, v => v * 0.5) }}
        className="absolute inset-[-10%]"
      >
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={`star-2-${i}`}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
            className="absolute w-[2px] h-[2px] bg-green-400/30 rounded-full"
            style={{
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
            }}
          />
        ))}
      </motion.div>

      {/* Shooting Stars */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`shooting-star-${i}`}
          initial={{ x: "-10%", y: Math.random() * 100 + "%", opacity: 0, scale: 0 }}
          animate={{ 
            x: "110%", 
            y: (Math.random() * 100) + "%", 
            opacity: [0, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 2 + 1,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "easeOut"
          }}
          className="absolute w-20 h-[1px] bg-gradient-to-r from-transparent via-green-400 to-transparent rotate-[-45deg]"
        />
      ))}

      {/* Interactive Background Glow (Nebula) */}
      <motion.div 
        style={{ x: bgX, y: bgY }}
        className="absolute inset-0 opacity-40"
      >
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-green-500/5 blur-[150px] rounded-full" 
        />
        <motion.div 
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -15, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-20%] w-[90%] h-[90%] bg-blue-500/5 blur-[150px] rounded-full" 
        />
      </motion.div>

      {/* Animated Data Streams */}
      <div className="absolute inset-0 flex justify-around opacity-[0.08]">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5
            }}
            className="w-[1px] h-60 bg-gradient-to-b from-transparent via-green-400/40 to-transparent"
          />
        ))}
      </div>

      {/* Grid Overlay with Mouse Interaction */}
      <motion.div 
        style={{ 
          x: useTransform(bgX, v => v * 0.3), 
          y: useTransform(bgY, v => v * 0.3),
          backgroundImage: `linear-gradient(#4ade80 1px, transparent 1px), linear-gradient(90deg, #4ade80 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
        className="absolute inset-[-10%] opacity-[0.04]" 
      />
    </div>
  );
};

const CustomCursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cursorX = useSpring(mouseX, { stiffness: 500, damping: 28 });
  const cursorY = useSpring(mouseY, { stiffness: 500, damping: 28 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-green-400 rounded-full pointer-events-none z-[999] opacity-50 hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 bg-green-400 rounded-full pointer-events-none z-[999] hidden md:block"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
};

const Preloader = () => (
  <motion.div 
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 1, ease: "easeInOut" }}
    className="fixed inset-0 z-[1000] bg-[#030303] flex items-center justify-center font-mono"
  >
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-20 h-20">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-green-400/20 rounded-xl"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2 border-2 border-blue-400/20 rounded-lg"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Terminal className="w-8 h-8 text-green-400 animate-pulse" />
        </div>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-green-400 text-xs font-bold tracking-[0.3em] uppercase">
          <span>Initializing System</span>
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >_</motion.span>
        </div>
        <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden">
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-green-400/50 to-transparent"
          />
        </div>
      </div>
    </div>
  </motion.div>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navItems = ["about", "skills", "projects", "contact"];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-green-400 selection:text-black overflow-x-hidden cursor-none">
      <AnimatePresence>
        {isLoading && <Preloader />}
      </AnimatePresence>
      <CustomCursor />
      <DynamicBackground />
      
      {/* Global Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      {/* Global Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none z-[101] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-[0.05]"></div>

      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-green-400 z-[110] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[100] bg-black/40 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="w-7 h-7 md:w-8 md:h-8 bg-green-400 rounded-lg flex items-center justify-center">
              <Terminal className="w-4 h-4 md:w-5 md:h-5 text-black" />
            </div>
            <span className="font-mono font-bold text-base md:text-lg tracking-tighter">
              SANTHOSH<span className="animate-pulse text-green-400">_</span>
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-10 text-[10px] font-bold uppercase tracking-[0.2em]">
            {navItems.map((item) => (
              <motion.a 
                key={item}
                whileHover={{ y: -2, color: "#4ade80" }}
                href={`#${item}`} 
                className="hover:text-green-400 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-green-400 transition-all group-hover:w-full"></span>
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-white/60 hover:text-green-400 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-2xl border-b border-white/5 py-8 px-6 md:hidden flex flex-col gap-6"
            >
              {navItems.map((item) => (
                <a 
                  key={item}
                  href={`#${item}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold tracking-tighter hover:text-green-400 transition-colors"
                >
                  {item.toUpperCase()}
                </a>
              ))}
              <div className="flex gap-6 pt-4 border-t border-white/5">
                <a href="#" className="text-white/40 hover:text-green-400"><Github className="w-6 h-6" /></a>
                <a href="#" className="text-white/40 hover:text-green-400"><Linkedin className="w-6 h-6" /></a>
                <a href="#" className="text-white/40 hover:text-green-400"><Mail className="w-6 h-6" /></a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pb-20">
        {/* Hero Section */}
        <section id="about" className="relative">
          <HeroGeometric 
            badge="Portfolio Initialized"
            title1="SANTHOSH"
            title2="KUMAR BN"
          />
          
          <div className="max-w-6xl mx-auto px-6 -mt-20 md:-mt-48 relative z-20">
            <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center md:text-left flex flex-col items-center md:items-start"
              >
                <Reveal width="100%">
                <p className="text-base md:text-xl text-white/50 max-w-md mb-8 md:mb-12 leading-relaxed font-medium mx-auto md:mx-0">
                  I'm a first-year Computer Science and Engineering student. I specialize in <span className="text-green-400">Python</span>, <span className="text-blue-400">C++</span>, and <span className="text-purple-400">Web Development</span>, with a growing passion for Machine Learning and AI.
                </p>
              </Reveal>
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full sm:w-auto">
                <motion.button 
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 40px rgba(34,197,94,0.5)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-400 text-black px-8 md:px-10 py-4 md:py-5 rounded-xl font-bold text-xs md:text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center justify-center gap-3 relative overflow-hidden group/btn"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Initialize <Zap className="w-4 h-4 fill-current group-hover/btn:animate-pulse" />
                  </span>
                  <motion.div 
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                  />
                </motion.button>
                <div className="flex items-center justify-center sm:justify-start gap-6">
                  <motion.a 
                    whileHover={{ y: -5, scale: 1.2, color: "#4ade80" }}
                    href="#" 
                    className="text-white/40 hover:text-green-400 transition-all duration-300"
                  >
                    <Github className="w-6 h-6" />
                  </motion.a>
                  <motion.a 
                    whileHover={{ y: -5, scale: 1.2, color: "#4ade80" }}
                    href="#" 
                    className="text-white/40 hover:text-green-400 transition-all duration-300"
                  >
                    <Linkedin className="w-6 h-6" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "circOut" }}
              whileHover={{ scale: 1.02 }}
              className="relative group order-first md:order-last flex items-center justify-center"
            >
              <motion.div 
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-green-400/10 blur-3xl rounded-full"
              ></motion.div>
              <div className="relative w-full max-w-[300px] md:max-w-none aspect-square rounded-2xl md:rounded-3xl border border-white/10 p-8 md:p-12 bg-white/5 backdrop-blur-sm flex flex-col items-center justify-center gap-6 overflow-hidden group/logo">
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 via-transparent to-blue-400/10 opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500" />
                <motion.div
                  animate={{ 
                    rotate: [0, 360],
                  }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border border-dashed border-white/10 rounded-full scale-150 opacity-20"
                />
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-green-400/10 rounded-3xl border border-green-400/20 flex items-center justify-center shadow-[0_0_50px_rgba(74,222,128,0.15)] group-hover/logo:shadow-[0_0_70px_rgba(74,222,128,0.25)] transition-all duration-500">
                    <Terminal className="w-12 h-12 md:w-16 md:h-16 text-green-400" />
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-mono font-bold text-green-400/60 uppercase tracking-[0.3em]">System.Init</span>
                  </div>
                </div>
              </div>
              <motion.div 
                animate={{ y: [0, -12, 0], x: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 md:-top-6 md:-right-6 p-3 md:p-4 bg-black border border-white/10 rounded-xl md:rounded-2xl shadow-2xl z-20"
              >
                <Cpu className="w-6 h-6 md:w-8 md:h-8 text-green-400" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 12, 0], x: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 p-3 md:p-4 bg-black border border-white/10 rounded-xl md:rounded-2xl shadow-2xl z-20"
              >
                <Terminal className="w-6 h-6 md:w-8 md:h-8 text-blue-400" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

        {/* Skills Section */}
        <section id="skills" className="mb-32 md:mb-48">
          <Reveal width="100%">
            <SectionHeader title="Tech Stack" subtitle="Capabilities" />
          </Reveal>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 md:gap-6"
          >
            {SKILLS.map((skill) => (
              <motion.div
                key={skill.name}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    transition: { type: "spring", stiffness: 100, damping: 15 }
                  }
                }}
                whileHover={{ 
                  y: -5,
                  scale: 1.02,
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  borderColor: "rgba(74, 222, 128, 0.3)",
                  transition: { duration: 0.2 }
                }}
                className="p-6 md:p-8 bg-white/5 border border-white/5 rounded-2xl md:rounded-3xl backdrop-blur-md transition-colors group relative overflow-hidden cursor-default"
              >
                {/* Scanline Effect */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-green-400/5 to-transparent h-20 -translate-y-full group-hover:animate-scanline pointer-events-none"
                />
                <div className={`mb-4 md:mb-6 ${skill.color} group-hover:scale-125 group-hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.4)] transition-all duration-300`}>
                  {skill.icon}
                </div>
                <h3 className="font-bold text-base md:text-lg mb-2 group-hover:text-green-400 group-hover:drop-shadow-[0_0_5px_rgba(74,222,128,0.3)] transition-all duration-300">{skill.name}</h3>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1 bg-white/10 group-hover:bg-white/20 rounded-full overflow-hidden relative transition-colors duration-300">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.level === "Intermediate" ? "70%" : skill.level === "Beginner" ? "40%" : "20%" }}
                      transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                      className="h-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)] relative group-hover:brightness-125 group-hover:scale-y-150 group-hover:animate-pulse transition-all duration-300 origin-left"
                    >
                      {/* Shimmer Effect on Hover */}
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer"
                      />
                    </motion.div>
                  </div>
                  <span className="text-[9px] font-mono text-white/40 group-hover:text-green-400 group-hover:drop-shadow-[0_0_5px_rgba(74,222,128,0.5)] transition-all duration-300">{skill.level}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-32 md:mb-48">
          <SectionHeader title="Deployments" subtitle="Portfolio" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative"
              >
                <div className={`relative aspect-[16/10] rounded-2xl md:rounded-3xl overflow-hidden mb-6 md:mb-8 border border-white/10 bg-white/5 transition-all duration-500 group-hover:border-green-400/50 flex items-center justify-center ${project.neon}`}>
                  <div className="group-hover:scale-110 transition-transform duration-500">
                    {project.icon}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
                  <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 flex justify-between items-center md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300">
                    <div className="flex gap-1.5">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[8px] font-bold uppercase tracking-widest px-2 py-1 bg-green-400 text-black rounded-md">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a href={project.link} className="p-2.5 bg-white text-black rounded-lg hover:bg-green-400 transition-colors">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <h4 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 group-hover:text-green-400 transition-colors">{project.title}</h4>
                <p className="text-xs md:text-sm text-white/40 leading-relaxed font-medium">{project.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="relative py-20 md:py-32 bg-gradient-to-br from-green-400/10 to-emerald-900/10 rounded-[40px] md:rounded-[60px] border border-green-400/10 overflow-hidden text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
            className="relative z-10 px-6 md:px-12 max-w-3xl mx-auto"
          >
            <motion.div 
              variants={{
                hidden: { opacity: 0, scale: 0.5, rotate: -10 },
                visible: { opacity: 1, scale: 1, rotate: 0 }
              }}
              className="w-16 h-16 md:w-20 md:h-20 bg-green-400 rounded-2xl md:rounded-3xl flex items-center justify-center mx-auto mb-8 md:mb-12 shadow-[0_0_30px_rgba(34,197,94,0.3)]"
            >
              <Mail className="w-8 h-8 md:w-10 md:h-10 text-black" />
            </motion.div>
            
            <motion.h2 
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              className="text-4xl md:text-8xl font-bold tracking-tighter mb-8 md:mb-12 leading-none"
            >
              READY TO <br /> <span className="text-green-400">COLLABORATE?</span>
            </motion.h2>

            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              className="flex flex-col sm:flex-row justify-center items-center gap-6 md:gap-8"
            >
              <motion.a 
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(34,197,94,0.4)" }}
                whileTap={{ scale: 0.95 }}
                href="mailto:santhoshkumarbn07@gmail.com" 
                className="w-full sm:w-auto flex items-center justify-center gap-4 bg-white text-black px-10 py-5 rounded-xl font-bold uppercase tracking-widest shadow-2xl"
              >
                Send Signal
              </motion.a>
              
              <div className="flex flex-col items-center gap-4">
                <motion.a 
                  whileHover={{ x: 5 }}
                  href="tel:9080369918" 
                  className="text-white/40 hover:text-green-400 transition-colors flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-mono">9080369918</span>
                </motion.a>
                <div className="flex items-center gap-8">
                  <motion.a 
                    whileHover={{ 
                      y: -5, 
                      scale: 1.2,
                      color: "#4ade80",
                      dropShadow: "0 0 10px rgba(74, 222, 128, 0.5)"
                    }} 
                    href="#" 
                    className="text-white/40 hover:text-green-400 transition-all duration-300"
                  >
                    <Github className="w-7 h-7" />
                  </motion.a>
                  <motion.a 
                    whileHover={{ 
                      y: -5, 
                      scale: 1.2,
                      color: "#4ade80",
                      dropShadow: "0 0 10px rgba(74, 222, 128, 0.5)"
                    }} 
                    href="#" 
                    className="text-white/40 hover:text-green-400 transition-all duration-300"
                  >
                    <Linkedin className="w-7 h-7" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.05 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 pointer-events-none" 
            style={{ backgroundImage: 'radial-gradient(circle, #4ade80 1px, transparent 1px)', backgroundSize: '30px 30px' }}
          ></motion.div>
        </section>
      </main>

      <footer className="py-16 border-t border-white/5 text-center">
        <div className="flex items-center justify-center gap-3 mb-6 opacity-20">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></div>
          <span className="text-[9px] font-mono font-bold uppercase tracking-[0.5em]">System Online</span>
        </div>
        <p className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] opacity-20">
          [ 2026_CORE_PORTFOLIO_V2 ]
        </p>
      </footer>
    </div>
  );
}
