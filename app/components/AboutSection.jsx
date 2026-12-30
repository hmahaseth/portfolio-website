"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import TabButton from "./TabButton";

const TABS = {
  skills: [
    { title: "Next.js", image: "/images/Nextjs-Logo-Vector.svg-.png", text: "Building fast, modern websites." },
    { title: "Node.js", icon: "fab fa-node-js", text: "Powering the server side." },
    { title: "Video Editing", icon: "fas fa-video", text: "Turning raw clips into stories." },
    { title: "Graphic Designing", icon: "fas fa-palette", text: "Shaping ideas into visuals." },
  ],
  education: [
    { title: "+2 from CCRC", icon: "fas fa-graduation-cap", text: "Higher secondary studies." },
    { title: "Engineering", icon: "fas fa-university", text: "Currently ongoing." },
  ],
  experience: [
    { title: "Web Development", icon: "fas fa-code", text: "Websites that work on every screen." },
    { title: "Cinematography", icon: "fas fa-film", text: "Light, framing and movement." },
    { title: "Photography", icon: "fas fa-camera", text: "Moments worth keeping." },
    { title: "Videography", icon: "fas fa-video", text: "Capturing events as they happen." },
  ],
};

const face = "absolute inset-0 overflow-hidden rounded-2xl border border-white/10 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [flipped, setFlipped] = useState(false);
  const [open, setOpen] = useState(null);

  const changeTab = (id) => {
    setTab(id);
    setOpen(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="mx-auto w-full max-w-6xl scroll-mt-24 overflow-x-clip px-4 py-8 text-white sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] sm:p-8 md:grid-cols-12">
          {/* Photo: tap to flip */}
          <div data-aos="fade-up" className="flex justify-center md:col-span-5">
            <button
              type="button"
              onClick={() => setFlipped(!flipped)}
              aria-pressed={flipped}
              aria-label="Flip photo card"
              className="aspect-square w-full max-w-[340px] [perspective:1000px]"
            >
              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 80, damping: 14 }}
                className="relative h-full w-full [transform-style:preserve-3d]"
              >
                <span className={face}>
                  <Image src="/images/about.jpg" alt="Portrait of Himanshu" fill sizes="(max-width: 768px) 100vw, 340px" className="object-cover" />
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs motion-safe:animate-bounce">
                    Tap to flip
                  </span>
                </span>
                <span className={`${face} flex flex-col items-center justify-center gap-4 bg-zinc-900 p-6 text-center [transform:rotateY(180deg)]`}>
                  <i className="fas fa-mountain text-4xl" />
                  <span className="text-lg font-bold">Driven by adventure</span>
                  <span className="text-sm text-zinc-400">Always looking for the next story to capture and the next idea to build.</span>
                </span>
              </motion.div>
            </button>
          </div>

          <div className="min-w-0 md:col-span-7">
            <h2 data-aos="fade-up" className="mb-4 font-mono text-3xl font-black uppercase tracking-tighter sm:text-4xl">
              About Me
            </h2>
            <p data-aos="fade-up" className="mb-6 text-sm leading-relaxed text-zinc-400 sm:text-base">
              In the digital realm, I transform ideas into interactive and user-friendly
              websites. With a keen eye for detail and a passion for visual aesthetics,
              I capture life’s most compelling moments and turn them into visual
              stories. My work is deeply influenced by my love for adventure.
            </p>

            <div data-aos="fade-up" className="mb-4 grid grid-cols-3 rounded-xl border border-white/10 bg-white/[0.02] p-1">
              {Object.keys(TABS).map((id) => (
                <TabButton key={id} selectTab={() => changeTab(id)} active={tab === id}>
                  {id}
                </TabButton>
              ))}
            </div>

            {/* Cards deal in one by one; tap one to reveal more */}
            <div className="min-h-[190px]">
              <ul key={tab} className={`relative grid gap-3 ${tab === "education" ? "grid-cols-1" : "grid-cols-1 min-[420px]:grid-cols-2"}`}>
                {tab === "education" && (
                  <motion.span initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.9 }} aria-hidden="true" className="absolute bottom-6 left-7 top-6 w-px origin-top bg-white/40" />
                )}
                {TABS[tab].map((item, i) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, y: 30, rotate: -6 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ type: "spring", delay: i * 0.1 }}
                  >
                    <motion.button data-aos="fade-up"
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setOpen(open === item.title ? null : item.title)}
                      aria-expanded={open === item.title}
                      className="group flex w-full items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition-colors hover:border-white/40"
                    >
                      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 transition-transform duration-500 group-hover:rotate-[360deg]">
                        {item.image ? (
                          <Image src={item.image} alt="" width={20} height={20} className="object-contain invert" />
                        ) : (
                          <i className={`${item.icon} text-sm`} />
                        )}
                      </span>
                      <span className="min-w-0 pt-1">
                        <span className="block text-sm font-semibold">{item.title}</span>
                        {open === item.title && (
                          <motion.span initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mt-1 block text-xs text-zinc-400">
                            {item.text}
                          </motion.span>
                        )}
                      </span>
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default AboutSection;