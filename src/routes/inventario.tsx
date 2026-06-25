import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { insumos, formatARS } from "@/lib/burger-data";
import { AlertTriangle, Plus, Package2, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/inventario")({
  head: () => ({ meta: [{ title: "Inventario — Burger House" }] }),
  component: Inventario,
});

function Inventario() {
  const bajoStock = insumos.filter((i) => i.stockActual < i.stockMinimo).length;
  const valorTotal = insumos.reduce((s, i) => s + i.stockActual * i.costo, 0);

  return (
    <AppShell title="Inventario" subtitle="Control de insumos y reposición">
      <div className="max-w-[1400px] mx-auto space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SummaryCard
            icon={Package2}
            label="Insumos activos"
            value={insumos.length.toString()}
            tone="from-primary to-accent"
          />
          <SummaryCard
            icon={AlertTriangle}
            label="Bajo stock"
            value={bajoStock.toString()}
            sub="Requieren reposición"
            tone="from-destructive to-rose-500"
          />
          <SummaryCard
            icon={TrendingDown}
            label="Valor de inventario"
            value={formatARS(valorTotal)}
            tone="from-emerald-500 to-emerald-700"
          />
        </div>

        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            Mostrando <span className="font-bold text-foreground">{insumos.length}</span> insumos
          </div>
          <button className="inline-flex items-center gap-2 px-4 h-10 bg-primary text-primary-foreground rounded-xl font-semibold shadow-glow">
            <Plus className="w-4 h-4" /> Cargar insumo
          </button>
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground bg-muted/50">
                  <th className="px-5 py-3 font-semibold">Insumo</th>
                  <th className="px-5 py-3 font-semibold">Stock actual</th>
                  <th className="px-5 py-3 font-semibold">Mínimo</th>
                  <th className="px-5 py-3 font-semibold w-48">Nivel</th>
                  <th className="px-5 py-3 font-semibold">Proveedor</th>
                  <th className="px-5 py-3 font-semibold text-right">Costo unit.</th>
                  <th className="px-5 py-3 font-semibold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {insumos.map((i) => {
                  const ratio = i.stockActual / i.stockMinimo;
                  const bajo = i.stockActual < i.stockMinimo;
                  const critico = ratio < 0.5;
                  const pct = Math.min(100, Math.round((i.stockActual / (i.stockMinimo * 2)) * 100));
                  return (
                    <tr key={i.id} className={cn("hover:bg-muted/40 transition", bajo && "bg-destructive/[0.03]")}>
                      <td className="px-5 py-3 font-semibold">{i.nombre}</td>
                      <td className="px-5 py-3 tabular-nums font-medium">
                        {i.stockActual} <span className="text-muted-foreground text-xs">{i.unidad}</span>
                      </td>
                      <td className="px-5 py-3 tabular-nums text-muted-foreground">
                        {i.stockMinimo} {i.unidad}
                      </td>
                      <td className="px-5 py-3">
                        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all",
                              critico ? "bg-destructive" : bajo ? "bg-warning" : "bg-success",
                            )}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground">{i.proveedor}</td>
                      <td className="px-5 py-3 text-right font-medium tabular-nums">{formatARS(i.costo)}</td>
                      <td className="px-5 py-3">
                        {bajo ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-md bg-destructive/15 text-destructive">
                            <AlertTriangle className="w-3 h-3" /> Bajo stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-md bg-success/15 text-success">
                            <span className="w-1.5 h-1.5 rounded-full bg-success" /> En stock
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
  sub,
  tone,
}: {
  icon: typeof Package2;
  label: string;
  value: string;
  sub?: string;
  tone: string;
}) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 shadow-soft flex items-center gap-4">
      <div className={cn("w-12 h-12 rounded-xl bg-gradient-to-br text-white grid place-items-center", tone)}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
        <div className="font-display font-bold text-xl truncate">{value}</div>
        {sub && <div className="text-xs text-muted-foreground">{sub}</div>}
      </div>
    </div>
  );
}
