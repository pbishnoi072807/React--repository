import React from 'react'
import shirt from '../src/shirt.webp'
import jeans from '../src/jeans.webp'
import gown from '../src/gown.webp'
import shoes from '../src/shoes.webp'
import shirt2 from '../src/shirt2.webp'
import jeans2 from '../src/jeans2.webp'
import gown2 from '../src/gown2.webp'
import shoes2 from '../src/shoes2.webp'

const Product = () => {
  return (
    <div>
      <section class="bg-gray-50 py-12">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-10">
            <h2 class="text-3xl font-bold text-gray-800">Featured Products</h2>
            <p class="text-gray-500 mt-2">Best products at best price</p>
          </div>


          <div class="flex flex-wrap -mx-3">

            <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3 mb-6">
              <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
                <img src={jeans} alt="product" class="rounded-lg w-full h-52 object-cover" />
                <h3 class="mt-4 font-semibold text-lg">Jeans</h3>
                <p class="text-gray-500 text-sm">Comfortable slim-fit denim for daily wear</p>
                <div class="flex justify-between items-center mt-3">
                  <span class="text-xl font-bold text-indigo-600">₹999</span>

                </div>
              </div>
            </div>
            <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3 mb-6">
              <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
                <img src={shirt} alt="product" class="rounded-lg w-full h-52 object-cover" />
                <h3 class="mt-4 font-semibold text-lg">Shirt</h3>
                <p class="text-gray-500 text-sm">Stylish cotton shirt for casual & formal look</p>
                <div class="flex justify-between items-center mt-3">
                  <span class="text-xl font-bold text-indigo-600">₹799</span>

                </div>
              </div>
            </div>

            <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3 mb-6">
              <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
                <img src={shoes} alt="product" class="rounded-lg w-full h-52 object-cover" />
                <h3 class="mt-4 font-semibold text-lg">Shoes</h3>
                <p class="text-gray-500 text-sm">Lightweight running shoes with extra comfort</p>
                <div class="flex justify-between items-center mt-3">
                  <span class="text-xl font-bold text-indigo-600">₹1299</span>

                </div>
              </div>
            </div>

            <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3 mb-6">
              <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
                <img src={gown} alt="product" class="rounded-lg w-full h-52 object-cover" />
                <h3 class="mt-4 font-semibold text-lg">Gown</h3>
                <p class="text-gray-500 text-sm">Elegant party wear gown with premium fabric</p>
                <div class="flex justify-between items-center mt-3">
                  <span class="text-xl font-bold text-indigo-600">₹599</span>

                </div>
              </div>
            </div>

            <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3 mb-6">
              <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
                <img src={jeans2} alt="product" class="rounded-lg w-full h-52 object-cover" />
                <h3 class="mt-4 font-semibold text-lg">Jeans</h3>
                <p class="text-gray-500 text-sm">Lightweight running shoes with extra comfort</p>
                <div class="flex justify-between items-center mt-3">
                  <span class="text-xl font-bold text-indigo-600">₹1299</span>

                </div>
              </div>
            </div>

            <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3 mb-6">
              <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
                <img src={shirt2} alt="product" class="rounded-lg w-full h-52 object-cover" />
                <h3 class="mt-4 font-semibold text-lg">Shirt</h3>
                <p class="text-gray-500 text-sm">Elegant party wear gown with premium fabric</p>
                <div class="flex justify-between items-center mt-3">
                  <span class="text-xl font-bold text-indigo-600">₹599</span>

                </div>
              </div>
            </div>

            <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3 mb-6">
              <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
                <img src={shoes2} alt="product" class="rounded-lg w-full h-52 object-cover" />
                <h3 class="mt-4 font-semibold text-lg">Shoes</h3>
                <p class="text-gray-500 text-sm">Lightweight running shoes with extra comfort</p>
                <div class="flex justify-between items-center mt-3">
                  <span class="text-xl font-bold text-indigo-600">₹1299</span>

                </div>
              </div>
            </div>

            <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-3 mb-6">
              <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
                <img src={gown2} alt="product" class="rounded-lg w-full h-52 object-cover" />
                <h3 class="mt-4 font-semibold text-lg">Gown</h3>
                <p class="text-gray-500 text-sm">Elegant party wear gown with premium fabric</p>
                <div class="flex justify-between items-center mt-3">
                  <span class="text-xl font-bold text-indigo-600">₹599</span>

                </div>
              </div>
            </div>


          </div>
        </div>
      </section>
    </div>


  )
}

export default Product
