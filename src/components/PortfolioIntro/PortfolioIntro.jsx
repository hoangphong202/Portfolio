
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import styles from "./PortfolioIntro.module.css";

function PortfolioIntro() {
  const [showIntro, setShowIntro] = useState(true);

  const text = "PORTFOLIO";

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 2700);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          className={styles.portfolio_intro}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: {
              duration: 0.65,
              ease: "easeInOut",
            },
          }}
        >
          <div className={styles.portfolio_intro_content}>

            {/* Main title */}
            <div className={styles.portfolio_intro_title}>
              {text.split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 60,
                    filter: "blur(10px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  transition={{
                    delay: 0.35 + index * 0.09,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* Mint line */}
            <motion.div
              className={styles.portfolio_intro_line}
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              transition={{
                delay: 1.1,
                duration: 0.8,
                ease: "easeInOut",
              }}
            />

            {/* Subtitle */}
            <motion.div
              className={styles.portfolio_intro_subtitle}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1.4,
                duration: 0.6,
              }}
            >
              DESIGN <span>·</span> DEVELOPMENT <span>·</span> ART
            </motion.div>

            {/* Loading indicator */}
            <motion.div
              className={styles.portfolio_intro_loading}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <motion.div
                className={styles.portfolio_intro_loading_bar}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 1,
                  ease: "linear",
                }}
              />
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PortfolioIntro;
