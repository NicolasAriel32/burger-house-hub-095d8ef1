import { Bell, Search, ChevronDown } from "lucide-react";

interface AppHeaderProps {
  title: string;
  subtitle?: string;
}

export function AppHeader({ title, subtitle }: AppHeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur sticky top-0 z-30 flex items-center gap-4 px-6">
      <div className="min-w-0 flex-1">
        <h1 className="text-lg font-display font-bold truncate">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
      </div>

      <div className="hidden md:flex items-center gap-2 px-3 h-10 w-80 rounded-xl bg-muted border border-transparent focus-within:border-primary/40 focus-within:bg-card transition">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input
          placeholder="Buscar pedidos, productos, mesas…"
          className="bg-transparent outline-none text-sm flex-1 placeholder:text-muted-foreground"
        />
        <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-background border border-border text-muted-foreground">
          ⌘K
        </kbd>
      </div>

      <button className="relative grid place-items-center w-10 h-10 rounded-xl bg-muted hover:bg-accent transition">
        <Bell className="w-[18px] h-[18px]" />
        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary ring-2 ring-card" />
      </button>

      <div className="flex items-center gap-3 pl-3 border-l border-border">
        <div className="hidden sm:block text-right leading-tight">
          <div className="text-sm font-semibold">Martín Salgado</div>
          <div className="text-[11px] text-muted-foreground">Gerente · Palermo</div>
        </div>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent grid place-items-center text-primary-foreground font-bold text-sm shadow-soft">
          MS
        </div>
        <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
      </div>
    </header>
  );
}
