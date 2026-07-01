import Reveal from "./Reveal";

const items = [
  {
    icon: "🎨",
    title: "Индивидуальный дизайн",
    text: "Разрабатываем макет под ваш бизнес, а не берём готовый шаблон из конструктора.",
  },
  {
    icon: "📱",
    title: "Адаптивная вёрстка",
    text: "Сайт одинаково хорошо выглядит на телефоне, планшете и компьютере.",
  },
  {
    icon: "✉️",
    title: "Подключение форм",
    text: "Заявки и сообщения из формы приходят вам в Telegram или на почту.",
  },
  {
    icon: "🔍",
    title: "Базовая SEO-оптимизация",
    text: "Настраиваем заголовки, мета-теги и структуру для продвижения в поиске.",
  },
  {
    icon: "⚡",
    title: "Быстрая загрузка",
    text: "Оптимизируем код и изображения, чтобы сайт открывался за доли секунды.",
  },
  {
    icon: "🌐",
    title: "Домен и хостинг",
    text: "Подберём и настроим домен и хостинг, либо разместим на вашем.",
  },
];

export default function Included() {
  return (
    <section id="included" className="scroll-mt-20 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <span className="font-mono text-xs text-blue-500">02 / Состав</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Что входит в разработку сайта
              </h2>
              <p className="mt-4 text-slate-600">
                Сайт от 4000₽ — это не «голая» вёрстка, а полноценный сайт под
                ключ, готовый к запуску.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-500">
                Мы предлагаем создание сайта недорого без потери качества:
                клиент получает сайт под ключ с дизайном, вёрсткой и базовым
                SEO уже за 4000 рублей — этого достаточно, чтобы заказать
                сайт и начать получать заявки уже на этой неделе.
              </p>
            </Reveal>
          </div>

          <ul className="divide-y divide-slate-200 border-t border-slate-200 lg:border-t-0">
            {items.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <li className="flex items-start gap-5 py-6">
                  <span
                    className="mt-0.5 text-xl"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">{item.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
