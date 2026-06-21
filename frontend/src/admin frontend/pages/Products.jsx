import { useState, useMemo } from 'react'
import { products as initialProducts } from '../../assets/assets'
import { Pencil, Trash2, Search, ChevronLeft, ChevronRight, X, AlertTriangle, Tag, Package } from 'lucide-react'

const PAGE_SIZE = 8
const LOW_STOCK_THRESHOLD = 10

const Products = () => {
    const [products, setProducts] = useState(initialProducts)
    const [search, setSearch] = useState('')
    const [categoryFilter, setCategoryFilter] = useState('all')
    const [stockFilter, setStockFilter] = useState('all')
    const [page, setPage] = useState(1)
    const [quickEdit, setQuickEdit] = useState(null)
    const [deleteConfirm, setDeleteConfirm] = useState(null)
    const [toast, setToast] = useState(null)

    const categories = useMemo(() => {
        const cats = [...new Set(initialProducts.map(p => p.category).filter(Boolean))]
        return cats
    }, [])

    const filtered = useMemo(() => {
        let list = products

        if (search.trim()) {
            const q = search.toLowerCase()
            list = list.filter(p =>
                p.name?.toLowerCase().includes(q) ||
                p.category?.toLowerCase().includes(q)
            )
        }

        if (categoryFilter !== 'all') {
            list = list.filter(p => p.category === categoryFilter)
        }

        if (stockFilter === 'low') {
            list = list.filter(p => (p.stock ?? p.item_stockSize ?? 0) <= LOW_STOCK_THRESHOLD && (p.stock ?? p.item_stockSize ?? 0) > 0)
        } else if (stockFilter === 'out') {
            list = list.filter(p => (p.stock ?? p.item_stockSize ?? 0) === 0)
        } else if (stockFilter === 'ok') {
            list = list.filter(p => (p.stock ?? p.item_stockSize ?? 0) > LOW_STOCK_THRESHOLD)
        }

        return list
    }, [products, search, categoryFilter, stockFilter])

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const lowStockCount = products.filter(p => {
        const s = p.stock ?? p.item_stockSize ?? 0
        return s > 0 && s <= LOW_STOCK_THRESHOLD
    }).length
    const outOfStockCount = products.filter(p => (p.stock ?? p.item_stockSize ?? 0) === 0).length

    const handleDelete = (id) => {
        setProducts(prev => prev.filter(p => p.id !== id))
        setDeleteConfirm(null)
        showToast('Product deleted')
        if (paginated.length === 1 && page > 1) setPage(p => p - 1)
    }

    const openQuickEdit = (product) => {
        setQuickEdit({
            product,
            stock: product.stock ?? product.item_stockSize ?? 0,
            discount: product.discount ?? product.item_discount ?? 0
        })
    }

    const saveQuickEdit = () => {
        setProducts(prev => prev.map(p =>
            p.id === quickEdit.product.id
                ? { ...p, stock: Number(quickEdit.stock), item_stockSize: Number(quickEdit.stock), discount: Number(quickEdit.discount), item_discount: Number(quickEdit.discount) }
                : p
        ))
        setQuickEdit(null)
        showToast('Product updated')
    }

    const showToast = (msg) => {
        setToast(msg)
        setTimeout(() => setToast(null), 2500)
    }

    const stockBadge = (stock) => {
        const s = Number(stock ?? 0)
        if (s === 0) return <span className="inline-flex items-center px-2 py-0.5 bg-red-50 text-red-700 text-xs font-medium rounded">Out of stock</span>
        if (s <= LOW_STOCK_THRESHOLD) return <span className="inline-flex items-center px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-medium rounded">Low · {s}</span>
        return <span className="inline-flex items-center px-2 py-0.5 bg-green-50 text-green-700 text-xs font-medium rounded">{s} in stock</span>
    }

    const finalPrice = (price, discount) => {
        const p = Number(price ?? 0)
        const d = Number(discount ?? 0)
        return (p * (1 - d / 100)).toFixed(2)
    }

    return (
        <div className="py-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3 mb-6 flex-wrap">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-950">Inventory</h1>
                    <p className="text-xs text-gray-500 mt-0.5">{products.length} products total</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {lowStockCount > 0 && (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
                            <AlertTriangle size={13} />
                            {lowStockCount} low stock
                        </div>
                    )}
                    {outOfStockCount > 0 && (
                        <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                            <Package size={13} />
                            {outOfStockCount} out of stock
                        </div>
                    )}
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex gap-2 mb-4 flex-wrap">
                <div className="relative flex-1 min-w-48">
                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input
                        type="text"
                        placeholder="Search products…"
                        value={search}
                        onChange={e => { setSearch(e.target.value); setPage(1) }}
                        className="w-full pl-8 pr-8 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-200"
                    />
                    {search && (
                        <button 
                            onClick={() => { setSearch(''); setPage(1) }} 
                            className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center p-1 text-gray-400 hover:text-gray-600"
                        >
                            <X size={13} />
                        </button>
                    )}
                </div>

                <select
                    value={categoryFilter}
                    onChange={e => { setCategoryFilter(e.target.value); setPage(1) }}
                    className="px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-200"
                >
                    <option value="all">All categories</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                <select
                    value={stockFilter}
                    onChange={e => { setStockFilter(e.target.value); setPage(1) }}
                    className="px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-200"
                >
                    <option value="all">All stock</option>
                    <option value="ok">In stock</option>
                    <option value="low">Low stock (≤{LOW_STOCK_THRESHOLD})</option>
                    <option value="out">Out of stock</option>
                </select>
            </div>

            {/* Table */}
            <div className="border border-gray-200 rounded-xl overflow-hidden">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                            <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12"></th>
                            <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                            <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                            <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Discount</th>
                            <th className="px-4 py-2.5 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                            <th className="px-4 py-2.5 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginated.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="px-4 py-12 text-center text-sm text-gray-400">No products match your filters</td>
                            </tr>
                        ) : paginated.map((product) => {
                            const stock = product.stock ?? product.item_stockSize ?? 0
                            const discount = product.discount ?? product.item_discount ?? 0
                            const price = product.price ?? product.item_price ?? 0
                            return (
                                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                                    <td className="px-4 py-3">
                                        <img
                                            src={Array.isArray(product.image) ? product.image[0] : product.image}
                                            alt={product.name}
                                            className="w-10 h-10 object-cover rounded-lg border border-gray-200"
                                            onError={e => { e.target.src = 'https://via.placeholder.com/40' }}
                                        />
                                    </td>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{product.name}</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">{product.category || '—'}</span>
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <div className="flex flex-col gap-0.5">
                                            <span className="font-semibold text-gray-900">${finalPrice(price, discount)}</span>
                                            {discount > 0 && (
                                                <span className="text-xs text-gray-400 line-through">${Number(price).toFixed(2)}</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        {discount > 0
                                            ? <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 rounded text-xs font-medium"><Tag size={11} /> {discount}%</span>
                                            : <span className="text-gray-300 text-xs">—</span>
                                        }
                                    </td>
                                    <td className="px-4 py-3">{stockBadge(stock)}</td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex gap-1.5 justify-end">
                                            <button
                                                className="inline-flex items-center gap-1 px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition"
                                                onClick={() => openQuickEdit(product)}
                                                title="Quick edit"
                                            >
                                                <Pencil size={13} />
                                                Edit
                                            </button>
                                            <button
                                                className="inline-flex items-center px-2 py-1.5 border border-gray-200 rounded-lg text-red-600 hover:bg-red-50 transition"
                                                onClick={() => setDeleteConfirm(product)}
                                                title="Delete"
                                            >
                                                <Trash2 size={13} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4 flex-wrap gap-2">
                <span className="text-xs text-gray-500">
                    {filtered.length === 0 ? '0' : `${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, filtered.length)}`} of {filtered.length}
                </span>
                <div className="flex gap-1 items-center">
                    <button
                        className="inline-flex items-center px-2 py-1.5 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        onClick={() => setPage(p => Math.max(1, p - 1))}
                        disabled={page === 1}
                    >
                        <ChevronLeft size={14} />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter(n => n === 1 || n === totalPages || Math.abs(n - page) <= 1)
                        .reduce((acc, n, i, arr) => {
                            if (i > 0 && n - arr[i - 1] > 1) acc.push('…')
                            acc.push(n)
                            return acc
                        }, [])
                        .map((n, i) =>
                            n === '…'
                                ? <span key={`dots-${i}`} className="px-1 text-xs text-gray-400">…</span>
                                : <button
                                    key={n}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                                        n === page
                                            ? 'bg-gray-900 text-white border border-gray-900'
                                            : 'border border-gray-200 text-gray-700 hover:bg-gray-50'
                                    }`}
                                    onClick={() => setPage(n)}
                                >{n}</button>
                        )
                    }
                    <button
                        className="inline-flex items-center px-2 py-1.5 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                    >
                        <ChevronRight size={14} />
                    </button>
                </div>
            </div>

            {/* Quick Edit Modal */}
            {quickEdit && (
                <div 
                    className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/35 backdrop-blur-sm"
                    onClick={() => setQuickEdit(null)}
                >
                    <div 
                        className="w-full max-w-sm bg-white rounded-2xl border border-gray-200 overflow-hidden"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between px-5 pt-5">
                            <div>
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Quick edit</p>
                                <h2 className="text-base font-semibold text-gray-900 mt-1">{quickEdit.product.name}</h2>
                            </div>
                            <button 
                                className="flex items-center justify-center w-6 h-6 rounded-lg text-gray-400 hover:bg-gray-100 transition"
                                onClick={() => setQuickEdit(null)}
                            >
                                <X size={16} />
                            </button>
                        </div>

                        <div className="px-5 py-4 space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Stock quantity</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={quickEdit.stock}
                                    onChange={e => setQuickEdit(q => ({ ...q, stock: e.target.value }))}
                                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-200"
                                    autoFocus
                                />
                                {Number(quickEdit.stock) === 0 && (
                                    <p className="text-xs text-red-600 mt-2">⚠ This will mark the product as out of stock</p>
                                )}
                                {Number(quickEdit.stock) > 0 && Number(quickEdit.stock) <= LOW_STOCK_THRESHOLD && (
                                    <p className="text-xs text-amber-600 mt-2">Stock is below {LOW_STOCK_THRESHOLD} — will be flagged as low</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Discount (%)</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={quickEdit.discount}
                                    onChange={e => setQuickEdit(q => ({ ...q, discount: e.target.value }))}
                                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-200"
                                />
                                {Number(quickEdit.discount) > 0 && (
                                    <p className="text-xs text-green-600 mt-2">
                                        Final price: ${finalPrice(quickEdit.product.price ?? quickEdit.product.item_price ?? 0, quickEdit.discount)}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-2 justify-end px-5 py-3 border-t border-gray-100">
                            <button 
                                className="px-4 py-2 text-sm font-medium border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                                onClick={() => setQuickEdit(null)}
                            >
                                Cancel
                            </button>
                            <button 
                                className="px-4 py-2 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition"
                                onClick={saveQuickEdit}
                            >
                                Save changes
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirm Modal */}
            {deleteConfirm && (
                <div 
                    className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/35 backdrop-blur-sm"
                    onClick={() => setDeleteConfirm(null)}
                >
                    <div 
                        className="w-full max-w-sm bg-white rounded-2xl border border-gray-200 overflow-hidden"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex items-start justify-between px-5 pt-5">
                            <h2 className="text-base font-semibold text-red-600">Delete product?</h2>
                            <button 
                                className="flex items-center justify-center w-6 h-6 rounded-lg text-gray-400 hover:bg-gray-100 transition"
                                onClick={() => setDeleteConfirm(null)}
                            >
                                <X size={16} />
                            </button>
                        </div>
                        <div className="px-5 py-4">
                            <p className="text-sm text-gray-600 leading-relaxed">
                                <strong>{deleteConfirm.name}</strong> will be permanently removed from inventory. This cannot be undone.
                            </p>
                        </div>
                        <div className="flex gap-2 justify-end px-5 py-3 border-t border-gray-100">
                            <button 
                                className="px-4 py-2 text-sm font-medium border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                                onClick={() => setDeleteConfirm(null)}
                            >
                                Cancel
                            </button>
                            <button 
                                className="px-4 py-2 text-sm font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                onClick={() => handleDelete(deleteConfirm.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast */}
            {toast && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg z-50 pointer-events-none">
                    {toast}
                </div>
            )}
        </div>
    )
}

export default Products