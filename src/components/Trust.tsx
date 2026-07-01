import Reveal from "./Reveal";

const points = [
  { icon: "💸", title: "От 4000₽", text: "Честная цена без скрытых платежей." },
  { icon: "🚀", title: "Быстрый запуск", text: "Сайт готов за считаные дни." },
  {
    icon: "🤝",
    title: "Напрямую с CEO",
    text: "Никаких посредников — прямой контакт с разработчиком.",
  },
  {
    icon: "🛠️",
    title: "Поддержка после запуска",
    text: "Остаёмся на связи и помогаем с доработками.",
  },
  {
    icon: "📊",
    title: "Прозрачная цена",
    text: "Стоимость известна заранее, без сюрпризов.",
  },
];

export default function Trust() {
  return (
    <section id="trust" className="scroll-mt-20 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 lg:py-24">
        <Reveal>
          <span className="font-mono text-xs text-blue-500">06 / Доверие</span>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Почему выбирают CodeFlowApp
          </h2>
          <p className="mt-4 max-w-2xl text-slate-600">
            Недорогая веб-студия с прямым контактом и понятными условиями
            работы.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-wrap divide-y divide-slate-200 border-t border-slate-200 sm:divide-x sm:divide-y-0 sm:border-t-0">
          {points.map((point, index) => (
            <Reveal
              key={point.title}
              delay={index * 70}
              className="w-full py-6 sm:w-auto sm:flex-1 sm:px-6 sm:py-0"
            >
              <div className="h-full">
                <span className="text-xl" aria-hidden="true">
                  {point.icon}
                </span>
                <h3 className="mt-3 text-sm font-semibold text-slate-900">
                  {point.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {point.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
