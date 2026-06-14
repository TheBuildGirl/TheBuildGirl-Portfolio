"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden flex flex-col justify-between items-center py-12 px-6 selection:bg-orange-500 selection:text-black">
      
      {/* 1. Ambient Agency Radial Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <motion.div
          animate={{
            scale: [1, 1.05, 1], 
            opacity: [0.22, 0.28, 0.22],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-[350px] w-[350px] md:h-[650px] md:w-[650px] rounded-full bg-orange-500 blur-[100px] md:blur-[160px]"
        />
      </div>

      {/* 2. Tactical Matrix Grid Background */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:40px_40px] opacity-60 pointer-events-none z-0"
        style={{
          maskImage: "radial-gradient(circle at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 30%, transparent 75%)"
        }}
      />

      {/* Spacer */}
      <div className="hidden md:block h-8 pointer-events-none" />

      {/* 3. Absolute Center Content Block */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl my-auto w-full tracking-normal">
        
        {/* Agency Branding / Logo Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="w-full pb-4 flex justify-center"
        >
          <Image
            src="/TheBuildGirl-logo-rect-3-rbg.png"
            alt="TheBuildGirl Agency Logo"
            width={900}
            height={220}
            priority
            className="w-full max-w-[480px] md:max-w-[640px] h-auto filter drop-shadow-[0_0_40px_rgba(249,115,22,0.08)]"
          />
        </motion.div>

        {/* Core Capabilities Ribbon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 flex items-center gap-2.5 md:gap-4 text-orange-500/90 text-[10px] md:text-xs uppercase tracking-[0.45em] font-medium"
        >
          <span>Design</span>
          <span className="text-neutral-800 font-light">•</span>
          <span>Development</span>
          <span className="text-neutral-800 font-light">•</span>
          <span>Branding</span>
        </motion.div>

        {/* High-End Gradient Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-neutral-100 to-neutral-500"
        >
          Coming Soon
        </motion.h1>

        {/* Pulse Indicator */}
        <motion.p
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mt-4 text-sm md:text-base text-orange-400 font-medium tracking-widest uppercase text-shadow-[0_0_15px_rgba(249,115,22,0.3)]"
        >
          Forging Next-Gen Interfaces
        </motion.p>

        {/* Agency Manifest / Vision Statement */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1.0 }}
          className="mt-6 max-w-xl text-neutral-400 text-sm md:text-base leading-relaxed font-light px-2"
        >
          We engineer high-fidelity digital products for forward-thinking founders. 
          Merging premium aesthetics with brutal architectural scalability.
        </motion.p>
      </div>

      {/* 4. Minimalist Navigation / Action Footer */}
      <motion.div
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="relative z-10 flex gap-10 text-xs text-neutral-500 font-medium tracking-widest uppercase"
      >
        <a
          href="https://github.com/TheBuildGirl"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-all duration-300 hover:text-orange-400 hover:tracking-[0.15em] transform"
        >
          GitHub
        </a>

        <a
          href="#"
          className="transition-all duration-300 hover:text-orange-400 hover:tracking-[0.15em] transform"
        >
          LinkedIn
        </a>

        {/* Updated mailto reference */}
        <a
          href="mailto:thebuildgirl@gmail.com"
          className="transition-all duration-300 hover:text-orange-400 hover:tracking-[0.15em] transform"
        >
          Contact
        </a>
      </motion.div>
    </main>
  );
}