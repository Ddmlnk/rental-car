"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={css.header}>
      <div className={css.container}>
        <Link href="/" className={css.logo}>
          Rental<span className={css.accent}>Car</span>
        </Link>
        <nav>
          <ul className={css.navList}>
            <li>
              <Link
                href="/"
                className={pathname === "/" ? css.navItemActive : css.navItem}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/catalog"
                className={
                  pathname === "/catalog" ? css.navItemActive : css.navItem
                }
              >
                Catalog
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
