import  { useState } from 'react'
import { products } from '../assets/assets'

const Product = () => {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const product = products[1];
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Images */}
          <div className="flex flex-col-reverse sm:flex-row gap-4 lg:w-1/2">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-y-auto">
              {product.image.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={product.name}
                  onClick={() => setSelectedImage(index)}
                  className={`w-16 h-16 object-cover rounded-lg cursor-pointer shrink-0 transition-all border-2 ${
                    selectedImage === index
                      ? 'border-gray-900'
                      : 'border-transparent hover:border-gray-300'
                  }`}
                />
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1">
              <img
                src={product.image[selectedImage]}
                alt={product.name}
                className="w-full aspect-square object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-5 lg:w-1/2">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-gray-900">{product.name}</h3>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mt-2">
                {[1,2,3,4].map(i => (
                  <svg key={i} className="w-4 h-4 text-gray-800 fill-gray-800" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
                <svg className="w-4 h-4 text-gray-300 fill-gray-300" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <span className="text-sm text-gray-400 ml-1">(122 reviews)</span>
              </div>
            </div>

            <p className="text-2xl font-semibold text-gray-900">${product.price}</p>

            <p className="text-sm text-gray-500 leading-relaxed">{product.description}</p>

            <hr className="border-gray-100" />

            {/* Size */}
            <div>
              <h2 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">Select Size</h2>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 text-sm rounded-lg border transition-all ${
                      selectedSize === size
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-200 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <button className="w-full bg-gray-900 text-white text-sm font-medium py-3.5 rounded-full hover:bg-gray-700 transition-all mt-1">
              Add to Cart
            </button>

            <hr className="border-gray-100" />

            {/* Perks */}
            <div className="flex flex-col gap-2.5">
              {[
                { icon: '✓', text: '100% Satisfaction Guarantee' },
                { icon: '✓', text: 'Free shipping on orders over $50' },
                { icon: '✓', text: 'Easy 30-day returns' },
              ].map((perk) => (
                <div key={perk.text} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-gray-100 text-gray-700 text-xs flex items-center justify-center font-semibold shrink-0">
                    {perk.icon}
                  </span>
                  <p className="text-sm text-gray-500">{perk.text}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Product