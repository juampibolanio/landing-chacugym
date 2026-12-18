import { useRef, useState, type KeyboardEvent } from "react";
import PlatformMockup, { type TabId } from "./PlatformMockups";

interface PlatformShowcaseProps {
  screenshots?: Partial<Record<TabId, string>>;
}

interface TabItem {
  id: TabId;
  label: string;
  description: string;
}

const TABS: readonly TabItem[] = [
  {
    id: "socios",
    label: "Socios",
    description:
      "Padrón completo, historial de pagos y filtro rápido por estado.",
  },
  {
    id: "pagos",
    label: "Pagos y Planes",
    description: "Planes a medida y registro de pagos con medio y fecha.",
  },
  {
    id: "automatizacion",
    label: "Automatización",
    description:
      "Actualización diaria de estados y aviso de vencimientos a 5 días.",
  },
  {
    id: "reportes",
    label: "Reportes",
    description:
      "Ingresos del mes, comparativa mensual y evolución de 12 meses.",
  },
] as const;

export default function PlatformShowcase({
  screenshots,
}: PlatformShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeTab = TABS[activeIndex];

  const selectAndFocus = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const lastIndex = TABS.length - 1;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        selectAndFocus(index === lastIndex ? 0 : index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        selectAndFocus(index === 0 ? lastIndex : index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectAndFocus(0);
        break;
      case "End":
        event.preventDefault();
        selectAndFocus(lastIndex);
        break;
      default:
        break;
    }
  };

  return (
    <section
      id="plataforma"
      className="scroll-mt-20 border-t border-white/[0.07] bg-obsidian py-20 sm:py-24 lg:scroll-mt-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 lg:px-8 xl:px-10">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-text-main/80 tabular-nums">
            <span className="text-brand-accent">02 /</span>
            <span className="font-sans">PLATAFORMA</span>
          </p>

          <h2 className="max-w-[22ch] font-display text-[1.85rem] font-medium leading-[1.08] tracking-[-0.03em] text-text-main text-balance sm:text-[2.35rem] lg:text-[2.85rem]">
            Tu gimnasio ordenado en una sola pantalla
          </h2>

          <p className="mt-3.5 max-w-[54ch] text-sm leading-relaxed text-text-muted sm:text-[15px]">
            Pasá de carpetas y planillas sueltas a un panel claro que podés
            abrir desde la PC de recepción o el celular.
          </p>
        </div>

        {/* Minimal accordion (desktop) / compact pill bar (mobile) + mockup */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
          <div className="min-w-0 lg:col-span-4">
            <div
              role="tablist"
              aria-label="Módulos de ChacuGym"
              className="grid grid-cols-2 gap-2 lg:block lg:divide-y lg:divide-white/[0.08] lg:border-y lg:border-white/[0.08]"
            >
              {TABS.map((tab, index) => {
                const isSelected = index === activeIndex;

                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`min-h-[44px] cursor-pointer rounded-xl border px-3.5 py-2.5 text-center transition-colors duration-200 focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian lg:relative lg:block lg:min-h-0 lg:w-full lg:rounded-none lg:border-0 lg:bg-transparent lg:py-5 lg:pr-2 lg:pl-5 lg:text-left lg:focus-visible:ring-offset-0 ${
                      isSelected
                        ? "border-brand-main/60 bg-brand-surface/75 text-text-main lg:bg-transparent"
                        : "border-white/[0.1] bg-sidebar text-text-muted hover:text-text-main/90 lg:bg-transparent"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-5 bottom-5 left-0 hidden w-[2px] rounded-full bg-brand-accent transition-opacity duration-200 lg:block ${
                        isSelected ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <span className="font-display text-xs font-medium tracking-[-0.01em] whitespace-nowrap sm:text-[13px] lg:text-lg">
                      {tab.label}
                    </span>

                    {isSelected && (
                      <p className="mt-2 hidden text-sm leading-relaxed text-text-muted lg:block">
                        {tab.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Single active description line on mobile */}
            <p className="mt-3.5 text-sm leading-relaxed text-text-muted lg:hidden">
              {activeTab.description}
            </p>
          </div>

          {/* Right column: active module preview */}
          <div
            role="tabpanel"
            id={`panel-${activeTab.id}`}
            aria-labelledby={`tab-${activeTab.id}`}
            tabIndex={0}
            className="rounded-2xl focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian lg:col-span-8"
          >
            <div key={activeTab.id} className="tab-panel-enter">
              <PlatformMockup
                tabId={activeTab.id}
                moduleTitle={activeTab.label}
                screenshotSrc={screenshots?.[activeTab.id]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
