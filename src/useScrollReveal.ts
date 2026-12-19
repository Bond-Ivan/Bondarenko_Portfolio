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

    // Arm only offscreen blocks. Keep the first screen and deep links visible.
    let initial = true;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const { target, boundingClientRect: rect, intersectionRatio, isIntersecting } = entry;
        const height = entry.rootBounds?.height ?? window.innerHeight;
        if (initial) {
          if (rect.top >= height) target.classList.add('reveal-pending');
          else observer.unobserve(target);
          continue;
        }
        if (!isIntersecting) continue;

        // Tall cards should enter the viewport before moving. Short rows and
        // bottom-of-page buttons must be able to reveal even at the scroll limit.
        const inset = window.innerWidth <= 700
          ? Math.min(height * 0.115, 96)
          : Math.min(height * 0.15, 136);
        if (height - rect.top < inset && intersectionRatio < 0.65) continue;

        observer.unobserve(target);
        target.classList.remove('reveal-pending');
        if (window.scrollY > 0 && rect.top > 0 && !target.matches(':focus-within')) {
          target.classList.add('reveal-in');
        }
      }
      initial = false;
    }, { threshold: Array.from({ length: 27 }, (_, i) => i / 40) });

    const targets = root.querySelectorAll(blocks);
    targets.forEach(target => observer.observe(target));
    const stop = () => {
      observer.disconnect();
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
