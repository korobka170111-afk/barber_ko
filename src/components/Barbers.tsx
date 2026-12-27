const barbers = [
  {
    name: 'Алексей Соколов',
    role: 'Топ-барбер, основатель',
    exp: 'Опыт 12 лет',
    img: 'https://images.pexels.com/photos/5188606/pexels-photo-5188606.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    name: 'Дмитрий Волков',
    role: 'Барбер-стилист',
    exp: 'Опыт 8 лет',
    img: 'https://images.pexels.com/photos/3998402/pexels-photo-3998402.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    name: 'Игорь Морозов',
    role: 'Мастер по бороде',
    exp: 'Опыт 6 лет',
    img: 'https://images.pexels.com/photos/2174113/pexels-photo-2174113.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Barbers() {
  return (
    <section id="barbers" className="py-24 bg-ink-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="font-display uppercase tracking-[0.3em] text-brass-400 text-sm mb-3">
          Мастера
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-600 uppercase text-white">
          Кто вас стрижёт
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {barbers.map((b) => (
            <div key={b.name} className="group">
              <div className="overflow-hidden rounded-lg aspect-[3/4] bg-ink-800">
                <img
                  src={b.img}
                  alt={b.name}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <h3 className="mt-5 font-display text-2xl font-500 uppercase text-white">
                {b.name}
              </h3>
              <p className="mt-1 text-sm text-neutral-400">{b.role}</p>
              <p className="mt-1 text-sm text-brass-400">{b.exp}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
