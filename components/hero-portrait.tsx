"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

export default function HeroPortrait() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX / window.innerWidth);
      mouseY.set(event.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-24, 24]), {
    stiffness: 90,
    damping: 14,
  });
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [16, -16]), {
    stiffness: 90,
    damping: 14,
  });
  const glowX = useTransform(mouseX, [0, 1], [-50, 50]);
  const glowY = useTransform(mouseY, [0, 1], [-40, 40]);
  const shineX = useTransform(mouseX, [0, 1], ["-60%", "160%"]);

  return (
    <div className="relative flex justify-center py-8" style={{ perspective: 900 }}>
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute h-96 w-96 rounded-full bg-violet-600/35 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-full max-w-sm"
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative"
        >
          <Image
            src="/kaleb-real.webp"
            alt="Kaleb Worku"
            width={900}
            height={1200}
            priority
            className="w-full rounded-[2rem] border border-violet-400/50 object-cover shadow-[0_40px_110px_rgba(124,58,237,0.55)]"
          />
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
            <motion.div
              style={{ x: shineX }}
              className="absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
          </div>
          <div
            style={{ transform: "translateZ(70px)" }}
            className="absolute -left-6 top-16 rounded-full border border-cyan-300/40 bg-slate-950/80 px-4 py-2 text-sm font-semibold text-cyan-200 shadow-lg backdrop-blur"
          >
            React Native
          </div>
          <div
            style={{ transform: "translateZ(90px)" }}
            className="absolute -right-6 top-1/3 rounded-full border border-violet-300/40 bg-slate-950/80 px-4 py-2 text-sm font-semibold text-violet-200 shadow-lg backdrop-blur"
          >
            Next.js
          </div>
          <div
            style={{ transform: "translateZ(60px)" }}
            className="absolute -left-4 bottom-16 rounded-full border border-fuchsia-300/40 bg-slate-950/80 px-4 py-2 text-sm font-semibold text-fuchsia-200 shadow-lg backdrop-blur"
          >
            PostgreSQL
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}