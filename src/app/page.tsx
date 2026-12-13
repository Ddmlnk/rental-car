import Link from "next/link";
import css from "./page.module.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RentalCar — Home",
  description: "Reliable and budget-friendly car rentals for any journey.",
};

export default function Home() {
  return (
    <main>
      <section className={css.hero}>
        <div className={css.content}>
          <h1 className={css.pageTitle}>Find your perfect rental car</h1>
          <p className={css.pageText}>
            Reliable and budget-friendly rentals for any journey
          </p>
          <Link href="/catalog" className={css.catalogBtn}>
            View Catalog
          </Link>
        </div>
      </section>
    </main>
  );
}
