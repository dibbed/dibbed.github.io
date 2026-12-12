import { useEffect, useRef } from "react";
import { useLightweightMode } from "@/hooks/use-lightweight-mode-context";

function AnimatedProgress() {
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    let frame=0;
    function draw(){frame=0;const range=document.documentElement.scrollHeight-window.innerHeight;const value=range>0?Math.max(0,Math.min(1,window.scrollY/range)):0;if(ref.current)ref.current.style.transform="scaleX("+value+")";}
    function update(){if(!frame)frame=window.requestAnimationFrame(draw);}
    update();
    window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);
    const resize=typeof ResizeObserver!=="undefined"?new ResizeObserver(update):null;resize?.observe(document.documentElement);
    return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);resize?.disconnect();if(frame)window.cancelAnimationFrame(frame);};
  },[]);
  return <div ref={ref} data-testid="scroll-progress" aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-emerald-500 via-teal-300 to-cyan-400" style={{transform:"scaleX(0)"}} dir="ltr"/>;
}
export function ScrollProgress(){const {isLightweight}=useLightweightMode();return isLightweight?null:<AnimatedProgress/>;}
