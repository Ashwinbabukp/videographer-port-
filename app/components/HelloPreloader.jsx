/* eslint-disable */
"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Easily customize greetings here
export const HELLO_LANGUAGES = [
  { text: "hello", code: "EN" },
  { text: "bonjour", code: "FR" },
  { text: "नमस्ते", code: "HI" },
];

function splitGraphemes(str) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(seg.segment(str), (s) => s.segment);
  }
  return Array.from(str);
}

export default function HelloPreloader({
  greetings = HELLO_LANGUAGES,
  intervalMs = 560,
}) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  // Lock body scroll while the preloader is active
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!done) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow || "";
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [done]);

  // Cycle smoothly through English, French, and Hindi, then exit
  useEffect(() => {
    if (done) return;
    const isLast = index === greetings.length - 1;
    const delay = isLast ? 640 : intervalMs;

    const timer = setTimeout(() => {
      if (isLast) {
        setDone(true);
      } else {
        setIndex((prev) => prev + 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [index, done, greetings.length, intervalMs]);

  const current = greetings[index] || greetings[0];
  const graphemes = useMemo(
    () => splitGraphemes(current.text),
    [current.text]
  );

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="hello-preloader"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: "-100%",
            transition: {
              duration: 0.7,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backgroundColor: "#000000",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            userSelect: "none",
            overflow: "hidden",
          }}
          aria-label="Loading portfolio"
        >
          {/* Subtle Ambient Radial Glow */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              width: "420px",
              height: "240px",
              borderRadius: "9999px",
              background:
                "radial-gradient(circle, rgba(180, 244, 53, 0.08) 0%, transparent 70%)",
              filter: "blur(60px)",
              pointerEvents: "none",
            }}
          />

          {/* Center Kinetic Greeting */}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "16px",
              width: "100%",
              textAlign: "center",
            }}
          >
            {/* Staggered Grapheme Reveal + End-Side Green Sparkle Star */}
            <div style={{ minHeight: "88px", display: "flex", alignItems: "center" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.text}-${index}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{
                    opacity: 0,
                    y: -14,
                    filter: "blur(6px)",
                    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFFFF",
                    fontFamily:
                      'var(--body, "Hanken Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif)',
                    fontSize: "clamp(40px, 6.8vw, 78px)",
                    fontWeight: 400,
                    lineHeight: 1.1,
                    letterSpacing: "-0.035em",
                  }}
                >
                  {graphemes.map((char, i) => (
                    <motion.span
                      key={`${char}-${i}`}
                      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.28,
                        delay: i * 0.028,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        display: "inline-block",
                        whiteSpace: char === " " ? "pre" : "normal",
                      }}
                    >
                      {char}
                    </motion.span>
                  ))}

                  {/* Minimal Gen-Z Neon Green Sparkle Star at End Side */}
                  <motion.span
                    initial={{ rotate: 0, scale: 0.6, opacity: 0 }}
                    animate={{ rotate: 90, scale: 1, opacity: 1 }}
                    transition={{
                      duration: 0.35,
                      delay: graphemes.length * 0.028,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    aria-hidden="true"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginLeft: "10px",
                      alignSelf: "flex-start",
                      marginTop: "0.1em",
                      color: "#B4F435",
                      filter: "drop-shadow(0 0 10px rgba(180, 244, 53, 0.65))",
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z" />
                    </svg>
                  </motion.span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Minimal Expanding Capsule Step Dots */}
            <div
              aria-hidden="true"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                marginTop: "4px",
              }}
            >
              {greetings.map((g, i) => {
                const isActive = i === index;
                return (
                  <motion.span
                    key={g.code}
                    animate={{
                      width: isActive ? 22 : 6,
                      backgroundColor: isActive
                        ? "#B4F435"
                        : "rgba(255, 255, 255, 0.22)",
                    }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      height: "6px",
                      borderRadius: "9999px",
                      display: "inline-block",
                    }}
                  />
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
