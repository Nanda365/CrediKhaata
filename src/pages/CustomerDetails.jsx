import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { ChevronLeft, Download, Landmark, ReceiptText } from "lucide-react";
import { useCustomers } from "../context/CustomerContext";
import { exportCustomerStatement } from "../utils/pdfExport";
import { customerBalance, loanBalance } from "../utils/loanUtils";
import Input from "../components/Input";
import Button from "../components/Button";
import LoanCard from "../components/LoanCard";
const today = () => new Date().toISOString().slice(0, 10);
export default function CustomerDetails() {
  const { id } = useParams(),
    { customers, addLoan, addRepayment } = useCustomers(),
    customer = customers.find((c) => c.id === id);
  const loanForm = useForm({
      defaultValues: { item: "", amount: "", dueDate: "" },
    }),
    repaymentForm = useForm({
      defaultValues: { loanId: "", amount: "", date: today() },
    });
  if (!customer)
    return (
      <main className="mx-auto max-w-[800px] px-4 py-16 text-center">
        <h1 className="text-xl font-bold">Customer not found</h1>
        <Link to="/" className="mt-4 inline-block font-bold text-primary">
          Back to dashboard
        </Link>
      </main>
    );
  const submitLoan = (data) => {
    addLoan(id, data);
    loanForm.reset();
    toast.success("Loan Added");
  };
  const submitRepayment = (data) => {
    const loan = customer.loans.find((l) => l.id === data.loanId);
    if (!loan) {
      toast.error("Select a loan.");
      return;
    }
    if (Number(data.amount) > loanBalance(loan)) {
      repaymentForm.setError("amount", {
        message: "Repayment cannot exceed the remaining balance.",
      });
      toast.error("Validation Error");
      return;
    }
    addRepayment(id, data.loanId, data);
    repaymentForm.reset({ loanId: "", amount: "", date: today() });
    toast.success("Repayment Recorded");
  };
  const unpaid = customer.loans.filter((l) => loanBalance(l) > 0);
  return (
    <main className="page-enter mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-[800px]">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
        >
          <ChevronLeft size={14} />
          Dashboard
        </Link>
        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold">{customer.name}</h1>
            <p className="mt-1 text-sm font-medium text-muted">
              {customer.email} · {customer.phone}
            </p>
            <p className="mt-2 text-xs font-semibold text-muted">
              Total outstanding{" "}
              <strong className="text-base text-ink dark:text-white">
                ₹{customerBalance(customer).toLocaleString("en-IN")}
              </strong>
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              exportCustomerStatement(customer);
              toast.success("PDF downloaded.");
            }}
          >
            <Download size={16} />
            Download PDF
          </Button>
        </div>
        <section className="mt-7">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-bold">
            <Landmark size={17} className="text-primary" />
            Loan History
          </h2>
          <div className="space-y-3">
            {customer.loans.length ? (
              customer.loans.map((loan) => (
                <LoanCard key={loan.id} loan={loan} />
              ))
            ) : (
              <div className="rounded-2xl border bg-white p-8 text-center text-sm font-medium text-muted dark:border-white/10 dark:bg-night-card">
                No loans recorded.
              </div>
            )}
          </div>
        </section>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl border bg-white p-5 shadow-soft dark:border-white/10 dark:bg-night-card">
            <h2 className="mb-5 flex items-center gap-2 text-sm font-bold">
              <ReceiptText size={17} className="text-primary" />
              Add Loan
            </h2>
            <form
              className="space-y-4"
              onSubmit={loanForm.handleSubmit(submitLoan)}
              noValidate
            >
              <Input
                label="Item Sold"
                placeholder="Item sold"
                error={loanForm.formState.errors.item?.message}
                {...loanForm.register("item", {
                  required: "Item is required.",
                })}
              />
              <Input
                label="Amount"
                type="number"
                step="0.01"
                placeholder="Amount"
                error={loanForm.formState.errors.amount?.message}
                {...loanForm.register("amount", {
                  required: "Amount is required.",
                  min: {
                    value: 0.01,
                    message: "Amount must be greater than zero.",
                  },
                })}
              />
              <Input
                label="Due Date"
                type="date"
                error={loanForm.formState.errors.dueDate?.message}
                {...loanForm.register("dueDate", {
                  required: "Due date is required.",
                })}
              />
              <Button className="w-full">Add Loan</Button>
            </form>
          </section>
          <section className="rounded-2xl border bg-white p-5 shadow-soft dark:border-white/10 dark:bg-night-card">
            <h2 className="mb-5 flex items-center gap-2 text-sm font-bold">
              <Landmark size={17} className="text-primary" />
              Record Repayment
            </h2>
            <form
              className="space-y-4"
              onSubmit={repaymentForm.handleSubmit(submitRepayment)}
              noValidate
            >
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Select Loan
                </span>
                <select
                  className="h-11 w-full rounded-xl border bg-white px-3 text-sm font-medium outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 dark:border-white/10 dark:bg-night-input"
                  {...repaymentForm.register("loanId", {
                    required: "Select a loan.",
                  })}
                >
                  <option value="">Select loan</option>
                  {unpaid.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.item} — balance ₹
                      {loanBalance(l).toLocaleString("en-IN")}
                    </option>
                  ))}
                </select>
                {repaymentForm.formState.errors.loanId && (
                  <span className="mt-1.5 block text-xs font-semibold text-red-700">
                    {repaymentForm.formState.errors.loanId.message}
                  </span>
                )}
              </label>
              <Input
                label="Amount"
                type="number"
                step="0.01"
                placeholder="Amount"
                error={repaymentForm.formState.errors.amount?.message}
                {...repaymentForm.register("amount", {
                  required: "Amount is required.",
                  min: {
                    value: 0.01,
                    message: "Amount must be greater than zero.",
                  },
                })}
              />
              <Input
                label="Date"
                type="date"
                error={repaymentForm.formState.errors.date?.message}
                {...repaymentForm.register("date", {
                  required: "Date is required.",
                })}
              />
              <Button
                variant="dark"
                className="w-full"
                disabled={!unpaid.length}
              >
                Save Repayment
              </Button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
