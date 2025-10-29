"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

const demoVideos = [
  {
    title: "Why this title beat the algorithm",
    retention: "73%",
    comments: "1.2K",
    hook: "The first 5 seconds is a cliffhanger reveal.",
  },
  {
    title: "We made a thumbnail that stops the scroll",
    retention: "68%",
    comments: "980",
    hook: "Use faces + contrast to spike curiosity.",
  },
];

const ideaPrompts = [
  {
    idea: "The One Template MrBeast Uses Without You Noticing",
    blueprint: "Hook → Big promise → Social proof clip → Payoff montage.",
  },
  {
    idea: "We solved creator burnout with this AI workflow",
    blueprint: "Pain → AI reveal → Step-by-step → Hard numbers.",
  },
];

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <Badge
            className="mb-6 border-0 text-sm px-4 py-2"
            style={{
              backgroundColor: "var(--magenta)",
              color: "var(--white)",
            }}
          >
            Live Demo Preview
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Your Competitive Advantage Dashboard
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-3xl">
            Explore how Creator Outrank surfaces trends, hooks, and insights from any channel. Every block is interactive in the full product.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid lg:grid-cols-[1.2fr_1fr] gap-8"
        >
          <div className="bg-white text-black rounded-3xl border-2 border-white/10 p-6 space-y-6">
            <Tabs defaultValue="videos" className="space-y-4">
              <TabsList className="grid grid-cols-3 bg-black/5 rounded-full p-1">
                <TabsTrigger value="videos" className="rounded-full">
                  Top Videos
                </TabsTrigger>
                <TabsTrigger value="ideas" className="rounded-full">
                  Ideas
                </TabsTrigger>
                <TabsTrigger value="keywords" className="rounded-full">
                  Keywords
                </TabsTrigger>
              </TabsList>

              <TabsContent value="videos" className="space-y-4">
                {demoVideos.map((video) => (
                  <div key={video.title} className="rounded-2xl border border-black/10 p-5 bg-black/5">
                    <h3 className="text-lg font-semibold mb-2">{video.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-black/70">
                      <span>Retention: {video.retention}</span>
                      <span>Comments: {video.comments}</span>
                      <Badge
                        className="rounded-full"
                        style={{ backgroundColor: "var(--lime)", color: "var(--black)" }}
                      >
                        Winning Hook
                      </Badge>
                    </div>
                    <p className="mt-3 text-sm text-black/70">{video.hook}</p>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="ideas" className="space-y-4">
                {ideaPrompts.map((prompt) => (
                  <div key={prompt.idea} className="rounded-2xl border border-black/10 p-5 bg-black/5">
                    <h3 className="text-lg font-semibold mb-3">{prompt.idea}</h3>
                    <p className="text-sm text-black/70">Blueprint: {prompt.blueprint}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["Hook", "Emotion", "Payoff", "CTA"].map((tag) => (
                        <Badge
                          key={tag}
                          className="rounded-full"
                          style={{ backgroundColor: "var(--magenta)", color: "var(--white)" }}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="keywords">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {["Power Words", "High Intent", "Emotion", "Velocity", "Retention", "Replays", "Shorts", "Longform", "Credibility"].map((keyword) => (
                    <Badge
                      key={keyword}
                      className="rounded-full px-4 py-2 text-sm"
                      style={{
                        backgroundColor: "color-mix(in srgb, var(--lime) 35%, #ffffff)",
                        color: "var(--black)",
                      }}
                    >
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="bg-[color-mix(in_srgb,_var(--magenta)_15%,_#000000)] rounded-3xl border border-white/10 p-6 text-white space-y-6">
            <div>
              <h3 className="text-2xl font-semibold mb-2">Momentum Metrics</h3>
              <p className="text-sm text-white/70">
                Track the signals that show which competitor videos are about to take off.
              </p>
            </div>
            <div className="space-y-3">
              {[
                { label: "Retention Spike", value: "+14s" },
                { label: "Click-through power words", value: "7" },
                { label: "Thumbnail sentiment", value: "92% positive" },
              ].map((metric) => (
                <div key={metric.label} className="bg-black/30 border border-white/10 rounded-2xl p-4">
                  <div className="text-sm text-white/60">{metric.label}</div>
                  <div className="text-2xl font-bold">{metric.value}</div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/10 p-5">
              <h4 className="text-lg font-semibold mb-2">Share the wins</h4>
              <p className="text-sm text-white/70">
                Export any view into Google Sheets and sync updates to your team automatically.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-wrap gap-4 items-center justify-between text-white/80">
          <p className="text-sm">
            Want the full experience? Sign up for a 7-day trial and unlock interactive dashboards.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-2 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
          >
            Back to landing
          </Link>
        </div>
      </div>
    </div>
  );
}
