import Hero from './pages/Hero'
import { Routes, Route } from "react-router-dom";
import Collection from './pages/Collection';
import About from './pages/About';
import Contact from './pages/Contact';
import AuthPage from './pages/Login';
import Product from './pages/Product';
import {Toaster} from 'react-hot-toast'
import Cart from './pages/Cart';
import CheckoutPage from './pages/CheckoutPage';
import UserLayout from './UserLayout'
import AdminLayout from './AdminLayout'
import Login from './admin frontend/pages/Login'
import Home from './admin frontend/pages/Home'
const App = () => {
  return (
    <div>
      <Toaster/>
         <Routes>
      <Route path='' element={<UserLayout/>}>

        <Route path="/" element={<Hero />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/collection/:id" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        </Route>
        <Route path='/admin' element={<AdminLayout/>}>
            <Route path='auth' element={<Login/>}/>
            <Route path='home/*' element={<Home/>}/>
          </Route>
      </Routes>
    </div>
  )
}

export default App