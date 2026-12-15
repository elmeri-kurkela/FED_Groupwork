import DashboardCard from "./DashBoardCard"
import { useAppContext } from "../../context/useAppContext"

const OrdersCard = () => {
  const { orders } = useAppContext()

  return (
    <DashboardCard
      title="Orders"
      value={orders.length}
      description="Total orders"
    />
  )
}

export default OrdersCard
