import { Scissors } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brass-500 text-ink-950">
            <Scissors className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="font-display text-xl tracking-widest uppercase text-white">
            Барбер<span className="text-brass-400">&amp;Ко</span>
          </span>
        </a>
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} Барбер&Ко. Все права защищены.
        </p>
        <a
          href="tel:+74951234567"
          className="text-sm text-neutral-400 hover:text-brass-400 transition-colors"
        >
          +7 (495) 123-45-67
        </a>
      </div>
    </footer>
  );
}
