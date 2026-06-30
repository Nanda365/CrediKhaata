import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { WalletCards } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Input from "../components/Input";
import Button from "../components/Button";
export default function Signup() {
  const { signup } = useAuth(),
    navigate = useNavigate(),
    {
      register,
      handleSubmit,
      watch,
      formState: { errors },
    } = useForm();
  const submit = (data) => {
    try {
      signup(data.email, data.password);
      toast.success("Account created. You are signed in.");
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
        <h1 className="text-2xl font-extrabold">Create Account</h1>
        <p className="mt-1 text-sm font-medium text-muted">
          Start managing credit with confidence.
        </p>
        <form
          onSubmit={handleSubmit(submit)}
          className="mt-7 space-y-4"
          noValidate
        >
          <Input
            label="Email"
            type="email"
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
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required.",
              minLength: {
                value: 4,
                message: "Password must be at least 4 characters.",
              },
            })}
          />
          <Input
            label="Confirm Password"
            type="password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword", {
              required: "Please confirm your password.",
              validate: (v) =>
                v === watch("password") || "Passwords do not match.",
            })}
          />
          <Button className="w-full">Sign up</Button>
        </form>
        <p className="mt-5 text-center text-xs font-medium text-muted">
          Already registered?{" "}
          <Link to="/login" className="font-bold text-primary hover:underline">
            Back to login
          </Link>
        </p>
      </section>
    </main>
  );
}
