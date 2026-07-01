export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white">
      <p
        aria-hidden="true"
        className="pointer-events-none -mb-6 select-none text-center text-[18vw] font-black leading-none tracking-tighter text-slate-100 sm:text-[14vw] lg:pl-64"
      >
        CodeFlowApp
      </p>
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 pb-8 text-center text-sm text-slate-500 sm:px-10 md:flex-row md:justify-between md:text-left lg:pl-[19rem]">
        <p>
          © {new Date().getFullYear()} CodeFlowApp — разработка сайтов под
          ключ от 4000₽.
        </p>
        <nav aria-label="Ссылки в подвале сайта">
          <ul className="flex flex-wrap items-center justify-center gap-4">
            <li>
              <a href="#cases" className="hover:text-blue-600">
                Кейсы
              </a>
            </li>
            <li>
              <a href="#included" className="hover:text-blue-600">
                Что входит
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-blue-600">
                FAQ
              </a>
            </li>
            <li>
              <a href="#blog" className="hover:text-blue-600">
                Блог
              </a>
            </li>
            <li>
              <a href="#contacts" className="hover:text-blue-600">
                Контакты
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
