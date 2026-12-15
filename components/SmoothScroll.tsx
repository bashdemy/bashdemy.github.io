"use client";

import { useEffect } from "react";

function hasScrollableAncestor(target: EventTarget | null, deltaY: number) {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable =
      (overflowY === "auto" || overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight + 1;

    if (isScrollable) {
      const canScrollDown =
        deltaY > 0 &&
        node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && node.scrollTop > 1;
      if (canScrollDown || canScrollUp) return true;
    }
    node = node.parentElement;
  }
  return false;
}

function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return undefined;

    const prevScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let isAnimating = false;
    let lastTime = performance.now();

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clampTarget = () => {
      targetY = Math.max(0, Math.min(getMaxScroll(), targetY));
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.45) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isAnimating = false;
        return;
      }

      const ease = 1 - Math.exp(-9.5 * dt);
      currentY += diff * ease;
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!isAnimating) {
        isAnimating = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (hasScrollableAncestor(e.target, e.deltaY)) return;

      e.preventDefault();

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const multiplier =
        e.deltaMode === 1 ? 36 : e.deltaMode === 2 ? window.innerHeight : 1;
      targetY += e.deltaY * multiplier * 0.92;
      clampTarget();
      startLoop();
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest(
        "a[href^='#']"
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const destination = document.getElementById(hash.slice(1));
      if (!destination) return;

      e.preventDefault();
      currentY = window.scrollY;
      const navOffset = 68;
      targetY =
        destination.getBoundingClientRect().top + window.scrollY - navOffset;
      clampTarget();
      startLoop();

      if (window.history?.replaceState) {
        window.history.replaceState(null, "", hash);
      }
    };

    const syncNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const stopForUserInput = () => {
      if (isAnimating) {
        cancelAnimationFrame(rafId);
        isAnimating = false;
      }
      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(e.key)
      ) {
        stopForUserInput();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("scroll", syncNativeScroll, { passive: true });
    window.addEventListener("touchstart", stopForUserInput, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", clampTarget);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
      window.removeEventListener("wheel", handleWheel);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("scroll", syncNativeScroll);
      window.removeEventListener("touchstart", stopForUserInput);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", clampTarget);
    };
  }, []);

  return null;
}

export default SmoothScroll;
