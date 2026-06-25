import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { Calendar, Download, Filter } from "lucide-react";
import { formatARS } from "@/lib/burger-data";

export const Route = createFileRoute("/reportes")({
  head: () => ({ meta: [{ title: "Reportes — Burger House" }] }),
  component: Reportes,
});

const ventasCategoria = [
  { categoria: "Hamburguesas", ventas: 1845000 },
  { categoria: "Combos", ventas: 1240000 },
  { categoria: "Papas", ventas: 480000 },
  { categoria: "Bebidas", ventas: 360000 },
  { categoria: "Postres", ventas: 215000 },
];

const metodos = [
  { name: "Mercado Pago", value: 38, color: "oklch(0.65 0.13 235)" },
  { name: "Tarjeta", value: 32, color: "oklch(0.62 0.21 35)" },
  { name: "Efectivo", value: 22, color: "oklch(0.65 0.16 150)" },
  { name: "Delivery Apps", value: 8, color: "oklch(0.75 0.16 60)" },
];

const topProds = [
  { nombre: "Classic Cheese", ventas: 1107600 },
  { nombre: "Combo Doble", ventas: 1548400 },
  { nombre: "BBQ Bacon", ventas: 800400 },
  { nombre: "Papas Cheddar", ventas: 748800 },
  { nombre: "Doble Smash", ventas: 682500 },
];

function Reportes() {
  return (
    <AppShell title="Reportes & Analítica" subtitle="Performance del negocio">
      <div className="max-w-[1600px] mx-auto space-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <button className="inline-flex items-center gap-2 px-3 h-10 rounded-xl bg-card border border-border text-sm font-medium">
            <Calendar className="w-4 h-4" /> 01 jun — 28 jun 2026
          </button>
          <button className="inline-flex items-center gap-2 px-3 h-10 rounded-xl bg-card border border-border text-sm font-medium">
            <Filter className="w-4 h-4" /> Sucursal Palermo
          </button>
          <div className="flex-1" />
          <button className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-foreground text-background text-sm font-semibold">
            <Download className="w-4 h-4" /> Exportar
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Ingresos totales", value: formatARS(4140000), delta: "+18.4%" },
            { label: "Pedidos", value: "1.284", delta: "+12.1%" },
            { label: "Ticket promedio", value: formatARS(3225), delta: "+5.6%" },
            { label: "Clientes únicos", value: "892", delta: "+9.3%" },
          ].map((k) => (
            <div key={k.label} className="bg-card border border-border rounded-2xl p-5 shadow-soft">
              <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{k.label}</div>
              <div className="font-display font-bold text-2xl mt-1">{k.value}</div>
              <div className="text-xs text-success font-semibold mt-1">{k.delta} vs mes anterior</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5 shadow-soft">
            <h3 className="font-display font-bold text-lg mb-1">Ventas por categoría</h3>
            <p className="text-xs text-muted-foreground mb-4">Distribución de ingresos del período</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ventasCategoria} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.012 70)" vertical={false} />
                  <XAxis dataKey="categoria" stroke="oklch(0.5 0.02 55)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="oklch(0.5 0.02 55)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.012 70)", fontSize: 12 }}
                    formatter={(v: number) => formatARS(v)}
                  />
                  <Bar dataKey="ventas" fill="oklch(0.62 0.21 35)" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5 shadow-soft">
            <h3 className="font-display font-bold text-lg mb-1">Métodos de pago</h3>
            <p className="text-xs text-muted-foreground mb-4">% de transacciones</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={metodos} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={2}>
                    {metodos.map((e) => (
                      <Cell key={e.name} fill={e.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.012 70)", fontSize: 12 }} />
                  <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-soft">
          <h3 className="font-display font-bold text-lg mb-4">Top productos del período</h3>
          <div className="space-y-3">
            {topProds.map((p, i) => {
              const max = Math.max(...topProds.map((x) => x.ventas));
              const pct = (p.ventas / max) * 100;
              return (
                <div key={p.nombre} className="flex items-center gap-4">
                  <div className="w-6 text-xs font-bold text-muted-foreground">#{i + 1}</div>
                  <div className="w-40 text-sm font-semibold truncate">{p.nombre}</div>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="w-32 text-right font-bold text-sm tabular-nums">{formatARS(p.ventas)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
