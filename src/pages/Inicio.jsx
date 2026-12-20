import { useNavigate } from "react-router-dom";
import { LogoBadge } from "components/ui/Logo";

export default function Inicio() {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen flex items-center justify-center p-4">
      <div className="panel-glass w-full max-w-md px-8 py-12 flex flex-col items-center text-center gap-8">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-accent/30 blur-2xl" aria-hidden="true" />
          <LogoBadge size={88} className="relative" />
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-4xl tracking-tight">
            <span className="font-bold text-ink">Vault</span>{" "}
            <span className="font-medium text-ink-muted">finance</span>
          </h1>
          <p className="text-ink-muted">
            Controle suas entradas, gastos e investimentos em um só lugar.
          </p>
        </div>

        <div className="w-full flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => navigate("/auth")}
            className="btn-glow sm:flex-1 h-11 font-semibold"
          >
            Entrar com Google
          </button>
        </div>
      </div>
    </section>
  );
}
