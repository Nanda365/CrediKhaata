import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { WalletCards } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Input from "../components/Input";
import Button from "../components/Button";
export default function Login() {
  const { login } = useAuth(),
    navigate = useNavigate(),
    {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
    } = useForm({ defaultValues: { email: "", password: "" } });
  const submit = async (data) => {
    try {
      login(data.email, data.password);
      toast.success("Login Successful");
      navigate("/");
    } catch (e) {
      toast.error(e.message);
    }
  };
  return (
    <main className="grid min-h-screen place-items-center bg-app p-4 dark:bg-night">
      <section className="page-enter w-full max-w-[420px] rounded-2xl border bg-white p-7 shadow-soft sm:p-9 dark:border-white/10 dark:bg-night-card">
        <div className="mb-7 flex items-center gap-2 text-base font-extrabold">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-white">
            <WalletCards size={18} />
          </span>
          Credi<span className="-ml-2 text-primary">Khaata</span>
        </div>
        <h1 className="text-2xl font-extrabold">Welcome Back</h1>
        <p className="mt-1 text-sm font-medium text-muted">
          Sign in to manage your customer ledger.
        </p>
        <form
          onSubmit={handleSubmit(submit)}
          className="mt-7 space-y-4"
          noValidate
        >
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address.",
              },
            })}
          />
          <Input
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required.",
              minLength: {
                value: 4,
                message: "Password must be at least 4 characters.",
              },
            })}
          />
          <Button className="w-full" disabled={isSubmitting}>
            Login
          </Button>
        </form>
        <p className="mt-5 text-center text-xs font-medium text-muted">
          No account?{" "}
          <Link className="font-bold text-primary hover:underline" to="/signup">
            Sign up
          </Link>
        </p>
        <p className="mt-4 text-center text-[10px] font-medium text-gray-400">
          Demo: demo@credikhaata.com / demo123
        </p>
      </section>
    </main>
  );
}
