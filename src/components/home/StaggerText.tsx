"use client"
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const DURATION = 0.25;
const STAGGER = 0.025;

const StaggerText = ({ children }: {
  children: string,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <h1 className="-ml-1.5 relative block whitespace-nowrap text-6xl font-black uppercase leading-none sm:text-7xl md:text-8xl lg:text-9xl">
        {children}
      </h1>
    );
  }

  return (
    <motion.h1
      initial="initial"
      whileHover="hovered"
      aria-label={children}
      className="-ml-1.5 relative block overflow-hidden whitespace-nowrap text-6xl font-black uppercase sm:text-7xl md:text-8xl lg:text-9xl"
      style={{
        lineHeight: 1,
      }}
    >
      <div aria-hidden="true">
        {children.split("").map((l, i) => (
          <motion.span
            variants={{
              initial: {
                y: 0,
              },
              hovered: {
                y: "-100%",
              },
            }}
            transition={{
              duration: DURATION,
              ease: "easeInOut",
              delay: STAGGER * i,
            }}
            className="inline-block"
            key={i}
          >
            {l}
          </motion.span>
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0">
        {children.split("").map((l, i) => (
          <motion.span
            variants={{
              initial: {
                y: "100%",
              },
              hovered: {
                y: 0,
              },
            }}
            transition={{
              duration: DURATION,
              ease: "easeInOut",
              delay: STAGGER * i,
            }}
            className="inline-block"
            key={i}
          >
            {l}
          </motion.span>
        ))}
      </div>
    </motion.h1>
  );
};
export default StaggerText;