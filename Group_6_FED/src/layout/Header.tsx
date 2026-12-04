import { Link } from "react-router"

const Header = () => {
  return (
    <header>
      <nav>
        <Link to="/">Dashboard</Link>
        <Link to="/customers">Customers</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/catalogue">Catalogue</Link>
      </nav>
    </header>
  )
}

export default Header
