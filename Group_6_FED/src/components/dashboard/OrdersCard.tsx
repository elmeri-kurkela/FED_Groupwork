import DashboardCard from "./DashBoardCard"
import { mockOrders } from "../../types"

const OrdersCard = () => (
  <DashboardCard title="Orders" value={mockOrders.length} description="Total orders" />
)

export default OrdersCard
