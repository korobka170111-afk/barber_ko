export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center">
      <img
        src="https://images.pexels.com/photos/785537/pexels-photo-785537.jpeg?auto=compress&cs=tinysrgb&w=1920"
        alt="Барбершоп вечером"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <p className="font-display uppercase tracking-[0.3em] text-brass-400 text-sm mb-5">
          Барбершоп · Москва
        </p>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-700 uppercase leading-[1.1] text-white max-w-3xl">
          Стильные стрижки в <span className="text-brass-400">Москве</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-neutral-300 leading-relaxed">
          Мужские стрижки, борода и уход от мастеров с опытом более 10 лет.
          Работаем без спешки — результат, который держится долго.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#booking"
            className="inline-flex items-center rounded bg-brass-500 px-8 py-4 font-display uppercase tracking-widest text-ink-950 hover:bg-brass-400 transition-colors"
          >
            Записаться
          </a>
          <a
            href="#services"
            className="inline-flex items-center rounded border border-white/25 px-8 py-4 font-display uppercase tracking-widest text-white hover:border-brass-400 hover:text-brass-400 transition-colors"
          >
            Услуги и цены
          </a>
        </div>

        <div className="mt-16 flex flex-wrap gap-x-12 gap-y-6 text-sm text-neutral-400">
          <div>
            <span className="font-display text-3xl text-white block">7 лет</span>
            опыта работы
          </div>
          <div>
            <span className="font-display text-3xl text-white block">5000+</span>
            довольных клиентов
          </div>
          <div>
            <span className="font-display text-3xl text-white block">4.9</span>
            средняя оценка
          </div>
        </div>
      </div>
    </section>
  );
}
