import { Link } from "react-router-dom";
import { CircleOff } from "lucide-react";
import Button from "../components/Button";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-app p-4 text-center dark:bg-night">
      <div>
        <CircleOff size={44} className="mx-auto text-primary" />
        <p className="mt-5 text-xs font-bold uppercase tracking-[.2em] text-primary">
          404 error
        </p>
        <h1 className="mt-2 text-3xl font-extrabold">Page not found</h1>
        <p className="mt-2 text-sm text-muted">
          The page you requested does not exist.
        </p>
        <Link to="/">
          <Button className="mt-6">Go to Dashboard</Button>
        </Link>
      </div>
    </main>
  );
}
