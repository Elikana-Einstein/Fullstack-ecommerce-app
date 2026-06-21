import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import Products from './Products'
import ProductPage from './ProductPage'
import Order from './Order'
import { Routes, Route } from "react-router-dom"

const Home = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth < 768
            setIsMobile(mobile)

            if (!mobile) {
                setSidebarOpen(false)
            }
        }

        handleResize()

        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
        }
    }, [])

    return (
        <div className="flex min-h-screen">

            {isMobile && (
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="fixed top-4 left-4 z-50 bg-white rounded-lg w-10 h-10 shadow"
                >
                    ☰
                </button>
            )}

            {isMobile && sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
                />
            )}

            <div
                className="shrink-0"
                style={{
                    position: isMobile ? "fixed" : "sticky",
                    top: 0,
                    height: "100vh",
                    zIndex: isMobile ? 50 : undefined,
                    transform: isMobile
                        ? sidebarOpen
                            ? "translateX(0)"
                            : "translateX(-100%)"
                        : "none",
                    transition: "transform .25s ease"
                }}
            >
                <Sidebar
                    onClose={() => setSidebarOpen(false)}
                    isMobile={isMobile}
                />
            </div>


            <main className="flex-1 p-10 min-w-0">
                <Routes>
                    <Route path="add" element={<ProductPage />} />
                    <Route path="products" element={<Products />} />
                    <Route path="orders" element={<Order />} />
                </Routes>
            </main>

        </div>
    )
}

export default Home