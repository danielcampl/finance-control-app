import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import emailjs from "@emailjs/browser";

const inputClass = "field w-full px-3 py-2";

export default function HelpModal({ open, onClose }) {
    const [status, setStatus] = useState("idle");

    // Começa sem mensagens antigas sempre que o modal abre
    useEffect(() => {
        if (open) setStatus("idle");
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    const sendEmail = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus("sending");

        try {
            await emailjs.sendForm(
                "service_1luzg18", // trocar quando possivel
                "template_2dbflqg", // Atualizar API de email
                form,
                "bSdbJUtA_u6ASV4ym" // Nao identifica o email desejado
            );
            form.reset();
            setStatus("sent");
        } catch (error) {
            console.error("Erro ao enviar e-mail:", error);
            setStatus("error");
        }
    };

    if (!open) return null;

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <div role="dialog" aria-modal="true" aria-labelledby="help-modal-title"
                className="panel-glass relative w-full max-w-lg max-h-full overflow-y-auto p-6 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <h2 id="help-modal-title" className="text-lg font-semibold text-ink">Ajuda</h2>
                    <button type="button" onClick={onClose} aria-label="Fechar" className="btn-glass p-1.5">
                        <X size={18} />
                    </button>
                </div>

                <p className="text-sm text-ink-muted">
                    Encontrou um erro ou tem alguma dúvida? Preencha o formulário
                    e responderemos o mais rápido possível.
                </p>

                <form onSubmit={sendEmail} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="flex flex-col gap-1 text-sm text-ink-muted">
                            Nome
                            <input name="first-name" placeholder="Nome" required className={inputClass} />
                        </label>
                        <label className="flex flex-col gap-1 text-sm text-ink-muted">
                            Sobrenome
                            <input name="last-name" placeholder="Sobrenome" className={inputClass} />
                        </label>
                    </div>
                    <label className="flex flex-col gap-1 text-sm text-ink-muted">
                        Email
                        <input type="email" name="email" placeholder="nome@email.com" required className={inputClass} />
                    </label>
                    <label className="flex flex-col gap-1 text-sm text-ink-muted">
                        Mensagem
                        <textarea name="message" rows={5} placeholder="Mensagem" required className={`${inputClass} resize-none`} />
                    </label>

                    <button
                        type="submit"
                        disabled={status === "sending"}
                        className="btn-glow w-full h-10 font-semibold disabled:opacity-60"
                    >
                        {status === "sending" ? "Enviando..." : "Enviar mensagem"}
                    </button>

                    <div role="status" className="text-sm font-semibold">
                        {status === "sent" && (
                            <span className="text-success">Sua mensagem foi enviada com sucesso 🚀</span>
                        )}
                        {status === "error" && (
                            <span className="text-danger">Não foi possível enviar. Tente novamente.</span>
                        )}
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
}
