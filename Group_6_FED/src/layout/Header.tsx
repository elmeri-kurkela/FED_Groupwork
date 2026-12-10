import { Link } from "react-router"
import styles from "./Header.module.css"

const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <Link to="/">Dashboard</Link>
        <Link to="/customers">Customers</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/catalogue">Catalogue</Link>
      </nav>
    </header>
  )
}

export default Header
