"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--magenta)]">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: "var(--lime)" }}
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-48 h-48 bg-white rounded-full opacity-20 blur-3xl"
          animate={{
            y: [0, -40, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <Badge
              className="mb-6 border-0 text-sm px-4 py-2"
              style={{
                backgroundColor: "var(--black)",
                color: "var(--lime)",
              }}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              AI-Powered Analysis
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Paste 3 YouTube channels.{" "}
              <span style={{ color: "var(--lime)" }}>Steal what works.</span>{" "}
              Grow faster.
            </h1>

            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl">
              Get data-driven insights from your competitors. Discover what makes videos go viral.
              Create content that actually works.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="rounded-full text-lg px-8 h-14 font-bold"
                style={{
                  backgroundColor: "var(--lime)",
                  color: "var(--black)",
                }}
              >
                Try It Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white rounded-full text-lg px-8 h-14 font-bold hover:bg-white hover:text-[var(--magenta)]"
              >
                <Play className="w-5 h-5 mr-2" />
                View Demo
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-black">
              <div className="bg-black px-4 py-3 flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-16 h-16 rounded-lg"
                    style={{
                      background: "linear-gradient(135deg, var(--magenta), var(--lime))",
                    }}
                  ></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Badge
                      style={{
                        backgroundColor: "var(--lime)",
                        color: "var(--black)",
                      }}
                    >
                      Power Words
                    </Badge>
                    <Badge
                      style={{
                        backgroundColor: "var(--magenta)",
                        color: "var(--white)",
                      }}
                    >
                      Top Performer
                    </Badge>
                  </div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                  <div className="h-3 bg-gray-100 rounded w-5/6"></div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div
                    className="rounded-lg p-3"
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--lime) 30%, #ffffff)",
                    }}
                  >
                    <div className="text-2xl font-bold text-black">2.5M</div>
                    <div className="text-xs text-black/70">Views</div>
                  </div>
                  <div
                    className="rounded-lg p-3"
                    style={{
                      backgroundColor: "color-mix(in srgb, var(--magenta) 30%, #ffffff)",
                    }}
                  >
                    <div className="text-2xl font-bold text-black">89%</div>
                    <div className="text-xs text-black/70">Sentiment</div>
                  </div>
                  <div className="bg-gray-200 rounded-lg p-3">
                    <div className="text-2xl font-bold text-black">4.2K</div>
                    <div className="text-xs text-black/70">Comments</div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              className="absolute -top-8 -right-8 rounded-2xl p-4 shadow-lg border-2 border-black"
              style={{
                backgroundColor: "var(--lime)",
              }}
              animate={{
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="text-sm font-bold text-black">Power Words</div>
              <div className="text-xs text-black/70">Auto-detected</div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-lg border-2 border-black"
              animate={{
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="text-sm font-bold text-black">AI Analysis</div>
              <div className="text-xs text-black/70">Ready in 30s</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
