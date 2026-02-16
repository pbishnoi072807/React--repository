import React from 'react'
import { useNavigate } from 'react-router-dom';
const Navbar = () => {
  const Navigate = useNavigate()
  return (
  <nav class="bg-white shadow-md">   
  <div class="max-w-7xl mx-auto px-4">
    <div class="flex justify-between items-center h-16">
      <div class="text-2xl font-bold text-indigo-600">
        Shopping
      </div>
    <div className='flex justify-end items-center h-16 gap-2'>
         <button class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700" onClick={()=>Navigate('/Product')}>
      User
      </button>
      <button class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700" onClick={()=>Navigate('/Admin')}>
       Admin
      </button>
    </div>
    </div>
  </div>
</nav>
  );
};

export default Navbar
