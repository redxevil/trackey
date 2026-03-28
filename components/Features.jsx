"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "✓",
    title: "One view for every client",
    description:
      "See all active work, upcoming deadlines, and deliverables in one clean dashboard instead of piecing context together manually.",
  },
  {
    icon: "◌",
    title: "Minimal by design",
    description:
      "Trackly keeps the interface light and focused so you get clarity without feeling buried in settings and setup.",
  },
  {
    icon: "→",
    title: "Built for real freelance workflows",
    description:
      "Track requests, revisions, and handoffs across copywriting, design, consulting, development, and retainer work.",
  },
];

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <span className="section-label">Features</span>
        <h2 className="section-title">Everything you need to stay organized, nothing you don’t.</h2>
        <p className="section-copy">
          Trackly is intentionally lightweight, with enough structure to keep work
          moving and enough breathing room to stay enjoyable.
        </p>

        <div className="grid-3">
          {features.map((feature, index) => (
            <motion.article
              className="card"
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
            >
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
