import { Package, Plus, ShoppingBag, ShieldCheck, X } from 'lucide-react'
import { Link } from 'react-router-dom'
const Sidebar = ({ onClose, isMobile }) => {
  return (
    <aside className="flex flex-col w-64 h-screen px-5 py-8 overflow-y-auto bg-white border-r border-zinc-200 font-sans">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900 text-white font-bold text-lg">
            E
          </div>
          <span className="text-lg font-semibold text-zinc-900 tracking-tight">Commerce Admin</span>
        </div>

        {isMobile && (
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex flex-col justify-between flex-1 mt-8">
        <nav className="space-y-1">
          <Link to='/admin/home/products' className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg bg-zinc-100 text-zinc-950 transition-colors group">
            <Package className="w-5 h-5 text-zinc-900" />
            <span>Products</span>
          </Link>

          <Link to='/admin/home/add' className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950 transition-colors group">
            <Plus className="w-5 h-5 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
            <span>Add Product</span>
          </Link>

          <Link to='/admin/home/orders' className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950 transition-colors group">
            <ShoppingBag className="w-5 h-5 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
            <span>Orders</span>
            <span className="ml-auto bg-zinc-900 text-white text-xs font-semibold px-2 py-0.5 rounded-full">3</span>
          </Link>

          <Link to='/admin/home/admins' className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950 transition-colors group">
            <ShieldCheck className="w-5 h-5 text-zinc-400 group-hover:text-zinc-900 transition-colors" />
            <span>Manage Admins</span>
          </Link>
        </nav>

        <div className="pt-4 border-t border-zinc-200">
          <div className="flex items-center gap-3 px-2">
            <img
              className="object-cover w-9 h-9 rounded-full bg-zinc-200"
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
              alt="Avatar"
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-medium text-zinc-900 truncate">Alex Mwangi</span>
              <span className="text-xs text-zinc-500 truncate">alex@store.com</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar