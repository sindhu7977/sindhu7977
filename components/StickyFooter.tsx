"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

export default function StickyFooter() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > window.innerHeight;
      setIsVisible(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="hidden md:block fixed bottom-8 right-8 z-40"
          >
            <Button
              className="rounded-full shadow-2xl h-16 px-8 text-lg font-bold"
              style={{
                backgroundColor: "var(--lime)",
                color: "var(--black)",
              }}
            >
              Get Insights Now
            </Button>
          </motion.div>

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t-2 border-black"
            style={{
              backgroundColor: "var(--white)",
            }}
          >
            <div className="p-4">
              <Button
                className="w-full rounded-full h-14 text-lg font-bold"
                style={{
                  backgroundColor: "var(--lime)",
                  color: "var(--black)",
                }}
              >
                Get Insights Now
              </Button>
            </div>
          </motion.div>

          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hidden md:block fixed bottom-8 left-8 z-40 bg-black text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-transform"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        </>
      )}
    </AnimatePresence>
  );
}
