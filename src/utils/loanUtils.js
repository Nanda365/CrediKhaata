export const loanBalance = (loan) =>
  Math.max(
    0,
    Number(loan.amount) -
      loan.repayments.reduce((sum, r) => sum + Number(r.amount), 0)
  );
export const isOverdue = (loan) =>
  loanBalance(loan) > 0 && new Date(`${loan.dueDate}T23:59:59`) < new Date();
export const customerBalance = (customer) =>
  customer.loans.reduce((sum, loan) => sum + loanBalance(loan), 0);
export const customerOverdue = (customer) => customer.loans.some(isOverdue);
export const nextDueDate = (customer) =>
  customer.loans
    .filter((l) => loanBalance(l) > 0)
    .map((l) => l.dueDate)
    .sort()[0] || null;
export const currency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value);
export const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date(`${value}T00:00:00`))
    : '—';
