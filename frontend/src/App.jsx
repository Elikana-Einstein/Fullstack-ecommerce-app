import Hero from './pages/Hero'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'
import { Routes, Route } from "react-router-dom";
import Collection from './pages/Collection';
import About from './pages/About';
import Contact from './pages/Contact';
import AuthPage from './pages/Login';
const App = () => {
  return (
    <div>
        <Navbar/>
         <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<AuthPage />} />
      </Routes>
      <hr className="mt-10"/>
      <Footer/>
    </div>
  )
}

export default App