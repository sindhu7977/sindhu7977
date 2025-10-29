"use client";

import { motion } from "framer-motion";
const testimonials = [
  {
    quote: "Got 3x more views using Outrank insights. It literally told us which hooks to steal.",
    name: "@lenaedits",
    role: "Creator · Productivity",
  },
  {
    quote: "We stopped guessing. Our last 5 videos all hit the explore page thanks to title tweaks.",
    name: "@buildwithjosh",
    role: "YouTube Coach",
  },
  {
    quote: "The sentiment map is wild. We now script with emotions in mind and watch watchtime climb.",
    name: "@kevindigital",
    role: "Agency Partner",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4">Creators Already Winning</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Social proof from the creators who use Outrank to engineer viral content.
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex gap-6 min-w-full sm:grid sm:grid-cols-3 sm:gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-[color-mix(in_srgb,_var(--lime)_15%,_#ffffff)] border-2 border-black rounded-3xl p-8 w-[320px] sm:w-auto flex-shrink-0"
                >
                  <div className="text-lg font-semibold mb-6" style={{ color: "var(--black)" }}>
                    "{testimonial.quote}"
                  </div>
                  <div className="flex items-center gap-4">
                    <div
                      className="h-14 w-14 rounded-full border-2 border-black flex items-center justify-center font-bold text-xl"
                      style={{
                        backgroundColor: index === 0 ? "var(--lime)" : index === 1 ? "var(--magenta)" : "var(--black)",
                        color: index === 0 ? "var(--black)" : "var(--white)",
                      }}
                    >
                      {testimonial.name.charAt(1).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-black">{testimonial.name}</div>
                      <div className="text-sm text-black/60">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
