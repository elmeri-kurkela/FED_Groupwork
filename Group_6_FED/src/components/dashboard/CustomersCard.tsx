import DashboardCard from "./DashBoardCard"
import { mockCustomers } from "../../types"

const CustomersCard = () => (
  <DashboardCard
    title="Customers"
    value={mockCustomers.length}
    description="Total customers"
  />
)

export default CustomersCard
