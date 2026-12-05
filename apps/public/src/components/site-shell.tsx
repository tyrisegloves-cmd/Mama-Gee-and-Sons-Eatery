"use client";

import { usePathname } from "next/navigation";
import { BackButton } from "@/components/back-button";
import { BackToTop } from "@/components/back-to-top";
import { PageTransition } from "@/components/motion/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/sign-up";

  return (
    <>
      {!isAuthPage && <SiteHeader />}
      {!isAuthPage && <BackButton />}
      <PageTransition>{children}</PageTransition>
      {!isAuthPage && <SiteFooter />}
      {!isAuthPage && <BackToTop />}
    </>
  );
}
