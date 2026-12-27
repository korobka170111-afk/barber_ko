import { useEffect, useState } from 'react';
import { Menu, X, Scissors } from 'lucide-react';

const links = [
  { href: '#services', label: 'Услуги' },
  { href: '#barbers', label: 'Мастера' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'bg-ink-950/95 backdrop-blur border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brass-500 text-ink-950">
            <Scissors className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-2xl font-600 tracking-widest uppercase text-white">
            Барбер<span className="text-brass-400">&amp;Ко</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-wider text-neutral-300 hover:text-brass-400 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#booking"
            className="inline-flex items-center rounded bg-brass-500 px-6 py-2.5 font-display uppercase tracking-widest text-sm text-ink-950 hover:bg-brass-400 transition-colors"
          >
            Записаться
          </a>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Меню"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ink-950 border-b border-white/5 px-4 pb-6">
          <nav className="flex flex-col gap-1 pt-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 uppercase tracking-wider text-neutral-200 hover:text-brass-400 border-b border-white/5 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex justify-center rounded bg-brass-500 px-6 py-3 font-display uppercase tracking-widest text-ink-950"
            >
              Записаться
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
