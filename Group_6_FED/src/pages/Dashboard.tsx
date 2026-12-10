import CatalogueCard from "../components/dashboard/CatalogueCard"
import CustomersCard from "../components/dashboard/CustomersCard"
import OrdersCard from "../components/dashboard/OrdersCard"
import styles from "./Dashboard.module.css"

const Dashboard = () => {
  return (
    <main className={styles.dashboard}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Overview</p>
        <h1>Dashboard</h1>
        <p className={styles.description}>A quick look at your store.</p>
      </div>

      <div className={styles.grid}>
        <CustomersCard />
        <OrdersCard />
        <CatalogueCard />
      </div>
    </main>
  )
}

export default Dashboard
