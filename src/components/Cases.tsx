import Reveal from "./Reveal";

type CaseItem = {
  title: string;
  task: string;
  solution: string;
  term: string;
  price: string;
  result: string;
  image: string;
  alt: string;
};

const cases: CaseItem[] = [
  {
    title: "Лендинг для мастера маникюра",
    task: "Сайт-визитка с записью в один клик, без сложных настроек.",
    solution:
      "Одностраничный сайт с формой записи, галереей работ и кнопкой Telegram.",
    term: "2 дня",
    price: "4 000₽",
    result: "Первые заявки пошли в день запуска, окупился за одного клиента.",
    image: "/images/case-landing.jpg",
    alt: "Пример лендинга для мастера маникюра, разработанного веб-студией CodeFlowApp",
  },
  {
    title: "Интернет-магазин handmade-товаров",
    task: "Сайт под ключ с каталогом, корзиной и приёмом заявок.",
    solution:
      "Адаптивный интернет-магазин с каталогом, фильтрами и формой заказа.",
    term: "6 дней",
    price: "12 000₽",
    result: "Продажи перенесены с соцсетей на сайт, вырос средний чек.",
    image: "/images/case-shop.jpg",
    alt: "Пример интернет-магазина handmade-товаров, разработанного веб-студией CodeFlowApp",
  },
  {
    title: "Корпоративный сайт строительной бригады",
    task: "Сайт для бизнеса, вызывающий доверие у заказчиков.",
    solution:
      "Портфолио объектов, отзывы и форма расчёта сметы на одной странице.",
    term: "4 дня",
    price: "8 000₽",
    result: "Количество звонков с сайта выросло уже в первый месяц.",
    image: "/images/case-corp.jpg",
    alt: "Пример корпоративного сайта строительной бригады, разработанного веб-студией CodeFlowApp",
  },
];

export default function Cases() {
  return (
    <section id="cases" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:gap-16">
          <Reveal>
            <span className="select-none font-mono text-7xl font-black text-slate-100 lg:text-8xl">
              01
            </span>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Реальные проекты вместо обещаний
              </h2>
              <p className="mt-3 max-w-xl text-slate-600">
                Мы не показываем шаблонные макеты — только сайты, которые уже
                работают и приносят клиентам заявки.
              </p>
            </Reveal>

            <div className="mt-12 divide-y divide-slate-200 border-t border-slate-200">
              {cases.map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <article className="grid gap-5 py-8 sm:grid-cols-[64px_1fr_auto] sm:items-start sm:gap-6">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      width={64}
                      height={64}
                      className="h-16 w-16 rounded-full border border-slate-200 object-cover"
                    />

                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <dl className="mt-3 grid gap-x-8 gap-y-2 text-sm text-slate-600 sm:grid-cols-2">
                        <div>
                          <dt className="font-semibold text-slate-800">Задача</dt>
                          <dd>{item.task}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-slate-800">Решение</dt>
                          <dd>{item.solution}</dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="font-semibold text-slate-800">Результат</dt>
                          <dd>{item.result}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex gap-6 text-right sm:flex-col sm:gap-1">
                      <p>
                        <span className="block text-xs uppercase tracking-wide text-slate-400">
                          Срок
                        </span>
                        <span className="text-sm font-semibold text-slate-800">
                          {item.term}
                        </span>
                      </p>
                      <p>
                        <span className="block text-xs uppercase tracking-wide text-slate-400">
                          Стоимость
                        </span>
                        <span className="text-sm font-bold text-blue-600">
                          {item.price}
                        </span>
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <p className="mt-10 max-w-2xl text-sm leading-relaxed text-slate-500">
                Каждый проект — это создание сайта для бизнеса под конкретную
                задачу, а не безликий шаблон. Мы одинаково внимательно подходим
                и к разработке лендинга, и к многостраничному сайту, поэтому
                клиенты возвращаются за сайтом под ключ недорого снова, когда
                открывают новое направление.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
