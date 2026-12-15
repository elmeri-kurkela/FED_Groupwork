import DashboardCard from "./DashBoardCard"
import { useAppContext } from "../../context/useAppContext"

const CustomersCard = () => {
  const { customers } = useAppContext()

  return (
    <DashboardCard
      title="Customers"
      value={customers.length}
      description="Total customers"
    />
  )
}

export default CustomersCard
