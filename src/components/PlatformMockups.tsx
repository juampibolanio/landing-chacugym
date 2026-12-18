export type TabId = "socios" | "pagos" | "automatizacion" | "reportes";

interface PlatformMockupProps {
  tabId: TabId;
  moduleTitle: string;
  screenshotSrc?: string;
  screenshotAlt?: string;
}

const MEMBERS_LIST = [
  {
    name: "Lucía Fernández",
    plan: "Plan Libre · Últ. pago 12/12 · Mercado Pago",
    status: "Activo",
    statusClass: "bg-brand-surface/85 text-brand-accent",
  },
  {
    name: "Martín Quiroga",
    plan: "3 días / sem. · Últ. pago 09/12 · Transferencia",
    status: "Activo",
    statusClass: "bg-brand-surface/85 text-brand-accent",
  },
  {
    name: "Lucas Pereyra",
    plan: "Plan Mensual · Venció hace 4 días",
    status: "Suspendido",
    statusClass: "bg-status-warning-bg text-status-warning-text",
  },
  {
    name: "Valentina Sosa",
    plan: "Plan Mensual · Sin renovación reciente",
    status: "Inactivo",
    statusClass: "bg-white/[0.05] text-text-muted",
  },
] as const;

const PLANS_LIST = [
  { name: "Plan Libre", duration: "30 días", members: "112 socios" },
  { name: "3 días / sem.", duration: "30 días", members: "58 socios" },
  { name: "Pase Quincenal", duration: "15 días", members: "14 socios" },
] as const;

const RECENT_PAYMENTS = [
  {
    member: "Julián Morales",
    date: "Hoy · 10:14",
    method: "Mercado Pago",
    amount: "$\u00A038.000",
  },
  {
    member: "Federico Acosta",
    date: "Hoy · 09:40",
    method: "Transferencia",
    amount: "$\u00A031.500",
  },
  {
    member: "Sofía Peralta",
    date: "Ayer · 19:22",
    method: "Efectivo",
    amount: "$\u00A038.000",
  },
  {
    member: "Matías Herrera",
    date: "Ayer · 17:05",
    method: "Débito",
    amount: "$\u00A031.500",
  },
] as const;

const EXPIRATION_QUEUE = [
  {
    member: "Agustín Romero",
    detail: "Plan Libre · Últ. medio: Efectivo",
    due: "En 1 día",
    urgent: true,
  },
  {
    member: "Lucía Fernández",
    detail: "Plan Libre · Últ. medio: Mercado Pago",
    due: "En 2 días",
    urgent: true,
  },
  {
    member: "Federico Acosta",
    detail: "3 días / sem. · Últ. medio: Transferencia",
    due: "En 4 días",
    urgent: false,
  },
  {
    member: "Sofía Peralta",
    detail: "Plan Mensual · Últ. medio: Débito",
    due: "En 5 días",
    urgent: false,
  },
] as const;

const REPORT_BARS = [
  { label: "E", height: 42, current: false },
  { label: "F", height: 48, current: false },
  { label: "M", height: 55, current: false },
  { label: "A", height: 52, current: false },
  { label: "M", height: 61, current: false },
  { label: "J", height: 58, current: false },
  { label: "J", height: 66, current: false },
  { label: "A", height: 71, current: false },
  { label: "S", height: 69, current: false },
  { label: "O", height: 78, current: false },
  { label: "N", height: 84, current: false },
  { label: "D", height: 95, current: true },
] as const;

const METHOD_BREAKDOWN = [
  { label: "Transferencia", share: 34, tone: "bg-brand-emerald" },
  { label: "Mercado Pago", share: 28, tone: "bg-brand-main" },
  { label: "Efectivo", share: 20, tone: "bg-brand-main/75" },
  { label: "Débito", share: 11, tone: "bg-brand-surface" },
  { label: "Crédito", share: 7, tone: "bg-brand-surface/80" },
] as const;

