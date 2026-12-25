export const endOfDay = (date = new Date()) => {
    const d = new Date(date);
    d.setHours(23, 59, 59, 999);
    return d;
};

export const startOfDay = (date = new Date()) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
};

export const isDue = (r) => !r.done && new Date(r.date) <= endOfDay();
export const isOverdue = (r) => !r.done && new Date(r.date) < startOfDay();

const sumAmount = (list) => list.reduce((acc, r) => acc + (Number(r.amount) || 0), 0);

export function summarizeReminders(reminders) {
    const open = reminders.filter((r) => !r.done);

    const in7Days = endOfDay();
    in7Days.setDate(in7Days.getDate() + 7);

    return {
        payable: sumAmount(open.filter((r) => r.type === "saida")),
        receivable: sumAmount(open.filter((r) => r.type === "entrada")),
        overdue: sumAmount(open.filter(isOverdue)),
        nextDays: sumAmount(
            open.filter((r) => {
                const d = new Date(r.date);
                return d >= startOfDay() && d <= in7Days;
            })
        ),
    };
}
