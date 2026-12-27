import { useState, type FormEvent } from 'react';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const serviceOptions = [
  'Мужская стрижка',
  'Оформление бороды',
  'Комплекс',
  'Камуфляж седины',
];

type Status = 'idle' | 'sending' | 'success' | 'error';

const inputCls =
  'w-full rounded border border-white/10 bg-ink-800 px-4 py-3.5 text-white placeholder:text-neutral-500 focus:border-brass-500 focus:outline-none transition-colors';

export default function BookingForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    if (!supabase) {
      setErrorMsg(
        'Онлайн-запись временно недоступна. Позвоните нам: +7 (495) 123-45-67.'
      );
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    const { error } = await supabase.from('bookings').insert({
      name: String(fd.get('name') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      service: String(fd.get('service') ?? ''),
      date: String(fd.get('date') ?? ''),
    });

    if (error) {
      setErrorMsg('Не удалось отправить заявку. Позвоните нам, пожалуйста.');
      setStatus('error');
      return;
    }

    setStatus('success');
    form.reset();
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="booking" className="relative py-24 bg-ink-950 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-brass-600/10 blur-3xl" />
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6">
        <p className="text-center font-display uppercase tracking-[0.3em] text-brass-400 text-sm mb-3">
          Запись
        </p>
        <h2 className="text-center font-display text-4xl sm:text-5xl font-600 uppercase text-white">
          Записаться онлайн
        </h2>
        <p className="mt-4 text-center text-neutral-400">
          Оставьте заявку — перезвоним в течение 15 минут и подтвердим время.
        </p>

        {status === 'success' ? (
          <div className="mt-10 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
            <CheckCircle className="mx-auto h-12 w-12 text-emerald-400" />
            <h3 className="mt-4 font-display text-2xl uppercase text-white">
              Заявка отправлена
            </h3>
            <p className="mt-2 text-neutral-300">
              Мы перезвоним вам в течение 15 минут, чтобы подтвердить запись.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-6 rounded border border-white/20 px-6 py-2.5 text-sm uppercase tracking-wider text-white hover:border-brass-400 hover:text-brass-400 transition-colors"
            >
              Отправить ещё одну
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm uppercase tracking-wider text-neutral-400">
                  Имя
                </span>
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Иван"
                  className={inputCls}
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm uppercase tracking-wider text-neutral-400">
                  Телефон
                </span>
                <input
                  required
                  name="phone"
                  type="tel"
                  placeholder="+7 (900) 123-45-67"
                  className={inputCls}
                />
              </label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm uppercase tracking-wider text-neutral-400">
                  Услуга
                </span>
                <select required name="service" defaultValue="" className={inputCls}>
                  <option value="" disabled>
                    Выберите услугу
                  </option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm uppercase tracking-wider text-neutral-400">
                  Дата
                </span>
                <input
                  required
                  name="date"
                  type="date"
                  min={today}
                  className={`${inputCls} [color-scheme:dark]`}
                />
              </label>
            </div>

            {status === 'error' && (
              <p className="flex items-center gap-2 rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex w-full items-center justify-center gap-2 rounded bg-brass-500 px-8 py-4 font-display uppercase tracking-widest text-ink-950 hover:bg-brass-400 disabled:opacity-60 transition-colors"
            >
              {status === 'sending' && <Loader2 className="h-5 w-5 animate-spin" />}
              {status === 'sending' ? 'Отправляем...' : 'Отправить заявку'}
            </button>
            <p className="text-center text-xs text-neutral-500">
              Нажимая кнопку, вы соглашаетесь на обработку персональных данных
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
