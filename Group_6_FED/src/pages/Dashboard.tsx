import CatalogueCard from "../components/dashboard/CatalogueCard"
import CustomersCard from "../components/dashboard/CustomersCard"
import OrdersCard from "../components/dashboard/OrdersCard"
import DataLoading from "../components/ui/DataLoading"
import { useAppContext } from "../context/useAppContext"
import styles from "./Dashboard.module.css"

const Dashboard = () => {
  const { isLoading } = useAppContext()

  return (
    <main className={styles.dashboard}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Overview</p>
        <h1>Dashboard</h1>
        <p className={styles.description}>A quick look at your store.</p>
      </div>

      {isLoading ? (
        <DataLoading />
      ) : (
        <div className={styles.grid}>
          <CustomersCard />
          <OrdersCard />
          <CatalogueCard />
        </div>
      )}
    </main>
  )
}

export default Dashboard
