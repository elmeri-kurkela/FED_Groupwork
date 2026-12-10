import { Link } from "react-router"
import styles from "./Footer.module.css"

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.name}>Comic store dashboard</span>
          <span className={styles.caption}>
            Manage your customers, orders, and catalogue.
          </span>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          <Link to="/">Dashboard</Link>
          <Link to="/customers">Customers</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/catalogue">Catalogue</Link>
        </nav>

        <p className={styles.copyright}>
          {" "}
          {new Date().getFullYear()} Comic store dashboard
        </p>
      </div>
    </footer>
  )
}

export default Footer
