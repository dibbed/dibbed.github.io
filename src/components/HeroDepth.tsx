import { type RefObject } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
export default function HeroDepth({sectionRef}:{sectionRef:RefObject<HTMLElement>}) {
  const {scrollYProgress}=useScroll({target:sectionRef,offset:["start start","end start"]});
  const smooth=useSpring(scrollYProgress,{stiffness:155,damping:36,mass:0.45});
  const rotateY=useTransform(smooth,[0,1],[-17,24]);
  return <motion.div aria-hidden="true" data-testid="hero-depth-orbit" className="hero-depth-orbit pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden" style={{rotateY,transformPerspective:1300}}>
    <div className="hero-depth-frame hero-depth-frame-one"/><div className="hero-depth-frame hero-depth-frame-two"/><div className="hero-depth-frame hero-depth-frame-three"/>
  </motion.div>;
}
