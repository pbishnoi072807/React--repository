import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer class="bg-gray-900 text-gray-300">
  <div class="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

 
    <div>
      <h2 class="text-2xl font-bold text-white">ShopKart</h2>
      <p class="mt-4 text-sm leading-relaxed">
        Best quality products at affordable prices. Shop smart, shop fast with ShopKart.
      </p>
    </div>

    
    <div>
      <h3 class="text-lg font-semibold text-white mb-4">Quick Links</h3>
      <ul class="space-y-2">
        <li><a href="#" class="hover:text-indigo-400">Home</a></li>
        <li><a href="#" class="hover:text-indigo-400">Shop</a></li>
        <li><a href="#" class="hover:text-indigo-400">About Us</a></li>
        <li><a href="#" class="hover:text-indigo-400">Contact</a></li>
      </ul>
    </div>

   
    <div>
      <h3 class="text-lg font-semibold text-white mb-4">Customer Service</h3>
      <ul class="space-y-2">
        <li><a href="#" class="hover:text-indigo-400">FAQs</a></li>
        <li><a href="#" class="hover:text-indigo-400">Return Policy</a></li>
        <li><a href="#" class="hover:text-indigo-400">Privacy Policy</a></li>
        <li><a href="#" class="hover:text-indigo-400">Terms & Conditions</a></li>
      </ul>
    </div>

  
    <div>
      <h3 class="text-lg font-semibold text-white mb-4">Subscribe</h3>
      <p class="text-sm mb-4">Get offers & updates directly in your inbox.</p>
      <div class="flex">
        <input 
          type="email" 
          placeholder="Your email" 
          class="w-full px-3 py-2 rounded-l-lg outline-none text-gray-800"
        />
        <button class="bg-indigo-600 px-4 py-2 rounded-r-lg text-white hover:bg-indigo-700">
          Send
        </button>
      </div>
    </div>

  </div>

 
  <div class="border-t border-gray-700 py-4 text-center text-sm">
    © 2026 ShopKart. All rights reserved.
  </div>
</footer>

    </div>
  )
}

export default Footer
