"use client";

import { Button } from "@/components/ui/button";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Spotlight } from "@/components/ui/spotlight";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const HOW_IT_WORKS = [
  { title: "Create Event", desc: "Set up your event page, tiers, and schedule in minutes.", icon: "🎤" },
  { title: "Sell Tickets", desc: "Accept bookings instantly with live capacity tracking.", icon: "🎟" },
  { title: "Scan QR", desc: "Verify attendee entry on-site in under a second.", icon: "📱" },
];

export default function Home() {
  return (
    <ParticlesProvider init={loadSlim}>
      <div className="relative overflow-hidden text-white">
        {/* Aceternity Spotlight + Grid Backdrop */}
        <Spotlight className="-top-40 left-0 md:left-48 md:-top-20" fill="#a855f7" />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(168,85,247,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(168,85,247,0.07)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_65%_50%_at_50%_10%,#000_60%,transparent_100%)]"
          aria-hidden="true"
        />

        {/* PARTICLES */}
        <Particles
          id="tsparticles"
          options={{
            particles: {
              number: { value: 45 },
              size: { value: 2.2 },
              move: { speed: 0.45 },
              opacity: { value: 0.25 },
              color: { value: "#a855f7" },
            },
          }}
          className="absolute inset-0 -z-10"
        />

        {/* BACKGROUND */}
        <div className="absolute inset-0 -z-20 bg-linear-to-br from-black via-[#0B0B0F] to-[#111827]" />

        {/* HERO */}
        <section className="relative z-10 pt-20 pb-14 text-center">
          <div className="max-w-3xl mx-auto px-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-medium text-purple-200">
              Eventra<span className="text-pink-400">.</span> Live Ticketing &amp; QR Check-In
            </span>

            <div className="mt-5">
              <AnimatedText />
            </div>

            <h1 className="text-6xl sm:text-7xl md:text-8xl font-extrabold mt-2 leading-[0.95]">
              <span className="bg-linear-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Effortlessly.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 mt-6 max-w-xl mx-auto">
              Manage events, sell tickets, and verify entry with QR — all in one seamless platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <Link href="/create-event">
                <HoverBorderGradient className="px-9 py-3.5 text-lg">
                  Create Event
                </HoverBorderGradient>
              </Link>

              <Link href="/explore">
                <Button
                  variant="outline"
                  className="px-9 py-6 text-lg border-white/20 bg-white/5 hover:bg-white/10 text-white rounded-xl"
                >
                  Explore
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-5 mt-6 text-sm text-gray-400">
              <span>🎟 10K+ Tickets</span>
              <span>⚡ Instant QR Entry</span>
              <span>⭐ 500+ Events</span>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS with Aceternity HoverEffect */}
        <section className="relative z-10 py-14">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-8">How it works</h2>
            <HoverEffect items={HOW_IT_WORKS} layoutGroupId="eventra-how-it-works" />
          </div>
        </section>

        {/* FEATURES */}
        <section className="relative z-10 py-14">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Built for modern event organizers
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "⚡ QR-based check-in system",
                  "📊 Real-time attendee tracking",
                  "🎟 Seamless ticket booking",
                  "🔗 Shareable event pages",
                ].map((feat) => (
                  <CardSpotlight key={feat} radius={160} className="p-4 rounded-xl text-sm text-gray-200 font-medium">
                    {feat}
                  </CardSpotlight>
                ))}
              </div>
            </div>

            <motion.div whileHover={{ scale: 1.02 }} className="relative">
              <div className="absolute inset-0 bg-linear-to-r from-purple-500/25 to-pink-500/25 blur-[80px] rounded-full" />
              <img
                src="/hero.png"
                alt="Event dashboard preview"
                className="relative rounded-2xl shadow-2xl border border-white/10"
              />
            </motion.div>
          </div>
        </section>

        {/* STATS with Aceternity CardSpotlight */}
        <section className="relative z-10 py-12 px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "500+", label: "Events" },
              { value: "10K+", label: "Tickets Sold" },
              { value: "99%", label: "Success Rate" },
              { value: "24/7", label: "Support" },
            ].map((stat) => (
              <CardSpotlight key={stat.label} radius={150} className="p-5 text-center">
                <h3 className="text-3xl font-bold bg-linear-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                  {stat.value}
                </h3>
                <p className="text-gray-400 text-xs mt-1 uppercase tracking-wider">{stat.label}</p>
              </CardSpotlight>
            ))}
          </div>
        </section>

        {/* CTA Banner with Aceternity BackgroundBeams */}
        <section className="relative z-10 py-14 px-6">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b12]/90 px-6 py-14 text-center shadow-2xl">
            <BackgroundBeams className="opacity-75" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Launch your next event today</h2>
              <p className="text-gray-300 mb-7 max-w-md mx-auto">
                Start selling tickets in minutes — no complex setup required.
              </p>
              <Link href="/create-event">
                <HoverBorderGradient className="px-10 py-4 text-lg">Get Started</HoverBorderGradient>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </ParticlesProvider>
  );
}
