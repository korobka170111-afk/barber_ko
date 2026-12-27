import { MapPin, Phone, Clock } from 'lucide-react';

export default function Contacts() {
  return (
    <section id="contacts" className="py-24 bg-ink-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="font-display uppercase tracking-[0.3em] text-brass-400 text-sm mb-3">
          Контакты
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-600 uppercase text-white">
          Как нас найти
        </h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 items-stretch">
          <div className="flex flex-col justify-center gap-8 rounded-lg border border-white/5 bg-ink-800 p-8 sm:p-10">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink-700 text-brass-400">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display uppercase tracking-wide text-white">Адрес</h3>
                <p className="mt-1 text-neutral-300">
                  г. Москва, ул. Кузнецкий Мост, 12, 2 этаж
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink-700 text-brass-400">
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display uppercase tracking-wide text-white">
                  Телефон
                </h3>
                <a
                  href="tel:+74951234567"
                  className="mt-1 block text-neutral-300 hover:text-brass-400 transition-colors"
                >
                  +7 (495) 123-45-67
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink-700 text-brass-400">
                <Clock className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display uppercase tracking-wide text-white">
                  Часы работы
                </h3>
                <p className="mt-1 text-neutral-300">
                  Пн–Пт: 10:00 – 21:00
                  <br />
                  Сб–Вс: 10:00 – 20:00
                </p>
              </div>
            </div>
            <a
              href="#booking"
              className="mt-auto inline-flex justify-center rounded bg-brass-500 px-8 py-4 font-display uppercase tracking-widest text-ink-950 hover:bg-brass-400 transition-colors"
            >
              Записаться
            </a>
          </div>

          <div className="overflow-hidden rounded-lg border border-white/5 min-h-[350px]">
            <iframe
              title="Карта — Барбер&Ко"
              src="https://www.openstreetmap.org/export/embed.html?bbox=37.6184%2C55.7582%2C37.6284%2C55.7622&layer=mapnik&marker=55.7602%2C37.6234"
              className="h-full w-full grayscale invert-[0.92] hue-rotate-180"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
