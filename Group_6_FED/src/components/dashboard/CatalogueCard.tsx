import { useAppContext } from "../../context/useAppContext"
import DashBoardCard from "./DashBoardCard"

const CatalogueCard = () => {
  const { comics } = useAppContext()
  const inventoryCount = comics.reduce((total, comic) => total + comic.stock, 0)

  return (
    <DashBoardCard
      title="Catalogue"
      value={inventoryCount}
      description="Items in inventory"
    />
  )
}

export default CatalogueCard
