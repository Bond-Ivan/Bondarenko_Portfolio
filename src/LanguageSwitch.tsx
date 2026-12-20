import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { languageNames, type Language } from './content';
import { ui } from './uiText';

const languages = Object.keys(languageNames) as Language[];

type Props = {
  language: Language;
  onSelect: (language: Language) => void;
  onOpen: () => void;
};

export default function LanguageSwitch({ language, onSelect, onOpen }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = useRef<HTMLDivElement>(null);
  const { key } = useLocation();

  useEffect(() => { setOpen(false); }, [key]);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  function show() {
    onOpen();
    setOpen(true);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      close();
      return;
    }
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const buttons = Array.from(options.current!.querySelectorAll('button'));
    const current = buttons.findIndex(button => button === document.activeElement);
    const last = buttons.length - 1;
    let index = current === -1 ? languages.indexOf(language)
      : (current + (event.key === 'ArrowDown' ? 1 : last)) % buttons.length;
    if (event.key === 'Home') index = 0;
    if (event.key === 'End') index = last;
    if (!open) show();
    requestAnimationFrame(() => buttons[index]?.focus());
  }

  return <div className="locale-picker" ref={root} onKeyDown={navigate}
    onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
    <button type="button" ref={trigger} className="locale-trigger"
      aria-label={ui.language[language] + ' · ' + languageNames[language]}
      aria-controls="portfolio-languages" aria-expanded={open}
      onClick={() => open ? close() : show()}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9.5" /><ellipse cx="12" cy="12" rx="4" ry="9.5" /><path d="M2.5 12h19" />
      </svg>
      {language.toUpperCase()}
      <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="m2 4 4 4 4-4" />
      </svg>
    </button>
    <div id="portfolio-languages" className="locale-options" ref={options}
      role="group" aria-label={ui.language[language]} aria-hidden={!open}>
      {languages.map(code =>
        <button type="button" key={code} lang={code === 'zh' ? 'zh-Hans' : code}
          tabIndex={open ? 0 : -1} aria-pressed={language === code}
          onClick={() => { onSelect(code); close(); }}>
          {languageNames[code]}
          {language === code && <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="m2 8 4 4 8-8" /></svg>}
        </button>
      )}
    </div>
  </div>;
}
