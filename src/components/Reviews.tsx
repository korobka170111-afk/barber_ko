import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Михаил К.',
    text: 'Хожу к Алексею уже второй год. Всегда точная стрижка и приятная атмосфера. Ни разу не выходил недовольным.',
    rating: 5,
  },
  {
    name: 'Андрей С.',
    text: 'Записался через сайт на следующий день — всё чётко. Борода после Игоря как с обложки, спасибо!',
    rating: 5,
  },
  {
    name: 'Егор Л.',
    text: 'Делал комплекс: стрижка + борода. Мастер подробно объяснил, как укладывать дома. Цена соответствует качеству.',
    rating: 5,
  },
  {
    name: 'Владимир Т.',
    text: 'Единственный барбершоп, где меня слушают, а не стригут «как получится». Рекомендую Дмитрия.',
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-ink-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="font-display uppercase tracking-[0.3em] text-brass-400 text-sm mb-3">
          Отзывы
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-600 uppercase text-white">
          Что говорят клиенты
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-lg border border-white/5 bg-ink-800 p-7"
            >
              <Quote className="h-7 w-7 text-brass-500/60" />
              <blockquote className="mt-4 flex-1 text-sm text-neutral-300 leading-relaxed">
                {r.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                <span className="font-display uppercase tracking-wide text-white">
                  {r.name}
                </span>
                <span className="flex gap-0.5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brass-400 text-brass-400" />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
