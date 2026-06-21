import { assets } from '../assets/assets'
import ProductCard from '../components/ProductCard'
import { useStore } from '../store/useStore'
import {useEffect,useState} from 'react'
import axios from 'axios'
const Collection = () => {
    const {searchBar,url,image_url} = useStore();
    const [products,setProducts]=useState([]);
    useEffect(()=>{
      const getAllProducts = async()=>{
        const products = await axios.get(`${url}/products`);
        setProducts(products.data.data)
      }
      getAllProducts();

    },[])
    useEffect(()=>{
      console.log(products);
      
    },[products])
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8">

        {/* Search Bar */}
        <div className={`${searchBar? 'flex':'hidden'}  items-center  gap-3 border border-gray-200 rounded-full px-5 py-2.5 w-full max-w-sm mx-auto mb-8 bg-gray-50 focus-within:bg-white focus-within:border-gray-400 transition-all`}>
          <input
            type="text"
            placeholder="Search products..."
            className="w-full bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
          />
          <img src={assets.search_icon} alt="search" className="w-4 h-4 opacity-40" />
        </div>

        <div className="flex gap-8">

          {/* Filters */}
          <aside className="hidden sm:flex flex-col gap-4 w-44 shrink-0">
            <h1 className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Filters</h1>

            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <h2 className="text-xs font-semibold tracking-widest text-gray-500 uppercase px-4 py-3 bg-gray-50 border-b border-gray-200">
                Categories
              </h2>
              <div className="flex flex-col px-4 py-3 gap-2">
                {['Men', 'Women', 'Kids'].map(cat => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-gray-800 cursor-pointer" />
                    <span className="text-sm text-gray-500 group-hover:text-gray-800 transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <h2 className="text-xs font-semibold tracking-widest text-gray-500 uppercase px-4 py-3 bg-gray-50 border-b border-gray-200">
                Types
              </h2>
              <div className="flex flex-col px-4 py-3 gap-2">
                {['Top wear', 'Bottom wear', 'Winter wear'].map(type => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-gray-800 cursor-pointer" />
                    <span className="text-sm text-gray-500 group-hover:text-gray-800 transition-colors">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Collection */}
          <main className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <h1 className="text-lg font-semibold tracking-tight text-gray-900">All Collections</h1>
                <hr className="w-10 border-gray-300" />
              </div>
              <select className="text-sm border border-gray-200 rounded-full px-4 py-2 bg-white text-gray-600 outline-none cursor-pointer hover:border-gray-400 transition-all">
                <option>Sort by</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </main>

        </div>
      </div>
    </div>
  )
}

export default Collection