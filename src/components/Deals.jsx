import React from 'react'
import women1 from '../assets/women1.png'
import women2 from '../assets/women2.png'
import men2 from '../assets/men2.png'
import pants from '../assets/pants.png'
import { Star, Heart, RefreshCcw, ShoppingCart } from 'lucide-react'

const Deals = () => {
  const featuredProducts = [
    {name: 'falacata ground', price:'$105.00', oldPrice: '200.00',
      change: '+15%', image: women1, rating:5
    },
    {name: 'Ground round', price:'$152.00', oldPrice: '300.00',
      change: '+16%', image: women2, rating:4, discount: '-13%'
    },
    {name: 'falacata ground', price:'$110.00', oldPrice: '200.00',
      change: '+18%', image: men2, rating:5
    }
  ];

  const timerNumbers = ["216", "15", "45", "20"];
  const timerLabels = ["Days", "Hours", "Minutes", "Seconds"];
  return (
    <div className="grid md:grid-cols-2 gap-4 md:gap-6 p-4 md:p-6 bg-gray-50" data-aos-delay ='200'>
     <div className="bg-white rounded-xl md:p-6" data-aos= 'fade-right' data-aos-delay ='200'>
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">Deals of The Day</h2>
      <div className="flex flex-col sm:flex-row gap-4 items-start md:gap-6">
        <div className="relative w-full sm:w-48 flex justify-center" data-aos ='zoom-in' data-aos-delay = '300'>
          <img src= {pants} alt="products" />
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">-20%</span>
        </div>

        <div className="flex-1 text-center sm:text-left" data-aos='fade-up' data-aos-delay = '400'>
          <h3 className="text-lg md:text-xl font-semibold text-gray-800">
            Lastrami Deserunt
          </h3>
          <div className="flex text-yellow-400 text-sm my-1 justify-center sm:justify-start">
            {[...Array(5)] .map((_, i) => (
              <Star key = {i} className= 'w-4 h-4 fill-yellow-400 stroke-yellow-400'/>
            ))}
          </div>
          <p className="text-gray-500 text-xs md:text-sm mb-3 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium odit voluptatum natus asperiores magni.
          </p>
          <div className="flex items-center gap-3 mb-3 justify-center sm:justify-start">
            <span className="text-red-500 font-bold text-xl md:text-2xl">
              $45.70
            </span>
            <span className="text-gray-400 line-through text-sm">
              $60.00
            </span>
          </div>
          <div className="flex items-center gap-2 justify-center sm:justify-start flex-wrap">
            <button className="bg-gray-900 text-white px-4 md:px-5 py-4 rounded-lg flex items-center gap-2 text-xs md:text-sm hover:bg-gray-800 transition-all">
              <ShoppingCart size ={12} />
              Add to Cart
            </button>
            <button className="p-2 border rounded-lg hover:bg-gray-100 transition-all">
              <Heart size={16}/>
            </button>
            <button className="p-2 border rounded-lg hover:bg-gray-100 transition-all">
              <RefreshCcw size={16}/>
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-6 pt-4 border-t border-gray-100">
        {timerNumbers.map((num,  index) => (
          <div key={index} className="text-center">
            <div className="bg-gray-900 text-white px-3 py-2 rounded-lg min-w-12 md:min-w-15">
              <span className="text-lg md:text-2xl font-bold">
                {num}
              </span>
            </div>
            <span className="text-xs text-gray-500 mt-1 block">
              {timerLabels[index]}
            </span>
          </div>
        ))}
      </div>
     </div>
     {/* Right */}
     <div className="bg-white rounded-xl shadow p-4 md:p-6" data-aos= 'fade-down' data-aos-delay='200'>
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4" data-aos='fade-down'>
        Featured Products
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {featuredProducts.map((product, idx) => (
          <div key={idx} className="text-center" data-aos = 'zoom-in' data-aos-delay={300 + idx * 100}>
            <div className="relative h-32 flex justify-center">
              <img src={product.image} alt={product.name} className='rounded-lg h-32 object-contain' />
              {product.discount && (
                <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {product.discount}
                </span>
              )}
            </div>
            <h3 className="text-sm font-medium mt-3 text-gray-800">
              {product.name}
            </h3>
             <div className="flex text-yellow-400 text-sm my-1 justify-center">
            {[...Array(product.rating)] .map((_, i) => (
              <Star key = {i} className= 'w-3 h-3 fill-yellow-400 stroke-yellow-400'/>
            ))}
            {[...Array(5 - product.rating)] .map((_, i) => (
              <Star key = {i} className= 'w-3 h-3 fill-none stroke-yellow-400'/>
            ))}
          </div>

          <div className="flex justify-center gap-2 text-sm mb-2">
            <span className="text-red-500 font-black">
              {product.price}
            </span>
            <span className="text-gray-400 line-through text-xs">
              {product.oldPrice}
            </span>
          </div>
          <div className="flex justify-center gap-1">
            <button className="text-xs border px-2 py-1 rounded hover:bg-gray-100 flex items-center gap-1 transition-all">
             <ShoppingCart size={12} />
              Add
            </button>
            <button className="p-1 border rounded hover:bg-gray-100 transition-all">
              <RefreshCcw size={12} />
            </button>
          </div>
          </div>
        )
        )}
      </div>
     </div>
    </div>
  )
}

export default Deals