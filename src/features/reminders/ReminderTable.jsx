import { useAuth } from "features/auth/useAuth";
import { deleteReminder } from "features/reminders/remindersService";

import ReminderRow from "./ReminderRow";
import ReminderCard from "./ReminderCard";

function ReminderPanel({ title, emptyText, items, onDelete }) {
    return (
        <div className="w-full min-w-0 lg:max-h-[390px] px-3 py-3 md:px-4 lg:py-4 panel-glass text-ink rounded-lg gap-3 md:gap-4 flex flex-col">
            <h1 className="font-medium text-ink-muted text-base md:text-[18px] tracking-tight leading-tight">
                {title}
            </h1>

            {items.length === 0 ? (
                <p className="flex justify-center text-center py-3 text-sm text-ink-muted">{emptyText}</p>
            ) : (
                <>
                    <ul className="lg:hidden max-h-[320px] overflow-y-auto">
                        {items.map((item) => (
                            <ReminderCard key={item.id} item={item} onDelete={onDelete} />
                        ))}
                    </ul>

                    <div className="hidden lg:block max-h-[290px] overflow-y-auto overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead className="sticky top-0 table-head text-ink-muted">
                                <tr>
                                    <th className="w-[30%] pb-2 border-b border-line">Descrição</th>
                                    <th className="w-[10%] pb-2 border-b border-line">Valor</th>
                                    <th className="w-[10%] pb-2 border-b border-line">Categoria</th>
                                    <th className="w-[10%] pb-2 border-b border-line">Data</th>
                                    <th className="w-[5%] pb-2 border-b border-line"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item) => (
                                    <ReminderRow key={item.id} item={item} onDelete={onDelete} />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}

export default function ReminderTable({ items }) {
    const { user } = useAuth();

    const sorted = [...items].sort((a, b) => new Date(a.date) - new Date(b.date));
    const payables = sorted.filter((item) => item.type === "saida");
    const receivables = sorted.filter((item) => item.type !== "saida");

    const onDelete = async (id) => {
        if (!user) return;
        try {
            await deleteReminder(user.uid, id);
        } catch (error) {
            console.error("Erro ao deletar lembrete:", error);
        }
    };

    return (
        <div className="flex flex-col lg:flex-row gap-4 w-full min-w-0 h-full">
            <ReminderPanel
                title="Contas a pagar"
                emptyText="Nenhuma conta a pagar cadastrada."
                items={payables}
                onDelete={onDelete}
            />
            <ReminderPanel
                title="Contas a receber"
                emptyText="Nenhuma conta a receber cadastrada."
                items={receivables}
                onDelete={onDelete}
            />
        </div>
    );
}
