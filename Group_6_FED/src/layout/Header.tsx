import styles from "./Header.module.css";
import { NavLink } from "react-router";

const Header = () => {
  return (
    <header className={styles.header}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>
      <nav className={styles.nav} aria-label="Main navigation">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/customers">Customers</NavLink>
        <NavLink to="/orders">Orders</NavLink>
        <NavLink to="/catalogue">Catalogue</NavLink>
      </nav>
    </header>
  );
};

export default Header;
