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

    // Leave the initial viewport, deep links and keyboard navigation immediately usable.
    // No content is hidden while waiting for an observer callback.
    let initial = true;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!initial && boundingClientRect.top > 0 && !target.matches(':focus-within')) {
          target.classList.add('reveal-in');
        }
      }
      initial = false;
    }, { rootMargin: '0px 0px 8px' });

    const targets = root.querySelectorAll(blocks);
    targets.forEach(target => observer.observe(target));
    const stop = () => {
      observer.disconnect();
      targets.forEach(target => target.classList.remove('reveal-in'));
    };
    reduced.addEventListener('change', stop, { once: true });
    return () => {
      reduced.removeEventListener('change', stop);
      stop();
    };
  }, [path]);

  return stage;
}
