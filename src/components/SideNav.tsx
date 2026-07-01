import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

const sections = [
  { id: "top", num: "00", label: "Главная" },
  { id: "cases", num: "01", label: "Кейсы" },
  { id: "included", num: "02", label: "Что входит" },
  { id: "why", num: "03", label: "Почему недорого" },
  { id: "process", num: "04", label: "Процесс" },
  { id: "faq", num: "05", label: "Вопросы" },
  { id: "trust", num: "06", label: "Доверие" },
  { id: "blog", num: "07", label: "Блог" },
  { id: "contacts", num: "08", label: "Контакты" },
];

export default function SideNav() {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const NavList = ({ onNavigate }: { onNavigate?: () => void }) => (
    <ul className="space-y-1">
      {sections.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            onClick={onNavigate}
            className={cn(
              "group flex items-baseline gap-3 border-l-2 border-transparent py-1.5 pl-4 text-sm transition-colors",
              active === s.id
                ? "border-blue-500 text-blue-600 font-semibold"
                : "text-slate-500 hover:border-slate-300 hover:text-slate-900",
            )}
          >
            <span className="font-mono text-[11px] text-slate-400 group-hover:text-slate-500">
              {s.num}
            </span>
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col justify-between border-r border-slate-200 bg-white px-8 py-10 lg:flex">
        <div>
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500 text-xs font-bold text-white">
              CFA
            </span>
            <span className="text-sm font-semibold tracking-tight text-slate-900">
              CodeFlowApp
            </span>
          </a>
          <p className="mt-2 text-xs uppercase tracking-widest text-slate-400">
            веб-студия
          </p>

          <nav aria-label="Разделы страницы" className="mt-12">
            <NavList />
          </nav>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <p className="text-xs text-slate-500">Разработка сайтов от 4000₽</p>
          <a
            href="#contacts"
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-blue-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
          >
            Заказать сайт
          </a>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-200 bg-white/90 px-5 py-3.5 backdrop-blur lg:hidden">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-[11px] font-bold text-white">
            CFA
          </span>
          <span className="text-sm font-semibold text-slate-900">CodeFlowApp</span>
        </a>
        <button
          type="button"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-200"
        >
          <span
            className={cn(
              "h-px w-4 bg-slate-700 transition-transform",
              open && "translate-y-[3.5px] rotate-45",
            )}
          />
          <span
            className={cn(
              "h-px w-4 bg-slate-700 transition-transform",
              open && "-translate-y-[3.5px] -rotate-45",
            )}
          />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-30 flex flex-col bg-white pt-16 lg:hidden">
          <nav aria-label="Мобильное меню" className="flex-1 overflow-y-auto px-6 py-8">
            <NavList onNavigate={() => setOpen(false)} />
          </nav>
          <div className="border-t border-slate-200 p-6">
            <a
              href="#contacts"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-blue-500 px-4 py-3 text-sm font-semibold text-white"
            >
              Заказать сайт
            </a>
          </div>
        </div>
      )}
    </>
  );
}
