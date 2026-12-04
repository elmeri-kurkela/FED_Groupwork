import { Route, Routes } from "react-router"
import Layout from "./layout/Layout"
import Catalogue from "./pages/Catalogue"
import Customers from "./pages/Customers"
import Dashboard from "./pages/Dashboard"
import Orders from "./pages/Orders"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="customers" element={<Customers />} />
        <Route path="orders" element={<Orders />} />
        <Route path="catalogue" element={<Catalogue />} />
      </Route>
    </Routes>
  )
}

export default App
