"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Type, Image, MessageSquare, TrendingUp, Download, Zap } from "lucide-react";

const features = [
  {
    icon: Type,
    title: "Title Power Word Extraction",
    description: "Discover the exact words and phrases that drive clicks in your niche.",
    backgroundColor: "var(--white)",
    textColor: "var(--black)",
  },
  {
    icon: Image,
    title: "AI Thumbnail Analysis",
    description: "Learn what visual elements make thumbnails irresistible to your audience.",
    backgroundColor: "var(--lime)",
    textColor: "var(--black)",
  },
  {
    icon: MessageSquare,
    title: "Comment Sentiment Breakdown",
    description: "Understand viewer emotions and reactions across successful videos.",
    backgroundColor: "var(--magenta)",
    textColor: "var(--white)",
  },
  {
    icon: TrendingUp,
    title: "Top Performing Content Detection",
    description: "Identify patterns in viral content and replicate proven success formulas.",
    backgroundColor: "var(--white)",
    textColor: "var(--black)",
  },
  {
    icon: Download,
    title: "Export to Google Sheets",
    description: "Download all insights and data for deeper analysis and sharing.",
    backgroundColor: "var(--lime)",
    textColor: "var(--black)",
  },
  {
    icon: Zap,
    title: "Instant AI Insights",
    description: "Get comprehensive analysis in under 30 seconds, not hours of manual research.",
    backgroundColor: "var(--magenta)",
    textColor: "var(--white)",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-[var(--light-gray)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Everything You Need to Outrank</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to give you an unfair advantage
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card
                  className="p-8 h-full border-2 border-black hover:shadow-xl hover:scale-105 transition-all"
                  style={{
                    backgroundColor: feature.backgroundColor,
                    color: feature.textColor,
                  }}
                >
                  <div className="mb-6">
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className="mb-4 text-xl font-bold">{feature.title}</h3>
                  <p style={{ opacity: 0.8 }}>
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
