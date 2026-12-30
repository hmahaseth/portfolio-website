"use client";
import React, { useState } from "react";

const handshakeCss = `
.hs-ring{position:absolute;inset:0;border-radius:9999px;border:1px solid #00bcd4;opacity:0;animation:hs-ring 4s ease-out infinite}
.hs-svg{animation:hs-shake 4s ease-in-out infinite}
.hs-svg path{stroke-dasharray:1;animation:hs-draw 4s ease-in-out infinite}
@keyframes hs-draw{0%{stroke-dashoffset:1;opacity:0}5%{opacity:1}35%,90%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
@keyframes hs-shake{0%,40%,76%,100%{transform:none}46%,58%,70%{transform:translateY(-6px) rotate(-10deg)}52%,64%{transform:translateY(5px) rotate(8deg)}}
@keyframes hs-ring{0%,45%{opacity:0;transform:scale(1)}50%{opacity:.8}80%,100%{opacity:0;transform:scale(1.6)}}
@media (prefers-reduced-motion:reduce){.hs-svg,.hs-svg path{animation:none;stroke-dasharray:none}.hs-ring{display:none}}
`;

const inputClass =
  "w-full p-3.5 bg-white/[0.02] border border-white/10 rounded-xl text-white placeholder-zinc-500 font-sans text-sm tracking-wide transition-all duration-300 focus:outline-none focus:bg-white/[0.04] focus:border-white/30 focus:shadow-[0_0_20px_rgba(255,255,255,0.05)]";

const labelClass =
  "block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 font-sans";

const ContactSection = ({ onGlobalSubmit }) => {
  const [loading, setLoading] = useState(false);
  const [shakes, setShakes] = useState(0); // changing this replays the handshake

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/contact@himanshumahaseth.com.np",
        { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) }
      );
      const data = await response.json();

      if (response.ok && String(data.success) === "true") {
        form.reset();
        setShakes((n) => n + 1);
        // Let the handshake play before switching screens
        if (onGlobalSubmit) setTimeout(onGlobalSubmit, 1800);
      } else {
        alert("There was an issue with your submission. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contacts"
      className="grid grid-cols-1 md:grid-cols-12 gap-10 my-12 py-16 px-4 sm:px-6 md:px-12 items-center max-w-screen-2xl mx-auto"
    >
      <style>{handshakeCss}</style>

      {/* Left Column: Context Text Block */}
      <div className="md:col-span-5 flex flex-col justify-center text-center md:text-left">
        {/* Handshake draws itself, shakes, then repeats */}
        <div data-aos="zoom-in" className="mb-6 flex justify-center md:justify-start">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl">
            <span className="hs-ring" />
            <svg
              key={shakes}
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="hs-svg h-14 w-14 text-white"
            >
              <path pathLength="1" d="m11 17 2 2a1 1 0 1 0 3-3" />
              <path pathLength="1" d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
              <path pathLength="1" d="m21 3 1 11h-2" />
              <path pathLength="1" d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
              <path pathLength="1" d="M3 4h8" />
            </svg>
          </div>
        </div>

        <h5
          data-aos="zoom-out-right"
          className="text-white mb-4 text-3xl sm:text-4xl font-black tracking-tighter uppercase font-mono"
        >
          Let's Connect
        </h5>
        <p
          data-aos="zoom-out-right"
          className="text-zinc-400 text-sm sm:text-base leading-relaxed tracking-wide font-sans max-w-md mx-auto md:mx-0 text-justify"
        >
          I'm currently looking for new opportunities. Feel free to reach
          out to me! Whether you have a question, want to discuss a new web project,
          or need high-end photography media production, my inbox is always open.
        </p>
      </div>

      {/* Right Column: Premium iOS Glass Form Card */}
      <div className="md:col-span-7 flex justify-center items-center w-full">
        <form
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="1000"
          onSubmit={handleSubmit}
          className="w-full bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] p-6 sm:p-10 rounded-3xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)] group transition-all duration-300 hover:border-white/[0.15]"
        >
          <input type="hidden" name="_captcha" value="false" />

          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 font-mono tracking-tight uppercase">
            Contact Me
          </h2>

          <div className="mb-5">
            <label htmlFor="name" className={labelClass}>Name</label>
            <input id="name" type="text" name="name" required className={inputClass} placeholder="Your Name" />
          </div>

          <div className="mb-5">
            <label htmlFor="email" className={labelClass}>Email Address</label>
            <input id="email" type="email" name="email" required className={inputClass} placeholder="name@example.com" />
          </div>

          <div className="mb-6">
            <label htmlFor="message" className={labelClass}>Message</label>
            <textarea id="message" name="message" required rows="4" className={`${inputClass} resize-none`} placeholder="Tell me about your project..." />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 px-6 rounded-xl bg-gradient-to-b from-white via-zinc-200 to-zinc-400 hover:from-zinc-100 hover:to-zinc-300 text-black font-bold text-sm tracking-wide uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.15)] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;