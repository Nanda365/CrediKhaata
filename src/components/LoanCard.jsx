import { AlertTriangle, CalendarDays, Wallet } from "lucide-react";
import {
  currency,
  formatDate,
  isOverdue,
  loanBalance,
} from "../utils/loanUtils";
import RepaymentCard from "./RepaymentCard";
export default function LoanCard({ loan }) {
  const overdue = isOverdue(loan),
    balance = loanBalance(loan);
  return (
    <article className="rounded-2xl border bg-white p-5 shadow-soft dark:border-white/10 dark:bg-night-card">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold">{loan.item}</h3>
            {overdue && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE4E6] px-2.5 py-1 text-[10px] font-bold text-[#BE123C]">
                <AlertTriangle size={11} />
                Overdue
              </span>
            )}
          </div>
          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-muted">
            <span className="inline-flex items-center gap-1">
              <CalendarDays size={12} />
              Due {formatDate(loan.dueDate)}
            </span>
            <span>Original {currency(loan.amount)}</span>
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">
            Remaining balance
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-base font-extrabold">
            <Wallet size={15} className="text-primary" />
            {currency(balance)}
          </p>
        </div>
      </div>
      <div className="mt-4 border-t pt-2">
        {loan.repayments.length ? (
          loan.repayments.map((r) => <RepaymentCard key={r.id} repayment={r} />)
        ) : (
          <p className="py-2 text-xs font-medium text-gray-400">
            No repayments yet.
          </p>
        )}
      </div>
    </article>
  );
}
