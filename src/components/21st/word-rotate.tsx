"use client"

import { useEffect, useState } from "react"
import {
  AnimatePresence,
  motion,
  MotionConfig,
  type MotionProps,
} from "motion/react"

import { cn } from "@/lib/utils"

interface WordRotateProps {
  words: string[]
  duration?: number
  motionProps?: MotionProps
  className?: string
}

export function WordRotate({
  words,
  duration = 2500,
  motionProps = {
    initial: { opacity: 0, y: -50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 50 },
    transition: { duration: 0.25, ease: "easeOut" },
  },
  className,
}: WordRotateProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length)
    }, duration)

    // Clean up interval on unmount
    return () => clearInterval(interval)
  }, [words, duration])

  return (
    // Adaptation CJP : <span> au lieu de <div>/<h1> pour rester valide dans un
    // paragraphe (et ne pas créer de titre H1 supplémentaire).
    <span className="inline-block overflow-hidden py-2 align-bottom">
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          <motion.span
            key={words[index]}
            className={cn("inline-block", className)}
            {...motionProps}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </MotionConfig>
    </span>
  )
}
