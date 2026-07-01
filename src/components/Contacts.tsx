import Reveal from "./Reveal";

export default function Contacts() {
  return (
    <section id="contacts" className="scroll-mt-20 bg-blue-50/60">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 lg:py-28">
        <Reveal>
          <span className="font-mono text-xs text-blue-500">08 / Контакты</span>
          <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Заказать сайт
          </h2>
          <p className="mt-5 max-w-xl text-slate-600">
            Напишите в Telegram или позвоните — обсудим задачу и предложим
            решение под ваш бюджет. Работаем напрямую, без агентских наценок.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 divide-y divide-blue-200 border-y border-blue-200">
            <a
              href="https://t.me/yzhemojno"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-blue-600"
            >
              <span className="text-xl font-semibold text-slate-900 group-hover:text-blue-600 sm:text-2xl">
                Telegram — @yzhemojno
              </span>
              <span aria-hidden="true" className="text-2xl text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-500">
                →
              </span>
            </a>
            <a
              href="tel:+79966280208"
              className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-blue-600"
            >
              <span className="text-xl font-semibold text-slate-900 group-hover:text-blue-600 sm:text-2xl">
                +7 996 628-02-08
              </span>
              <span aria-hidden="true" className="text-2xl text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-500">
                →
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <p className="mt-8 text-sm text-slate-600">
            Олег — CEO CodeFlowApp. Отвечаю лично на все заявки.
          </p>
          <address className="mt-2 text-xs not-italic text-slate-500">
            CodeFlowApp — веб-студия по разработке сайтов под ключ. Работаем
            удалённо по всей России.
          </address>
        </Reveal>
      </div>
    </section>
  );
}
