"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

const navLinks = [
  { id: "about", title: "About", path: "/#about" },
  { id: "projects", title: "Projects", path: "/#projects" },
  { id: "contacts", title: "Contacts", path: "/#contacts" },
  { id: "studio", title: "Studio", path: "/studio" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const listRef = useRef(null);
  const progressRef = useRef(null);

  // Track the section on screen and the scroll progress
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      if (pathname === "/studio") return setActive("studio");

      const sections = navLinks
        .map((link) => document.getElementById(link.id))
        .filter(Boolean)
        .map((el) => ({ id: el.id, top: el.getBoundingClientRect().top }))
        .sort((a, b) => a.top - b.top);

      const atBottom = max > 0 && window.scrollY >= max - 2;
      const passed = sections.filter((s) => atBottom || s.top <= window.innerHeight * 0.4);
      setActive(passed.length ? passed[passed.length - 1].id : null);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Move the highlight behind the active link
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const item = list.querySelector(`[data-id="${active}"]`);
      setPill((prev) =>
        item ? { left: item.offsetLeft, width: item.offsetWidth } : { ...prev, width: 0 }
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);

  const linkClass = (id) =>
    `block rounded-xl px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors duration-300 ${
      active === id ? "text-white" : "text-zinc-400 hover:text-white"
    }`;

  const select = (id) => {
    setActive(id);
    setOpen(false);
  };

  return (
    <nav
      data-aos="fade-down"
      className="fixed left-4 right-4 top-4 z-50 mx-auto max-w-screen-2xl rounded-2xl border border-white/10 bg-black/30 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)] backdrop-blur-xl"
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <Link href="https://himanshumahaseth.com.np" className="transition-transform hover:scale-105 active:scale-95">
          <Image src="/images/hm.png" alt="HM Logo" width={55} height={55} priority className="rounded-xl" />
        </Link>

        <ul ref={listRef} className="relative hidden items-center gap-2 md:flex">
          <li
            aria-hidden="true"
            className="absolute inset-y-0 rounded-xl border border-white/10 bg-white/10 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none"
            style={{ left: pill.left, width: pill.width, opacity: pill.width ? 1 : 0 }}
          />
          {navLinks.map((link) => (
            <li key={link.id} data-id={link.id} className="relative">
              <Link
                href={link.path}
                onClick={() => select(link.id)}
                aria-current={active === link.id ? "true" : undefined}
                className={linkClass(link.id)}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-zinc-300 active:scale-95 md:hidden"
        >
          {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu slides open */}
      <div
        className={`grid transition-all duration-300 md:hidden ${
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="overflow-hidden px-4">
          {navLinks.map((link) => (
            <li key={link.id} className="last:mb-3">
              <Link
                href={link.path}
                onClick={() => select(link.id)}
                className={`${linkClass(link.id)} ${active === link.id ? "bg-white/10" : ""}`}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Scroll progress line */}
      <div className="absolute inset-x-4 bottom-0 h-px overflow-hidden">
        <div ref={progressRef} className="h-full origin-left bg-[#00bcd4]" style={{ transform: "scaleX(0)" }} />
      </div>
    </nav>
  );
};

export default Navbar;