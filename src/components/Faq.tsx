import Reveal from "./Reveal";

const faqItems = [
  {
    question: "Сколько стоит разработка сайта?",
    answer:
      "Разработка сайта стартует от 4000₽ за простой лендинг. Итоговая цена зависит от количества страниц, наличия каталога или формы оплаты — точную стоимость называем после короткого обсуждения задачи.",
  },
  {
    question: "Сколько времени занимает создание сайта?",
    answer:
      "Простой лендинг мы делаем за 1–3 дня, сайт под ключ с каталогом или несколькими разделами — за 4–7 дней. Возможен срочный запуск.",
  },
  {
    question: "Что входит в сайт под ключ?",
    answer:
      "В сайт под ключ входят индивидуальный дизайн, адаптивная вёрстка, подключение форм заявок, базовая SEO-оптимизация, быстрая загрузка страниц и помощь с подключением домена и хостинга.",
  },
  {
    question: "Можно ли заказать сайт срочно?",
    answer:
      "Да, при необходимости мы запускаем сайт в приоритетном порядке за 1–2 дня. Уточните срок при обращении в Telegram.",
  },
  {
    question: "Подключаете ли вы SEO?",
    answer:
      "Да, каждый сайт получает базовую SEO-оптимизацию: заголовки, мета-теги, семантическую структуру и быструю загрузку. По желанию делаем расширенную SEO-настройку под конкретные запросы.",
  },
  {
    question: "Предоставляете ли вы поддержку?",
    answer:
      "Да, после запуска мы остаёмся на связи, вносим правки и помогаем с обновлением информации на сайте на регулярной основе.",
  },
];

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <span className="font-mono text-xs text-blue-500">05 / FAQ</span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Часто задаваемые
                <br />
                вопросы
              </h2>
              <p className="mt-4 text-slate-600">
                Ответы на вопросы, которые чаще всего задают перед тем, как
                заказать сайт.
              </p>
            </Reveal>
          </div>

          <div>
            {faqItems.map((item, index) => (
              <Reveal key={item.question} delay={index * 50}>
                <details className="group border-b border-slate-200 py-5 first:border-t">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
                    <h3 className="flex gap-4 text-base font-semibold text-slate-900">
                      <span className="font-mono text-sm font-normal text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.question}
                    </h3>
                    <span className="mt-0.5 shrink-0 text-lg text-blue-500 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pl-9 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
