"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";

const thoughts = [
  "Simplicity is the ultimate sophistication in both code and design.",
  "Capturing stories through a lens, engineering experiences with a keyboard.",
  "The best error message is the one that never shows up.",
  "A pixel-perfect website is nothing without lightning-fast performance.",
  "Adventure expands the mind, building web apps exercises it."
];

const iconClass =
  "flex items-center justify-center w-11 h-11 text-zinc-400 rounded-xl bg-white/[0.03] border border-white/10 hover:scale-105 active:scale-95 transition-all duration-300 text-xl";

const plainHover =
  "hover:text-white hover:border-white/30 hover:bg-white/[0.08] hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]";

const socials = [
  { label: "GitHub", href: "https://github.com/hmahaseth", icon: "fa-github", hover: plainHover },
  { label: "Twitter", href: "https://x.com/thegr8_himanshu", icon: "fa-twitter", hover: plainHover },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/royal-empire/", icon: "fa-linkedin-in", hover: "hover:text-[#0a66c2] hover:border-[#0a66c2]/40 hover:bg-[#0a66c2]/10 hover:shadow-[0_0_15px_rgba(10,102,194,0.2)]" },
  { label: "Instagram", href: "https://www.instagram.com/himanshumahaseth_/", icon: "fa-instagram", hover: "hover:text-[#e1306c] hover:border-[#e1306c]/40 hover:bg-[#e1306c]/10 hover:shadow-[0_0_15px_rgba(225,48,108,0.2)]" },
  { label: "Facebook", href: "https://www.facebook.com/himanshumahaseth8", icon: "fa-facebook-f", hover: "hover:text-[#1877f2] hover:border-[#1877f2]/40 hover:bg-[#1877f2]/10 hover:shadow-[0_0_15px_rgba(24,119,242,0.2)]" },
];

const css = `
.ft-line{background:linear-gradient(90deg,transparent,#00bcd4,transparent) no-repeat;background-size:35% 100%;animation:ft-sweep 4s linear infinite}
.ft-name{position:relative;font-weight:700;background:linear-gradient(90deg,#fff,#71717a,#fff);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:ft-shine 3s linear infinite}
.ft-name::after{content:"";position:absolute;left:0;right:0;bottom:-3px;height:1px;background:#fff;transform:scaleX(0);transform-origin:left;transition:transform .4s}
.ft-name:hover::after,.ft-name:focus-visible::after{transform:scaleX(1)}
.ft-icon:hover i{animation:ft-wiggle .5s ease-in-out}
@keyframes ft-sweep{from{background-position:-60% 0}to{background-position:160% 0}}
@keyframes ft-shine{to{background-position:-200% center}}
@keyframes ft-wiggle{25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
@media (prefers-reduced-motion:reduce){.ft-line,.ft-name,.ft-icon:hover i{animation:none}}
`;

const Footer = () => {
  const [thoughtIndex, setThoughtIndex] = useState(0);
  const [showAlert, setShowAlert] = useState(true);

  // Automatically cycle through random thoughts every 10 seconds
  useEffect(() => {
    const thoughtInterval = setInterval(() => {
      setThoughtIndex((prevIndex) => (prevIndex + 1) % thoughts.length);
    }, 10000);
    return () => clearInterval(thoughtInterval);
  }, []);

  // Automatically fade out the notification toast after 5 seconds
  useEffect(() => {
    const alertTimer = setTimeout(() => {
      setShowAlert(false);
    }, 5000);
    return () => clearTimeout(alertTimer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>

      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95, transition: { duration: 0.4 } }}
            className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 z-50 max-w-sm bg-white/[0.04] backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.6)] flex items-center gap-3.5"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#00bcd4]/10 border border-[#00bcd4]/20 text-[#00bcd4] shrink-0">
              <i className="fas fa-chart-line text-xs animate-pulse"></i>
            </div>

            <div className="flex-1 font-sans">
              <p className="text-xs font-bold text-white tracking-wide uppercase">System Optimization</p>
              <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                Welcome to Himanshu's core space. Anonymous interaction insights are active to measure system performance and engineer a better user experience.
              </p>
            </div>

            <button
              onClick={() => setShowAlert(false)}
              aria-label="Close notification"
              className="text-zinc-500 hover:text-white p-1.5 transition-colors rounded-lg hover:bg-white/5 active:scale-95 shrink-0"
            >
              <i className="fas fa-times text-xs"></i>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <footer
        data-aos="fade-up"
        data-aos-anchor-placement="top-bottom"
        className="relative w-full max-w-screen-2xl mx-auto px-6 py-8 mt-12 bg-white/[0.02] backdrop-blur-xl border-t border-white/[0.08] rounded-t-3xl shadow-[0_-15px_40px_-15px_rgba(0,0,0,0.5)] flex flex-col gap-6"
      >
        {/* Light sweeping across the top edge */}
        <div aria-hidden="true" className="ft-line absolute inset-x-6 top-0 h-px" />

        <div className="w-full border-b border-white/[0.04] pb-6 flex flex-col items-center justify-center min-h-[45px] overflow-hidden text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={thoughtIndex}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
              className="text-xs sm:text-sm font-medium tracking-wide italic text-zinc-400 font-sans max-w-2xl px-4"
            >
              "{thoughts[thoughtIndex]}"
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-7xl w-full mx-auto">
          <div className="text-center md:text-left font-sans tracking-wide">
            <p className="text-sm font-semibold text-zinc-300">
              &copy;  {new Date().getFullYear()}  Himanshu Mahaseth. All rights reserved.
            </p>
            <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest font-mono">
              Crafted with Next.js & Tailwind
            </p>
            <p className="text-sm text-zinc-400 mt-3">
              Inquiries:{" "}
              <a href="mailto:contact@himanshumahaseth.com.np" className="break-all text-zinc-200 underline underline-offset-4 transition-colors hover:text-white">
                contact@himanshumahaseth.com.np
              </a>
            </p>
          </div>

          {/* Social icons pop in one by one */}
          <div className="flex items-center justify-center flex-wrap gap-4">
            {socials.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24, scale: 0.6 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 320, damping: 16, delay: i * 0.1 }}
              >
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`ft-icon ${iconClass} ${s.hover}`}
                >
                  <i className={`fab ${s.icon}`}></i>
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="border-t border-white/[0.04] pt-5 text-center text-sm text-zinc-400"
        >
          Crafted by{" "}
          <a href="https://himanshumahaseth.com.np" target="_blank" rel="noopener noreferrer" className="ft-name">
            Himanshu Mahaseth
          </a>
        </motion.p>
      </footer>
    </MotionConfig>
  );
};

export default Footer;