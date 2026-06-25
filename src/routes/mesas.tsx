import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { mesas, formatARS } from "@/lib/burger-data";
import { Users, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/mesas")({
  head: () => ({ meta: [{ title: "Mesas — Burger House" }] }),
  component: Mesas,
});

const estadoStyle = {
  libre: {
    card: "bg-card border-border hover:border-success",
    dot: "bg-success",
    badge: "bg-success/15 text-success",
    label: "Libre",
  },
  ocupada: {
    card: "bg-primary/5 border-primary/30 hover:border-primary",
    dot: "bg-primary",
    badge: "bg-primary/15 text-primary",
    label: "Ocupada",
  },
  reservada: {
    card: "bg-info/5 border-info/30 hover:border-info",
    dot: "bg-info",
    badge: "bg-info/15 text-info",
    label: "Reservada",
  },
} as const;

function Mesas() {
  const ocup = mesas.filter((m) => m.estado === "ocupada").length;
  const libre = mesas.filter((m) => m.estado === "libre").length;
  const reserv = mesas.filter((m) => m.estado === "reservada").length;

  return (
    <AppShell title="Plano de Mesas" subtitle="Salón principal · Capacidad total 68 personas">
      <div className="max-w-[1400px] mx-auto space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatChip color="success" label="Libres" value={libre} />
          <StatChip color="primary" label="Ocupadas" value={ocup} />
          <StatChip color="info" label="Reservadas" value={reserv} />
          <StatChip color="muted" label="Ocupación" value={`${Math.round((ocup / mesas.length) * 100)}%`} />
        </div>

        <div className="bg-card border border-border rounded-3xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display font-bold text-lg">Salón principal</h3>
            <div className="flex items-center gap-4 text-xs">
              {(["libre", "ocupada", "reservada"] as const).map((e) => (
                <div key={e} className="flex items-center gap-1.5">
                  <span className={cn("w-2 h-2 rounded-full", estadoStyle[e].dot)} />
                  <span className="text-muted-foreground capitalize">{e}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {mesas.map((m) => {
              const s = estadoStyle[m.estado];
              return (
                <div
                  key={m.id}
                  className={cn(
                    "aspect-square rounded-2xl border-2 p-3 flex flex-col justify-between transition cursor-pointer",
                    s.card,
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-lg">M{m.id.toString().padStart(2, "0")}</span>
                    <span className={cn("w-2 h-2 rounded-full", s.dot)} />
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />
                    {m.capacidad}
                  </div>
                  <div>
                    <div className={cn("inline-block text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded", s.badge)}>
                      {s.label}
                    </div>
                    {m.estado === "ocupada" && m.mozo && (
                      <div className="mt-1 text-[10px] text-muted-foreground truncate">
                        {m.mozo} · {formatARS(m.consumo)}
                      </div>
                    )}
                    {m.estado === "ocupada" && m.desde && (
                      <div className="text-[10px] text-primary font-semibold inline-flex items-center gap-0.5 mt-0.5">
                        <Clock className="w-2.5 h-2.5" />
                        {m.desde}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function StatChip({ color, label, value }: { color: "success" | "primary" | "info" | "muted"; label: string; value: number | string }) {
  const map = {
    success: "bg-success/10 text-success border-success/20",
    primary: "bg-primary/10 text-primary border-primary/20",
    info: "bg-info/10 text-info border-info/20",
    muted: "bg-muted text-foreground border-border",
  } as const;
  return (
    <div className={cn("rounded-2xl border p-4", map[color])}>
      <div className="text-xs uppercase tracking-wider font-semibold opacity-80">{label}</div>
      <div className="font-display font-bold text-2xl mt-1">{value}</div>
    </div>
  );
}
