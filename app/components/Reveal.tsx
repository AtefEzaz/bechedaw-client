"use client";
import { motion, MotionConfig } from "motion/react";
export default function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return <MotionConfig reducedMotion="user"><motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>{children}</motion.div></MotionConfig>;
}
