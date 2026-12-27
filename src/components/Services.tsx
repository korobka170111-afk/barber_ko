import { Scissors, Sparkles, Crown } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    name: 'Мужская стрижка',
    desc: 'Стрижка любой сложности, мытьё головы и стайлинг в подарок.',
    price: 'от 1 500 ₽',
    time: '60 мин',
  },
  {
    icon: Sparkles,
    name: 'Оформление бороды',
    desc: 'Коррекция формы, бритьё опасной бритвой, уход и масло для бороды.',
    price: 'от 1 000 ₽',
    time: '45 мин',
  },
  {
    icon: Crown,
    name: 'Комплекс',
    desc: 'Стрижка + борода со скидкой. Полное преображение за один визит.',
    price: 'от 2 200 ₽',
    time: '90 мин',
  },
  {
    icon: Scissors,
    name: 'Камуфляж седины',
    desc: 'Деликатное окрашивание седины — естественный вид без эффекта краски.',
    price: 'от 800 ₽',
    time: '30 мин',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-ink-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="font-display uppercase tracking-[0.3em] text-brass-400 text-sm mb-3">
          Услуги
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-600 uppercase text-white">
          Что мы делаем
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.name}
              className="group rounded-lg border border-white/5 bg-ink-800 p-7 hover:border-brass-500/50 transition-colors"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-700 text-brass-400 group-hover:bg-brass-500 group-hover:text-ink-950 transition-colors">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-500 uppercase text-white">
                {s.name}
              </h3>
              <p className="mt-3 text-sm text-neutral-400 leading-relaxed">{s.desc}</p>
              <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                <span className="font-display text-2xl text-brass-400">{s.price}</span>
                <span className="text-xs uppercase tracking-wider text-neutral-500">
                  {s.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
