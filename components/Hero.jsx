"use client";

import { motion } from "framer-motion";
import WaitlistForm from "@/components/WaitlistForm";

const fade = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section className="hero section">
      <div className="container hero-grid">
        <motion.div initial="hidden" animate="visible" variants={fade}>
          <motion.span className="section-label" variants={fade} custom={0.02}>
            Lightweight project tracker for freelancers
          </motion.span>
          <motion.h1 className="hero-title" variants={fade} custom={0.08}>
            All your projects.
            <br />
            <span className="accent">Zero chaos.</span>
          </motion.h1>
          <motion.p className="hero-subtitle" variants={fade} custom={0.14}>
            Trackly gives freelancers one clean place to manage clients,
            deadlines, and deliverables without the bloat of enterprise tools.
          </motion.p>
          <motion.div variants={fade} custom={0.2}>
            <WaitlistForm buttonLabel="Join the Waitlist" source="hero" />
          </motion.div>
          <motion.p className="hero-note" variants={fade} custom={0.26}>
            Clean enough for solo work, structured enough for multiple clients.
          </motion.p>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: "easeOut" }}
        >
          <div className="board-frame">
            <div className="board-topbar">
              <strong>Client Projects</strong>
              <span className="board-pill">3 deadlines this week</span>
            </div>

            <div className="board-columns">
              <div className="board-column">
                <div className="column-head">
                  <span>Incoming</span>
                  <span>2</span>
                </div>
                <div className="board-card">
                  <strong>Website copy refresh</strong>
                  <span>Northpeak Studio</span>
                  <div className="board-chip">Brief received</div>
                </div>
                <div className="board-card">
                  <strong>Q2 content calendar</strong>
                  <span>Brightline Health</span>
                  <div className="board-chip">Needs estimate</div>
                </div>
              </div>

              <div className="board-column">
                <div className="column-head">
                  <span>In Progress</span>
                  <span>3</span>
                </div>
                <div className="board-card">
                  <strong>Landing page design</strong>
                  <span>Oak & Fern</span>
                  <div className="board-chip">Due Thursday</div>
                </div>
                <div className="board-card">
                  <strong>Podcast edit batch</strong>
                  <span>Signal House</span>
                  <div className="board-chip">Awaiting assets</div>
                </div>
              </div>

              <div className="board-column">
                <div className="column-head">
                  <span>Ready to Deliver</span>
                  <span>1</span>
                </div>
                <div className="board-card">
                  <strong>Client onboarding pack</strong>
                  <span>June Creative</span>
                  <div className="board-chip">Final review</div>
                </div>
              </div>
            </div>
          </div>

          <div className="floating-tag">Today: 2 deliverables, 1 follow-up, 0 chaos</div>
        </motion.div>
      </div>
    </section>
  );
}
