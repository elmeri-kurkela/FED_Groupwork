import { mockComics } from "../../types"
import DashBoardCard from "./DashBoardCard"

const inventoryCount = mockComics.reduce(
  (total, comic) => total + comic.stock,
  0,
)

const CatalogueCard = () => (
  <DashBoardCard
    title="Catalogue"
    value={inventoryCount}
    description="Items in inventory"
  />
)

export default CatalogueCard
