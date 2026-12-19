import { useEffect, useRef } from 'react';

const blocks = [
  '.section-heading', '.featured-project', '.project-card',
  '.portrait', '.about-heading', '.about-copy',
  '.experience h2', '.experience-row', '.experience .button',
  '.stack h2', '.stack-row', '.contacts-copy', '.contact-card',
  '.case-details > div', '.case-page .container > .button',
  '.cv-section-heading', '.cv-job', '.cv-detail',
].join(', ');

export function useScrollReveal(path: string) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stage.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!root || !window.IntersectionObserver || reduced.matches) return;

    const pending = new Map<Element, number>();
    function clearPending(target: Element) {
      window.clearTimeout(pending.get(target));
      pending.delete(target);
      target.classList.remove('reveal-pending');
    }

    function reveal(target: Element, animate: boolean) {
      observer.unobserve(target);
      clearPending(target);
      if (animate && !target.matches(':focus-within')) target.classList.add('reveal-in');
    }

    // Content is visible by default. Only stage a block while it crosses the
    // bottom edge. Restored viewports and jumps into the page stay visible.
    let initial = true;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const { target, boundingClientRect: rect, intersectionRatio, isIntersecting } = entry;
        const height = entry.rootBounds?.height ?? window.innerHeight;
        if (initial) {
          if (rect.top < height) observer.unobserve(target);
          continue;
        }
        if (!isIntersecting) {
          clearPending(target);
          continue;
        }

        const depth = height - rect.top;
        if (window.scrollY <= 0 || depth > Math.min(height / 2, 240) || target.matches(':focus-within')) {
          reveal(target, false);
          continue;
        }

        const inset = window.innerWidth <= 700
          ? Math.min(height * 0.115, 96)
          : Math.min(height * 0.15, 136);
        if (depth >= inset || intersectionRatio >= 0.65) {
          reveal(target, true);
        } else if (!pending.has(target)) {
          // A stopped scroll must never leave a block waiting for another event.
          target.classList.add('reveal-pending');
          pending.set(target, window.setTimeout(() => reveal(target, true), 1200));
        }
      }
      initial = false;
    }, { threshold: Array.from({ length: 27 }, (_, i) => i / 40) });

    const targets = root.querySelectorAll(blocks);
    // Let route positioning and font reflow finish before deciding what
    // starts below the fold. A slow font must not hold any content back.
    let stopped = false;
    const frame = requestAnimationFrame(() => {
      document.fonts.ready.then(() => {
        if (!stopped) targets.forEach(target => observer.observe(target));
      });
    });
    const stop = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      pending.forEach(timer => window.clearTimeout(timer));
      pending.clear();
      targets.forEach(target => target.classList.remove('reveal-pending', 'reveal-in'));
    };
    reduced.addEventListener('change', stop, { once: true });
    return () => {
      reduced.removeEventListener('change', stop);
      stop();
    };
  }, [path]);

  return stage;
}