export default function PlatformMockup({
  tabId,
  moduleTitle,
  screenshotSrc,
  screenshotAlt,
}: PlatformMockupProps) {
  return (
    <figure
      className="relative"
      aria-label={
        screenshotSrc
          ? screenshotAlt ?? `Captura del módulo ${moduleTitle} de ChacuGym`
          : `Vista ilustrativa del módulo ${moduleTitle} de ChacuGym`
      }
    >
      <div
        className="dashboard-ambient-glow pointer-events-none absolute -inset-4 -z-10 rounded-[28px] sm:-inset-7"
        aria-hidden="true"
      />

      <div className="panel-elevated-shadow relative overflow-hidden rounded-2xl border border-white/[0.12] bg-sidebar">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/60 to-transparent"
          aria-hidden="true"
        />

        {screenshotSrc ? (
          <img
            src={screenshotSrc}
            alt={screenshotAlt ?? `Módulo ${moduleTitle} de ChacuGym`}
            className="block h-auto w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="select-none" aria-hidden="true">
            {/* Clean module header bar */}
            <div className="flex items-center gap-2 border-b border-white/[0.08] px-5 py-3.5 sm:px-6">
              <img
                src="/brand/chacugym-logo-mark-64.png"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
                className="h-5 w-5 shrink-0 rounded-[5px] ring-1 ring-white/15"
              />
              <span className="font-display text-xs font-semibold tracking-[0.04em] text-text-main sm:text-[13px]">
                ChacuGym
              </span>
              <span className="text-white/20">/</span>
              <span className="text-[11px] font-medium text-text-muted">
                {moduleTitle}
              </span>
            </div>

            {tabId === "socios" && (
              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center justify-between rounded-lg bg-obsidian/65 px-3.5 py-2 text-xs text-text-muted sm:w-64">
                    <span>Buscar por nombre o DNI...</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-md bg-brand-surface/85 px-2.5 py-1 text-[11px] font-medium text-brand-accent tabular-nums">
                      Todos · 202
                    </span>
                    <span className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[11px] text-text-muted tabular-nums">
                      Activos · 184
                    </span>
                    <span className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[11px] text-text-muted tabular-nums">
                      Susp. · 12
                    </span>
                    <span className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[11px] text-text-muted tabular-nums">
                      Inact. · 6
                    </span>
                  </div>
                </div>

                <div className="divide-y divide-white/[0.06] rounded-xl bg-obsidian/50">
                  {MEMBERS_LIST.map((member) => (
                    <div
                      key={member.name}
                      className="flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-text-main">
                          {member.name}
                        </p>
                        <p className="truncate text-[11px] text-text-muted">
                          {member.plan}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-2.5 py-0.5 text-[11px] font-medium ${member.statusClass}`}
                      >
                        {member.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tabId === "pagos" && (
              <div className="space-y-5 p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {PLANS_LIST.map((plan) => (
                    <div
                      key={plan.name}
                      className="rounded-xl bg-obsidian/50 px-3.5 py-3"
                    >
                      <p className="text-[12px] font-medium text-text-main">
                        {plan.name}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between text-[11px] text-text-muted tabular-nums">
                        <span>{plan.duration}</span>
                        <span className="text-brand-accent">{plan.members}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-main/85">
                      Últimos pagos registrados
                    </span>
                    <span className="text-[10px] font-medium text-text-muted">
                      Importe y medio
                    </span>
                  </div>

                  <div className="divide-y divide-white/[0.06] rounded-xl bg-obsidian/50">
                    {RECENT_PAYMENTS.map((payment) => (
                      <div
                        key={payment.member}
                        className="flex items-center justify-between gap-3 px-4 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-medium text-text-main">
                            {payment.member}
                          </p>
                          <p className="truncate text-[11px] text-text-muted tabular-nums">
                            {payment.date} · {payment.method}
                          </p>
                        </div>
                        <span className="shrink-0 whitespace-nowrap font-display text-[13px] font-semibold text-text-main tabular-nums">
                          {payment.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tabId === "automatizacion" && (
              <div className="space-y-5 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-surface/40 px-4 py-3.5">
                  <div>
                    <p className="text-[13px] font-medium text-text-main">
                      Actualización diaria automática
                    </p>
                    <p className="mt-0.5 text-[11px] text-text-muted tabular-nums">
                      Última ejecución: Hoy · 00:05 · 202 socios revisados · 4
                      cambios de estado
                    </p>
                  </div>
                  <span className="rounded-md bg-brand-surface px-2.5 py-1 text-[11px] font-medium text-brand-accent">
                    Activa
                  </span>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-main/85">
                      Cola de vencimientos próximos (5 días)
                    </span>
                    <span className="text-[10px] font-medium text-text-muted">
                      Vencimiento
                    </span>
                  </div>

                  <div className="divide-y divide-white/[0.06] rounded-xl bg-obsidian/50">
                    {EXPIRATION_QUEUE.map((item) => (
                      <div
                        key={item.member}
                        className="flex items-center justify-between gap-3 px-4 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-medium text-text-main">
                            {item.member}
                          </p>
                          <p className="truncate text-[11px] text-text-muted">
                            {item.detail}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-md px-2.5 py-0.5 text-[11px] font-medium tabular-nums ${
                            item.urgent
                              ? "bg-brand-surface/85 text-brand-accent"
                              : "bg-white/[0.05] text-text-main/85"
                          }`}
                        >
                          {item.due}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tabId === "reportes" && (
              <div className="space-y-4 p-5 sm:p-6">
                <div className="grid grid-cols-1 divide-y divide-white/[0.07] rounded-xl bg-obsidian/50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="flex items-baseline justify-between px-4 py-3 sm:block">
                    <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-text-muted">
                      Ingresos del mes
                    </p>
                    <p className="whitespace-nowrap font-display text-base font-semibold text-text-main tabular-nums sm:mt-1 sm:text-xl">
                      {"$\u00A02.480.000"}
                    </p>
                  </div>
                  <div className="flex items-baseline justify-between px-4 py-3 sm:block">
                    <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-text-muted">
                      Vs. mes anterior
                    </p>
                    <p className="whitespace-nowrap font-display text-base font-semibold text-brand-accent tabular-nums sm:mt-1 sm:text-xl">
                      +11,4%
                    </p>
                  </div>
                  <div className="flex items-baseline justify-between px-4 py-3 sm:block">
                    <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-text-muted">
                      Promedio 12m
                    </p>
                    <p className="whitespace-nowrap font-display text-base font-semibold text-text-main tabular-nums sm:mt-1 sm:text-xl">
                      {"$\u00A02.140.000"}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-obsidian/50 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-main/85">
                      Evolución últimos 12 meses
                    </span>
                    <span className="text-[10px] text-text-muted">
                      Totales mensuales
                    </span>
                  </div>

                  <div className="grid h-24 grid-cols-12 items-end gap-1.5">
                    {REPORT_BARS.map((bar, idx) => (
                      <div
                        key={`${bar.label}-${idx}`}
                        className="flex h-full flex-col items-center justify-end gap-1"
                      >
                        <div
                          className={`w-full rounded-t-sm ${
                            bar.current
                              ? "border-t border-brand-accent bg-brand-emerald"
                              : "border-t border-brand-main/60 bg-brand-surface/90"
                          }`}
                          style={{ height: `${bar.height}%` }}
                        />
                        <span
                          className={`text-[9px] font-medium tabular-nums ${
                            bar.current
                              ? "text-brand-accent"
                              : "text-text-muted/75"
                          }`}
                        >
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-obsidian/50 p-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-text-main/85">
                    Desglose por medio de pago
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-x-6">
                    {METHOD_BREAKDOWN.map((item) => (
                      <div key={item.label} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-text-muted">{item.label}</span>
                          <span className="font-medium text-text-main tabular-nums">
                            {item.share}%
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                          <div
                            className={`h-full rounded-full ${item.tone}`}
                            style={{ width: `${item.share}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-obsidian/70 via-obsidian/20 to-transparent"
          aria-hidden="true"
        />
      </div>

      {!screenshotSrc && (
        <figcaption className="mt-2.5 text-right text-[11px] text-text-main/60">
          Vista ilustrativa del módulo {moduleTitle}
        </figcaption>
      )}
    </figure>
  );
}
