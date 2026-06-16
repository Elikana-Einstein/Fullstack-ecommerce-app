import Hero from './pages/Hero'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'
import { Routes, Route } from "react-router-dom";
import Collection from './pages/Collection';
import About from './pages/About';
import Contact from './pages/Contact';
import AuthPage from './pages/Login';
import Product from './pages/Product';
import {Toaster} from 'react-hot-toast'
import Cart from './pages/Cart';
import CheckoutPage from './pages/CheckoutPage';
const App = () => {
  return (
    <div>
      <Toaster/>
        <Navbar/>
         <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/collection/:id" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>
      <hr className="mt-10"/>
      <Footer/>
    </div>
  )
}

export default App