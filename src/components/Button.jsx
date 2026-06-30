export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    dark: "bg-ink text-white hover:bg-black dark:bg-primary dark:hover:bg-primary-hover",
    outline:
      "border border-line bg-white text-ink hover:bg-app dark:border-white/10 dark:bg-transparent dark:text-white dark:hover:bg-white/5",
  };
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold shadow-sm transition duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
