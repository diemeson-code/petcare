
import Link from "next/link";
import {
  PawPrint,
  CalendarDays,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";

import styles from "../styles/layout.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Link
          href="/"
          className={styles.logo}
          aria-label="PetCare - Página inicial"
        >
          <span className={styles.logoIcon}>
            <PawPrint size={25} strokeWidth={2.4} />
          </span>

          <span className={styles.logoText}>
            Pet<span>Care</span>
            <small>CUIDADO COM AMOR</small>
          </span>
        </Link>

        <nav
          className={styles.navigation}
          aria-label="Navegação principal"
        >
          <Link href="/" className={styles.navLink}>
            Início
          </Link>

          <Link href="/#formulario-agendamento" className={styles.navLink}>
            <CalendarDays size={17} />
            Agendamento
          </Link>

          <Link href="/dashboard" className={styles.dashboardLink}>
            <LayoutDashboard size={17} />
            Minha agenda
            <ArrowRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

