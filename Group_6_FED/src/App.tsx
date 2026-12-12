import { Route, Routes } from "react-router"
import { CustomerListPage } from "./features/customers/CustomerListPage"
import Layout from "./layout/Layout"
import Catalogue from "./pages/Catalogue"
import Dashboard from "./pages/Dashboard"
import Orders from "./pages/Orders"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="customers" element={<CustomerListPage />} />
        <Route path="orders" element={<Orders />} />
        <Route path="catalogue" element={<Catalogue />} />
      </Route>
    </Routes>
  )
}

export default App
