import Reveal from "./Reveal";

const articles = [
  {
    title: "Сколько стоит создать сайт в 2026 году?",
    excerpt:
      "Разбираем, из чего складывается цена: дизайн, вёрстка, домен, хостинг — и почему создание сайта недорого вполне реально.",
    slug: "/blog/skolko-stoit-sozdat-sajt-2026",
  },
  {
    title: "Как выбрать веб-студию?",
    excerpt:
      "Пять критериев, на которые стоит смотреть, прежде чем заказать сайт: портфолио, сроки, поддержка и прозрачность цены.",
    slug: "/blog/kak-vybrat-veb-studiyu",
  },
  {
    title: "Лендинг или многостраничный сайт — что лучше?",
    excerpt:
      "Сравниваем разработку лендинга и сайта под ключ с несколькими разделами, чтобы вы выбрали подходящий формат для бизнеса.",
    slug: "/blog/lending-ili-mnogostranichnyj-sajt",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 lg:py-24">
        <Reveal>
          <span className="font-mono text-xs text-blue-500">07 / Блог</span>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Полезные статьи о создании сайтов
          </h2>
          <p className="mt-4 max-w-2xl text-slate-600">
            Скоро здесь появится полноценный блог с разбором кейсов и советами
            по разработке сайтов. Подпишитесь в Telegram, чтобы не пропустить
            новые материалы.
          </p>
        </Reveal>

        <div className="mt-12 -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {articles.map((article, index) => (
            <Reveal
              key={article.slug}
              delay={index * 80}
              className="w-[80%] shrink-0 snap-start border-t-2 border-slate-900 pt-5 sm:w-[45%] lg:w-[32%]"
            >
              <span className="font-mono text-xs text-slate-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">
                <a href={article.slug} className="hover:text-blue-600">
                  {article.title}
                </a>
              </h3>
              <p className="mt-3 text-sm text-slate-600">{article.excerpt}</p>
              <a
                href={article.slug}
                className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline"
              >
                Читать статью →
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
