import { useLayoutEffect, useRef } from 'react';

type Props = { as: 'h1' | 'h2'; id?: string; children: string };

export default function LineHeading({ as: Tag, id, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const heading = ref.current!;
    // Read the browser's real wraps, including after a font swap or rotation.
    // offsetTop ignores the animated transform, so words on one line stay in sync.
    const words = Array.from(heading.querySelectorAll('span'));
    const measure = () => {
      const tops = words.map(word => word.offsetTop);
      let line = 0;
      words.forEach((word, i) => {
        if (i && tops[i] !== tops[i - 1]) line++;
        word.style.setProperty('--line', String(line));
      });
    };
    measure();
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    return () => observer.disconnect();
  }, [children]);

  // Keep real spaces for copying and keep the Chinese name separator attached.
  const parts = children.split(/(\s+|[\u3400-\u9fff]·?)/u);
  return <Tag ref={ref} id={id} className="line-heading" aria-label={children}>
    {parts.map((part, i) => part.trim() ? <span key={children + i}>{part}</span> : part)}
  </Tag>;
}
