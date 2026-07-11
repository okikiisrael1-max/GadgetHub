import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import  Home  from "./pages/Home"
import Products from "./pages/Products"
import ProductDetails from "./pages/ProductDetails"
import Profile from "./pages/Profile"
import ContactPage from './pages/ContactPage'
import DashBoard from "./pages/admin/DashBoard"
import UploadProduct from "./pages/admin/UploadProduct"
import Login from './pages/Login'
import SignUp from './pages/SignUp'

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/products/:_id" element={<ProductDetails/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/dashboard" element={<DashBoard/>}/>
        <Route path="/upload" element={<UploadProduct/>}/>
        <Route path="/upload/:productId" element={<UploadProduct/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/contact" element={<ContactPage/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App