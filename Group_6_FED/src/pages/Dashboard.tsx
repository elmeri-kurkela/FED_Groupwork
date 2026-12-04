import CatalogueCard from "../components/dashboard/CatalogueCard"
import CustomersCard from "../components/dashboard/CustomersCard"
import OrdersCard from "../components/dashboard/OrdersCard"

const Dashboard = () => {
  return (
    <main className="dashboard">
      <h1>Dashboard</h1>

      <div className="dashboard-grid">
        <CustomersCard />
        <OrdersCard />
        <CatalogueCard />
      </div>
    </main>
  )
}

export default Dashboard
