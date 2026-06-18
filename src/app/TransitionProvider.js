"use client";
import gsap from "gsap";
import { TransitionRouter } from "next-transition-router";
import { useEffect } from "react";

export function TransitionProvider({ children }) {
  useEffect(() => {
    gsap.set(".page-wrapper", { autoAlpha: 1 });
  }, []);
  return (
    <TransitionRouter
      // auto
      leave={(next) => {
        const t = gsap.to(".page-wrapper", {
          autoAlpha: 0,
          x: -200,
          ease: "power2.inOut",
          onComplete: next,
        });
        return () => t.revert();
      }}
      enter={(next) => {
        const tl = gsap.timeline({
          onComplete: next,
        })
        .fromTo(".page-wrapper", {
          autoAlpha: 0,
        },{
          autoAlpha: 1,
          ease: "power2.inOut",
        })
        .from(".page-wrapper", {
          x: 200,
          ease: "power2.inOut",
        }, "<");
        return () => tl.revert();
      }}
    >
      {children}
    </TransitionRouter>
  );
}