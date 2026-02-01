"use client"

import React from "react";
import { motion } from "motion/react";

const Content = () => {
  return (
    <div
      className="[perspective::1000px] [transform-style:preserve-3d] h-screen w-full bg-neutral-800 flex items-center justify-center"
      style={{
        backgroundImage: `radial-gradient(circle at 0.5px 0.5px, rgba(6,182,212,0.2) 0.5px, transparent 0)`,
        backgroundSize: "12px 12px",
        backgroundRepeat: "repeat",
      }}
    >
      <motion.button

      initial={{
        opacity:0
      }}

      animate={{
        opacity:1,
        transition:{duration:4}
      }}

      whileHover={{
        rotateX:20,
        rotateY:20,
        boxShadow:"0px 20px 50px rgba(8,112,184,0.7)",
        // y:-30,
      }}

    //   whileTap={{
    //     y:-300
    //   }}

      style={{
        translateZ: 100
      }}

      transition={{
        duration:0.3,
        ease: "easeInOut"
      }}


        // initial={{
        //   rotate: 0,
        // }}
        // animate={{
        //   rotate: [0,10,0],
        // }}

        // transition={{
        //     duration:0.5,
        //     ease:"easeOut"
        // }}
        className="group text-neutral-500 px-12 py-4 rounded-lg bg-black shadow-[0px_1px_2px_0px_rgba(255,255,255,0.1)_inset,0px_-1px_2px_0px_rgba(255,255,255,0.1)_inset] relative"
      >
        <span className="group-hover:text-cyan-500 transition-colors duration-300">Subscribe</span>
        <span className="absolute inset-x-0 bottom-px bg-linear-to-r from-transparent via-cyan-500 to-transparent h-px mx-auto w-3/4 "></span>
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute inset-x-0 bottom-px bg-linear-to-r from-transparent via-cyan-500 to-transparent h-1 mx-auto w-full blur-sm"></span>
      </motion.button>
    </div>
  );
};

export default Content;
