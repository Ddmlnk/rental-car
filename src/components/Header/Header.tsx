import Link from "next/link";
import css from "./Header.module.css";

export default function Header() {
  return (
    <header className={css.header}>
      <div className={css.container}>
        <Link href="/" className={css.logo}>
          Rental <span className={css.accent}>Car</span>
        </Link>
        <nav>
          <ul className={css.navList}>
            <li className={css.navItem}>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/catalog" className={css.navItem}>
                Catalog
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
