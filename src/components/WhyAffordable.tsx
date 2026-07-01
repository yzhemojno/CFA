import Reveal from "./Reveal";

const typical = [
  "Аренда офиса заложена в стоимость",
  "Менеджер передаёт задачу разработчику",
  "Согласование правок неделями",
  "Цена «плавает» по ходу проекта",
];

const cfa = [
  "Работаем удалённо — платите только за сайт",
  "Общаетесь напрямую с CEO и разработчиком",
  "Правки согласуются за один день",
  "Стоимость фиксируется на старте",
];

export default function WhyAffordable() {
  return (
    <section id="why" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 lg:py-24">
        <Reveal>
          <span className="font-mono text-xs text-blue-500">03 / Цена</span>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Почему сайт стоит недорого
          </h2>
          <p className="mt-4 max-w-2xl text-slate-600">
            Многие студии закладывают в цену офис, зарплаты менеджеров и лишние
            согласования. Это и есть секрет создания сайта недорого без потери
            качества — заказать сайт без переплат можно, если убрать всё лишнее.
          </p>
        </Reveal>

        <div className="mt-12 grid overflow-hidden rounded-2xl border border-slate-200 sm:grid-cols-2">
          <Reveal className="border-b border-slate-200 p-8 sm:border-b-0 sm:border-r">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Типичная веб-студия
            </p>
            <ul className="mt-5 space-y-4">
              {typical.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-slate-500">
                  <span aria-hidden="true" className="mt-0.5 text-slate-300">
                    ✕
                  </span>
                  <span className="line-through decoration-slate-300">{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="bg-blue-50/60 p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              CodeFlowApp
            </p>
            <ul className="mt-5 space-y-4">
              {cfa.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-slate-700">
                  <span aria-hidden="true" className="mt-0.5 text-blue-500">
                    ✓
                  </span>
                  <span className="font-medium">{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
