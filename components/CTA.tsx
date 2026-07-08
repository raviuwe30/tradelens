"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-28">
      <div
        className="absolute left-1/2 top-1/2 h-[380px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[140px]"
        aria-hidden="true"
      />
      <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />

      <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Your next trade deserves a{" "}
          <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
            better journal.
          </span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed">
          Join thousands of traders building discipline one logged trade at a time. Set up takes
          less than two minutes.
        </p>
        <motion.a
          href="#pricing"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="mt-9 inline-block rounded-full bg-accent px-10 py-4 text-base font-semibold text-white shadow-glow transition-colors hover:bg-accent-light"
        >
          Start Journaling Today
        </motion.a>
      </Reveal>
    </section>
  );
}
