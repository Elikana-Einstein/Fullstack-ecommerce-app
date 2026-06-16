import { useNavigate } from 'react-router-dom'
import {products} from '../assets/assets'
const Cart = () => {
  const currency = 'ksh'
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12">

        {/* Heading */}
        <div className="flex items-center gap-4 mb-12">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 whitespace-nowrap">Your Cart</h1>
          <hr className="w-full border-gray-200" />
        </div>

        <div className="flex flex-col lg:flex-row gap-12">

          {/* Cart Items */}
          <div className="flex-1 flex flex-col divide-y divide-gray-100">
            {products.slice(5,10).map((product) => (
              <div key={product._id} className="flex gap-5 py-6">

                {/* Image */}
                <img
                  src={product.image[0]}
                  alt={product.name}
                  className="w-24 h-24 object-cover rounded-lg shrink-0"
                />

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">{product.name}</h3>
                      <p className="text-xs text-gray-400 mt-0.5">Size: M</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">
                       <span className='text-sm text-gray-400'>{currency}</span> {product.price}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity */}
                    <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                      <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors text-lg">−</button>
                      <span className="w-8 text-center text-sm text-gray-700">1</span>
                      <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors text-lg">+</button>
                    </div>

                    {/* Remove */}
                    <button className="text-xs text-gray-400 hover:text-red-500 underline underline-offset-2 transition-colors">
                      Remove
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-80 shrink-0">
            <div className="bg-gray-50 rounded-2xl px-6 py-8 flex flex-col gap-5 sticky top-8">
              <h2 className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Order Summary</h2>

              <div className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>{currency}84.00</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Tax</span>
                  <span>{currency}6.72</span>
                </div>
              </div>

              <hr className="border-gray-200" />

              <div className="flex justify-between text-sm font-semibold text-gray-900">
                <span>Total</span>
                <span>{currency}90.72</span>
              </div>

              {/* Promo Code */}
              <div className="flex">
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 border border-gray-200 border-r-0 rounded-l-full px-4 py-2.5 text-sm text-gray-700 placeholder-gray-300 outline-none focus:border-gray-400 bg-white transition-all"
                />
                <button className="bg-gray-900 text-white text-sm px-5 py-2.5 rounded-r-full hover:bg-gray-700 transition-all">
                  Apply
                </button>
              </div>

              <button onClick={()=>navigate('/checkout')} className="w-full bg-gray-900 text-white text-sm font-medium py-3.5 rounded-full hover:bg-gray-700 transition-all">
                Checkout
              </button>

              <p className="text-xs text-gray-400 text-center">
                Taxes and shipping calculated at checkout
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Cart