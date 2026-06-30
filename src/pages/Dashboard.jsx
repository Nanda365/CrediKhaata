import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { UserPlus, Users } from "lucide-react";
import { useCustomers } from "../context/CustomerContext";
import Input from "../components/Input";
import Button from "../components/Button";
import CustomerCard from "../components/CustomerCard";
export default function Dashboard() {
  const { customers, addCustomer } = useCustomers(),
    {
      register,
      handleSubmit,
      reset,
      formState: { errors },
    } = useForm();
  const submit = (data) => {
    addCustomer(data);
    reset();
    toast.success("Customer Added");
  };
  return (
    <main className="page-enter mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-[800px]">
        <h1 className="text-2xl font-extrabold">Dashboard</h1>
        <p className="mt-1 text-sm font-medium text-muted">
          Outstanding balances and next due dates
        </p>
        <section className="mt-6 rounded-2xl border bg-white p-5 shadow-soft sm:p-6 dark:border-white/10 dark:bg-night-card">
          <h2 className="mb-5 flex items-center gap-2 text-sm font-bold">
            <UserPlus size={17} className="text-primary" />
            Add customer
          </h2>
          <form onSubmit={handleSubmit(submit)} noValidate>
            <div className="grid gap-4 md:grid-cols-3">
              <Input
                label="Name"
                placeholder="Customer name"
                error={errors.name?.message}
                {...register("name", { required: "Name is required." })}
              />
              <Input
                label="Email"
                type="email"
                placeholder="Email address"
                error={errors.email?.message}
                {...register("email", {
                  required: "Email is required.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email.",
                  },
                })}
              />
              <Input
                label="Phone"
                inputMode="numeric"
                placeholder="10-digit phone"
                error={errors.phone?.message}
                {...register("phone", {
                  required: "Phone is required.",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Phone must be exactly 10 digits.",
                  },
                })}
              />
            </div>
            <Button className="mt-5 w-full">Save Customer</Button>
          </form>
        </section>
        <div className="mb-4 mt-8 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold">
            <Users size={17} className="text-primary" />
            Customers
          </h2>
          <span className="text-xs font-semibold text-muted">
            {customers.length} total
          </span>
        </div>
        <div className="space-y-3">
          {customers.map((customer) => (
            <CustomerCard key={customer.id} customer={customer} />
          ))}
        </div>
      </div>
    </main>
  );
}
