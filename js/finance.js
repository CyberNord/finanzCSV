export function calculateSummary(transactions) {
    let income = 0;
    let expenses = 0;

    for (const transaction of transactions) {
        if (transaction.amount > 0) {
            income += transaction.amount;
        } else if (transaction.amount < 0) {
            expenses += Math.abs(transaction.amount);
        }
    }

    const balance = income - expenses;

    const savingsRate = income > 0 ? (balance / income) * 100 : 0;

    return {
        income,
        expenses,
        balance,
        savingsRate,
    };
}

export function formatCurrency(amount, currency = 'EUR') {
    return new Intl.NumberFormat('de-AT', {
        style: 'currency',
        currency: currency,
    }).format(amount / 100);
}

export function formatPercentage(value) {
    return (
        new Intl.NumberFormat('de-AT', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(value) + ' %'
    );
}
