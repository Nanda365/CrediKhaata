import {
  AlertTriangle,
  CalendarDays,
  ChevronRight,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  currency,
  customerBalance,
  customerOverdue,
  formatDate,
  nextDueDate,
} from "../utils/loanUtils";
export default function CustomerCard({ customer }) {
  const navigate = useNavigate(),
    overdue = customerOverdue(customer);
  return (
    <button
      onClick={() => navigate(`/customers/${customer.id}`)}
      className="group w-full rounded-2xl border bg-white p-5 text-left shadow-soft transition duration-200 hover:scale-[1.02] hover:border-primary/30 dark:border-white/10 dark:bg-night-card"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold">{customer.name}</h3>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Wallet size={14} className="text-primary" />
              Outstanding{" "}
              <strong className="text-ink dark:text-white">
                {currency(customerBalance(customer))}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} />
              Next due {formatDate(nextDueDate(customer))}
            </span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${overdue ? "bg-[#FFE4E6] text-[#BE123C]" : "bg-[#D1FAE5] text-[#065F46]"}`}
          >
            {overdue && <AlertTriangle size={11} />}{" "}
            {overdue ? "Overdue" : "Up To Date"}
          </span>
          <ChevronRight
            size={17}
            className="text-gray-300 transition group-hover:translate-x-1 group-hover:text-primary"
          />
        </div>
      </div>
    </button>
  );
}
