"use client"
import { useState, useEffect } from "react";
import { useReducedMotion } from "framer-motion";

const LoopText = ({ text, speed = 100, delay = 1400 }: {
  text: string,
  speed?: number,
  delay?: number
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayedText(text);
      return;
    }

    let timeoutDuration = speed;
    if (!isDeleting && index === text.length) {
      timeoutDuration = delay;
    } else if (isDeleting && index === 0) {
      timeoutDuration = 350;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          setIndex(index + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (index > 0) {
          setDisplayedText(text.slice(0, index - 1));
          setIndex(index - 1);
        } else {
          setIsDeleting(false);
        }
      }
    }, timeoutDuration);

    return () => clearTimeout(timer);
  }, [index, isDeleting, text, speed, delay, shouldReduceMotion]);

  return (
    <p aria-label={text} className="inline-flex items-center min-h-[1.25em]">
      <span aria-hidden="true">{shouldReduceMotion ? text : displayedText}</span>
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[0.95em] bg-accent-orange ml-1 animate-pulse"
        />
      )}
    </p>
  );
};

export default LoopText;