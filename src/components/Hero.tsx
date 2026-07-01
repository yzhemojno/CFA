import Reveal from "./Reveal";

const stats = [
  { value: "4000₽", label: "старт цены" },
  { value: "3 дня", label: "средний запуск" },
  { value: "100%", label: "напрямую с CEO" },
];

const ticker = [
  "разработка сайтов",
  "сайт под ключ",
  "создание сайта недорого",
  "сайт от 4000 рублей",
  "заказать сайт",
  "разработка лендинга",
];

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-5 pb-14 pt-16 sm:px-10 lg:pt-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-blue-500">
            CodeFlowApp — недорогая веб-студия
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-slate-900 sm:text-6xl lg:text-[4.5rem]">
            Разработка сайтов
            <br />
            под ключ от <span className="text-blue-500">4000₽</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-7 max-w-xl text-lg text-slate-600">
            Быстро. Без агентских наценок. С прямым контактом с разработчиком.
          </p>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-500">
            CodeFlowApp занимается разработкой сайтов для малого бизнеса и
            стартапов: от лендинга до интернет-магазина. Мы делаем сайт под ключ
            быстро и по прозрачной цене — заказать сайт можно напрямую у
            разработчика, без переплат за офис и менеджеров.
          </p>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#contacts"
              className="rounded-full bg-blue-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-100 transition-transform hover:-translate-y-0.5 hover:bg-blue-600"
            >
              Заказать сайт
            </a>
            <a
              href="#cases"
              className="text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-blue-600 hover:decoration-blue-400"
            >
              Смотреть реальные кейсы ↓
            </a>
          </div>
        </Reveal>

        <Reveal delay={340}>
          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-slate-200 pt-8">
            {stats.map((stat) => (
              <div key={stat.label} className="border-l border-slate-200 pl-4">
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-slate-200 bg-slate-50 py-3"
      >
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...ticker, ...ticker].map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="text-xs font-medium uppercase tracking-widest text-slate-400"
            >
              {word} •
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
