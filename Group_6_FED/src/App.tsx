import { Route, Routes } from "react-router"
import Catalogue from "./pages/Catalogue"
import Customers from "./pages/Customers"
import Dashboard from "./pages/Dashboard"
import Orders from "./pages/Orders"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/catalogue" element={<Catalogue />} />
    </Routes>
  )
}

export default App
