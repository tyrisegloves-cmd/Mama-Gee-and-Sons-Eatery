"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pathname = usePathname();
  const isAccountPage = pathname === "/account" || pathname.startsWith("/account/");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const dismiss = () => {
      document.body.style.overflow = previousOverflow;
      setVisible(false);
      window.dispatchEvent(new Event("mamagee:splash-complete"));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dismiss();
      return () => { document.body.style.overflow = previousOverflow; };
    }

    document.body.style.overflow = "hidden";
    if (isAccountPage) {
      const timer = window.setTimeout(dismiss, 750);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = previousOverflow;
      };
    }

    const video = videoRef.current;
    if (!video) {
      dismiss();
      return () => { document.body.style.overflow = previousOverflow; };
    }

    const onEnded = () => dismiss();
    const onError = () => dismiss();
    video.addEventListener("ended", onEnded);
    video.addEventListener("error", onError);
    video.play().catch(dismiss);

    return () => {
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("error", onError);
      document.body.style.overflow = previousOverflow;
    };
  }, [isAccountPage]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label={isAccountPage ? "Loading your account" : "Mama Gee and Sons Eatery introduction"}
      className="fixed inset-0 z-[100] flex h-screen w-screen items-center justify-center overflow-hidden bg-white [height:100dvh]"
    >
      {isAccountPage ? (
        <div className="flex flex-col items-center gap-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 12 }}
            animate={{ opacity: 1, scale: [1, 1.05, 1], y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative size-24 overflow-hidden rounded-full ring-4 ring-[#FFB300]/70 shadow-[0_10px_35px_rgba(245,124,0,.2)]"
          >
            <Image src="/images/logo-circle.png" alt="Mama Gee and Sons Eatery" fill sizes="96px" className="object-cover" priority />
          </motion.div>
          <p className="text-[10px] font-bold uppercase tracking-[.28em] text-[#9B5A0A]">Loading your account</p>
          <div className="h-1 w-28 overflow-hidden rounded-full bg-[#F4E8D1]"><motion.div className="h-full w-1/2 rounded-full bg-[#F57C00]" animate={{ x: ["-100%", "200%"] }} transition={{ duration: 0.7, ease: "easeInOut", repeat: Infinity }} /></div>
        </div>
      ) : <video
        ref={videoRef}
        className="block h-[72vh] w-[72vw] max-h-[72dvh] max-w-[72vw] object-contain sm:h-[76vh] sm:w-[76vw] sm:max-h-[76dvh] sm:max-w-[76vw]"
        src="/videos/mama-gee-splash.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-label="Mama Gee and Sons Eatery delivery animation"
      />}
    </div>
  );
}
