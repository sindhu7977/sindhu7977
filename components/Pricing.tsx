"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try before you commit",
    features: [
      "1 analysis per month",
      "Up to 3 competitor channels",
      "Basic power word extraction",
      "Limited thumbnail insights",
      "Community support",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "For serious creators",
    features: [
      "Unlimited analyses",
      "Up to 10 competitor channels",
      "Advanced power word extraction",
      "Full thumbnail & sentiment analysis",
      "AI-generated content ideas",
      "Export to Google Sheets",
      "Priority email support",
    ],
    cta: "Start Pro Trial",
    popular: true,
  },
  {
    name: "Creator",
    price: "$49",
    period: "per month",
    description: "For teams and agencies",
    features: [
      "Everything in Pro",
      "Unlimited competitor channels",
      "White-label reports",
      "Custom data exports",
      "API access",
      "Team collaboration (5 seats)",
      "Dedicated account manager",
      "Priority support",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="py-20 md:py-32 bg-[var(--light-gray)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Start free, upgrade when you see results. No credit card required.
          </p>

          <div className="inline-flex items-center gap-2 p-1 bg-white border-2 border-black rounded-full">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${
                billingPeriod === "monthly"
                  ? "bg-black text-white"
                  : "text-black hover:bg-black/5"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors ${
                billingPeriod === "yearly"
                  ? "bg-black text-white"
                  : "text-black hover:bg-black/5"
              }`}
            >
              Yearly
              <Badge
                className="ml-2 rounded-full text-xs"
                style={{
                  backgroundColor: "var(--lime)",
                  color: "var(--black)",
                }}
              >
                Save 20%
              </Badge>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card
                className={`p-8 h-full border-2 ${
                  plan.popular
                    ? "border-black shadow-2xl scale-105"
                    : "border-black"
                } hover:shadow-xl transition-all relative`}
                style={{
                  backgroundColor: plan.popular ? "var(--black)" : "var(--white)",
                  color: plan.popular ? "var(--white)" : "var(--black)",
                }}
              >
                {plan.popular && (
                  <Badge
                    className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full"
                    style={{
                      backgroundColor: "var(--lime)",
                      color: "var(--black)",
                    }}
                  >
                    <Sparkles className="w-3 h-3 mr-1" />
                    MOST POPULAR
                  </Badge>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p
                    className="text-sm"
                    style={{ opacity: 0.7 }}
                  >
                    {plan.description}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-sm" style={{ opacity: 0.7 }}>
                      /{plan.period}
                    </span>
                  </div>
                  {billingPeriod === "yearly" && plan.price !== "$0" && (
                    <div className="mt-2 text-sm" style={{ opacity: 0.7 }}>
                      Billed {parseInt(plan.price.slice(1)) * 12 * 0.8}/year
                    </div>
                  )}
                </div>

                <Button
                  className="w-full mb-8 rounded-full h-12 font-semibold"
                  style={{
                    backgroundColor: plan.popular ? "var(--lime)" : "var(--black)",
                    color: plan.popular ? "var(--black)" : "var(--white)",
                  }}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check
                        className="w-5 h-5 flex-shrink-0 mt-0.5"
                        style={{
                          color: plan.popular ? "var(--lime)" : "var(--black)",
                        }}
                      />
                      <span className="text-sm" style={{ opacity: 0.9 }}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            All plans include 14-day money-back guarantee. Cancel anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
