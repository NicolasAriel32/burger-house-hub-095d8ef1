import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Receipt,
  Flame,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";
import { formatARS, ventasSemana, topProductos, pedidosRecientes } from "@/lib/burger-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Dashboard — Burger House" }],
  }),
  component: Dashboard,
});

const metrics = [
  {
    label: "Ventas del día",
    value: 542000,
    isCurrency: true,
    delta: 12.4,
    deltaLabel: "vs ayer",
    icon: DollarSign,
    accent: "from-primary to-accent",
  },
  {
    label: "Pedidos activos",
    value: 24,
    delta: 8,
    deltaLabel: "en cocina",
    icon: ShoppingBag,
    accent: "from-amber-400 to-orange-500",
  },
  {
    label: "Ticket promedio",
    value: 8650,
    isCurrency: true,
    delta: 3.2,
    deltaLabel: "vs semana pasada",
    icon: Receipt,
    accent: "from-emerald-400 to-emerald-600",
  },
  {
    label: "Top del día",
    value: 142,
    suffix: "Classic Cheese",
    delta: -2.1,
    deltaLabel: "vs ayer",
    icon: Flame,
    accent: "from-rose-500 to-red-600",
  },
];

function Dashboard() {
  return (
    <AppShell title="Dashboard" subtitle="Resumen de operaciones — Sucursal Palermo">
      <div className="space-y-6 max-w-[1600px] mx-auto">
        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {metrics.map((m) => {
            const Icon = m.icon;
            const positive = m.delta >= 0;
            return (
              <div
                key={m.label}
                className="bg-card border border-border rounded-2xl p-5 shadow-soft hover:shadow-md transition group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={cn(
                      "w-11 h-11 rounded-xl grid place-items-center text-white bg-gradient-to-br shadow-soft",
                      m.accent,
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <button className="text-muted-foreground opacity-0 group-hover:opacity-100 transition">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{m.label}</div>
                <div className="mt-1 font-display font-bold text-2xl">
                  {m.isCurrency ? formatARS(m.value) : m.value}
                </div>
                {m.suffix && <div className="text-xs text-muted-foreground mt-0.5 truncate">{m.suffix}</div>}
                <div className="mt-3 flex items-center gap-1.5 text-xs">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md font-semibold",
                      positive ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive",
                    )}
                  >
                    {positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {Math.abs(m.delta)}%
                  </span>
                  <span className="text-muted-foreground">{m.deltaLabel}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Chart + Top productos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 shadow-soft">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-lg">Ventas de la semana</h3>
                <p className="text-xs text-muted-foreground">Comparativa de ingresos y pedidos diarios</p>
              </div>
              <div className="flex gap-1 bg-muted rounded-lg p-1 text-xs">
                {["7D", "30D", "90D"].map((p, i) => (
                  <button
                    key={p}
                    className={cn(
                      "px-3 py-1.5 rounded-md font-medium",
                      i === 0 ? "bg-card shadow-soft text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ventasSemana} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradVentas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.62 0.21 35)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="oklch(0.62 0.21 35)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.012 70)" vertical={false} />
                  <XAxis dataKey="dia" stroke="oklch(0.5 0.02 55)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="oklch(0.5 0.02 55)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid oklch(0.92 0.012 70)",
                      fontSize: 12,
                      boxShadow: "0 4px 16px oklch(0.2 0.05 40 / 0.08)",
                    }}
                    formatter={(v: number) => formatARS(v)}
                  />
                  <Area
                    type="monotone"
                    dataKey="ventas"
                    stroke="oklch(0.62 0.21 35)"
                    strokeWidth={2.5}
                    fill="url(#gradVentas)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5 shadow-soft">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-lg">Top productos</h3>
                <p className="text-xs text-muted-foreground">Más vendidos hoy</p>
              </div>
              <button className="text-xs text-primary font-semibold flex items-center gap-1">
                Ver todo <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
            <div className="space-y-3">
              {topProductos.map((p, i) => (
                <div key={p.nombre} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-muted grid place-items-center text-xs font-bold text-muted-foreground">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{p.nombre}</div>
                    <div className="text-xs text-muted-foreground">{p.vendidos} vendidos</div>
                  </div>
                  <div className="text-sm font-bold text-primary">{formatARS(p.ingresos)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom: chart + recent orders */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 shadow-soft">
            <h3 className="font-display font-bold text-lg mb-1">Pedidos por día</h3>
            <p className="text-xs text-muted-foreground mb-4">Volumen total esta semana</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ventasSemana} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.012 70)" vertical={false} />
                  <XAxis dataKey="dia" stroke="oklch(0.5 0.02 55)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="oklch(0.5 0.02 55)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid oklch(0.92 0.012 70)",
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="pedidos" fill="oklch(0.75 0.16 60)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-3 bg-card border border-border rounded-2xl shadow-soft overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div>
                <h3 className="font-display font-bold text-lg">Últimos pedidos</h3>
                <p className="text-xs text-muted-foreground">Actividad reciente</p>
              </div>
              <button className="text-xs text-primary font-semibold flex items-center gap-1">
                Ver todos <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
            <div className="divide-y divide-border">
              {pedidosRecientes.map((p) => (
                <div key={p.id} className="flex items-center gap-4 px-5 py-3 hover:bg-muted/40 transition">
                  <div className="font-mono text-xs font-bold text-muted-foreground w-14">{p.id}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{p.cliente}</div>
                    <div className="text-xs text-muted-foreground">
                      {p.items} ítems · {p.metodo}
                    </div>
                  </div>
                  <EstadoBadge estado={p.estado} />
                  <div className="text-sm font-bold w-24 text-right">{formatARS(p.total)}</div>
                  <div className="text-xs text-muted-foreground tabular-nums hidden sm:block">{p.hora}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function EstadoBadge({ estado }: { estado: string }) {
  const map: Record<string, string> = {
    Listo: "bg-info/15 text-info",
    "En preparación": "bg-warning/20 text-warning-foreground",
    Entregado: "bg-success/15 text-success",
    Pendiente: "bg-muted text-muted-foreground",
  };
  return (
    <span className={cn("hidden md:inline-block text-[11px] font-semibold px-2 py-1 rounded-md", map[estado])}>
      {estado}
    </span>
  );
}
