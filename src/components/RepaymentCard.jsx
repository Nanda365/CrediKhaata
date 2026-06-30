import { currency, formatDate } from "../utils/loanUtils";
export default function RepaymentCard({ repayment }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2 text-xs">
      <span className="font-medium text-muted dark:text-gray-400">
        Repayment
      </span>
      <span className="font-semibold">
        {currency(repayment.amount)}{" "}
        <span className="font-medium text-muted">
          on {formatDate(repayment.date)}
        </span>
      </span>
    </div>
  );
}
