'use client'
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Scroll = ({ text }: { text: string }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -800]);

  return (
    <div
      ref={containerRef}
      className="overflow-hidden py-1 md:py-2 font-light"
    >
      <motion.div
        style={{ x }}
        className="flex justify-around items-center text-sm md:text-xl"
      >
        <span className="flex shrink-0 space-x-1 items-center">{text}</span>
        <span className="flex shrink-0 space-x-1 items-center">{text}</span>
        <span className="flex shrink-0 space-x-1 items-center">{text}</span>
        <span className="flex shrink-0 space-x-1 items-center">{text}</span>
      </motion.div>
    </div>
  );
};

export default Scroll;
