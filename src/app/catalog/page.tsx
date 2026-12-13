import type { Metadata } from "next";
import CatalogList from "@/components/CatalogList/CatalogList";
import css from "./page.module.css";
export const metadata: Metadata = {
  title: "RentalCar — Catalog",
  description: "Browse our catalog of rental cars and find your perfect ride.",
};

export default function CatalogPage() {
  return (
    <main className={css.section}>
      <h1 className={css.visuallyHidden}>Car catalog</h1>
      <CatalogList />
    </main>
  );
}
