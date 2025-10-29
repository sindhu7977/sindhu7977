"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, BarChart3, Lightbulb } from "lucide-react";

const steps = [
  {
    icon: Link,
    title: "Paste Competitor URLs",
    description: "Add up to 3 YouTube channel URLs from your niche. Our AI does the rest.",
    color: "magenta",
  },
  {
    icon: BarChart3,
    title: "We Analyze Top Videos",
    description: "We scan their most successful videos for patterns, power words, and engagement metrics.",
    color: "lime",
  },
  {
    icon: Lightbulb,
    title: "Get Data-Backed Ideas",
    description: "Receive actionable content ideas, thumbnail insights, and title suggestions that work.",
    color: "magenta",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to unlock your competitive advantage
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="p-8 h-full border-2 border-black hover:shadow-xl transition-shadow">
                  <Badge
                    className="mb-6 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold"
                    style={{
                      backgroundColor:
                        step.color === "lime"
                          ? "var(--lime)"
                          : "var(--magenta)",
                      color: step.color === "lime" ? "var(--black)" : "var(--white)",
                    }}
                  >
                    {index + 1}
                  </Badge>

                  <div
                    className="mb-6 inline-flex p-4 rounded-2xl"
                    style={{
                      backgroundColor:
                        step.color === "lime"
                          ? "color-mix(in srgb, var(--lime) 30%, #ffffff)"
                          : "color-mix(in srgb, var(--magenta) 30%, #ffffff)",
                    }}
                  >
                    <Icon className="w-8 h-8" />
                  </div>

                  <h3 className="mb-4">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
