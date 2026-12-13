import type { Metadata } from "next";
import Link from "next/link";
import css from "./not-found.module.css";

export const metadata: Metadata = {
  title: "RentalCar — Page not found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className={css.section}>
      <h1 className={css.title}>Page not found</h1>
      <p className={css.text}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/catalog" className={css.button}>
        Go to catalog
      </Link>
    </main>
  );
}
