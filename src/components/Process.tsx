import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Обсуждение задачи",
    text: "Созваниваемся или переписываемся в Telegram, уточняем цели и пожелания.",
  },
  {
    number: "02",
    title: "Согласование структуры",
    text: "Определяем разделы сайта, тексты и ключевые блоки под вашу задачу.",
  },
  {
    number: "03",
    title: "Разработка",
    text: "Верстаем дизайн, подключаем формы и проверяем сайт на всех устройствах.",
  },
  {
    number: "04",
    title: "Запуск и поддержка",
    text: "Публикуем сайт на домене и остаёмся на связи для правок и доработок.",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-20 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 lg:py-24">
        <Reveal>
          <span className="font-mono text-xs text-blue-500">04 / Процесс</span>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Как проходит разработка сайта
          </h2>
          <p className="mt-4 max-w-2xl text-slate-600">
            Прозрачный процесс без затянутых согласований — от заявки до
            запуска.
          </p>
        </Reveal>

        <ol className="relative mt-14 border-l border-slate-300 pl-8 sm:pl-10">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <li className="relative pb-12 last:pb-0">
                <span className="absolute -left-[calc(2rem+5px)] top-0 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-blue-500 ring-4 ring-slate-50 sm:-left-[calc(2.5rem+5px)]" />
                <span className="font-mono text-sm text-slate-400">{step.number}</span>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm text-slate-600">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
