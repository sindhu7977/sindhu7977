"use client";

import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const topVideos = [
  {
    title: "We tried MrBeast's storytelling formula",
    views: "2.5M views",
    powerWords: ["INSANE", "SECRET", "RESULTS"],
  },
  {
    title: "The thumbnail trick that tripled our CTR",
    views: "1.8M views",
    powerWords: ["TRICK", "TRIPLED", "CTR"],
  },
  {
    title: "We studied 100 viral shorts so you don't have to",
    views: "980K views",
    powerWords: ["STUDIED", "VIRAL", "YOU"],
  },
];

const videoIdeas = [
  {
    idea: "The AI Script Matrix: How to beat YouTube burnout",
    tags: ["AI", "SCRIPT", "MATRIX"],
    emotion: "Excitement",
  },
  {
    idea: "We tested every viral hook so you don't waste hours",
    tags: ["HOOKS", "VIRAL", "EFFICIENCY"],
    emotion: "Curiosity",
  },
];

const metrics = [
  { label: "Avg. View Velocity", value: "152%", trend: "+34%" },
  { label: "Retention Spike", value: "61s", trend: "+12s" },
  { label: "Thumbnail Sentiment", value: "Positive", trend: "92%" },
];

export default function SampleOutput() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className="mb-4">See The Insights Before You Sign Up</h2>
            <p className="text-xl text-muted-foreground">
              Explore a sample dashboard packed with title power words, thumbnail callouts,
              and AI-generated ideas ready to publish.
            </p>
          </motion.div>

          <Link
            href="/demo"
            className="inline-flex items-center justify-center rounded-full border-2 border-black px-6 py-3 font-semibold hover:bg-black hover:text-white transition-colors"
          >
            Launch Interactive Demo
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid lg:grid-cols-[1.2fr_1fr] gap-10"
        >
          <div className="border-2 border-black rounded-3xl p-6 backdrop-blur bg-white/80 shadow-[0_12px_0_0_rgba(23,23,23,0.08)]">
            <Tabs defaultValue="videos" className="space-y-6">
              <TabsList className="grid grid-cols-3 bg-[#1717170a] rounded-full p-1">
                <TabsTrigger value="videos" className="rounded-full">
                  Top Videos
                </TabsTrigger>
                <TabsTrigger value="ideas" className="rounded-full">
                  AI Ideas
                </TabsTrigger>
                <TabsTrigger value="tags" className="rounded-full">
                  Tags
                </TabsTrigger>
              </TabsList>

              <TabsContent value="videos" className="space-y-4">
                {topVideos.map((video) => (
                  <div
                    key={video.title}
                    className="border border-black/10 rounded-2xl p-5 hover:border-black/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="text-lg font-semibold leading-tight text-black">
                        {video.title}
                      </h3>
                      <span className="text-sm font-medium text-black/60">
                        {video.views}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {video.powerWords.map((word) => (
                        <Badge
                          key={word}
                          style={{
                            backgroundColor: "color-mix(in srgb, var(--lime) 40%, #ffffff)",
                            color: "var(--black)",
                          }}
                          className="rounded-full"
                        >
                          #{word}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="ideas" className="space-y-4">
                {videoIdeas.map((idea) => (
                  <div
                    key={idea.idea}
                    className="border border-black/10 rounded-2xl p-5 bg-[color-mix(in_srgb,_var(--magenta)_8%,_#ffffff)]"
                  >
                    <h3 className="text-lg font-semibold leading-tight text-black mb-2">
                      {idea.idea}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {idea.tags.map((tag) => (
                        <Badge
                          key={tag}
                          style={{
                            backgroundColor: "var(--magenta)",
                            color: "var(--white)",
                          }}
                          className="rounded-full"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm font-medium text-black/70">
                      Emotion target: {idea.emotion}
                    </p>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="tags">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {["Power Words", "Clicks", "Emotion", "Retention", "CTR", "Title Hooks", "Video Length", "Chapters", "Calls to Action"].map((tag) => (
                    <Badge
                      key={tag}
                      className="rounded-full px-4 py-2 text-sm"
                      style={{
                        backgroundColor: "color-mix(in srgb, var(--lime) 30%, #ffffff)",
                        color: "var(--black)",
                      }}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="border-2 border-black rounded-3xl p-6 bg-[color-mix(in_srgb,_var(--black)_6%,_#ffffff)] flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-black">Momentum Metrics</h3>
              <p className="text-sm text-black/70">
                Real-time signals that show which competitor content is starting to trend.
              </p>

              <div className="space-y-3">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 bg-white/80 border border-black/10"
                  >
                    <div>
                      <div className="text-sm font-medium text-black/60">
                        {metric.label}
                      </div>
                      <div className="text-2xl font-bold text-black">
                        {metric.value}
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[var(--magenta)]">
                      {metric.trend}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-black text-white p-6">
              <h4 className="text-lg font-semibold mb-2">Creator Checklist</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>• Drop in your competitors. We map their audience graph.</li>
                <li>• Snag their winning topics, hooks, and thumbnails.</li>
                <li>• Ship your next hit with confidence.</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
