import React from 'react'

function Navbar({ opencart,cartcount}) {
  return (
    <nav className='p-4 bg-indigo-500 text-white flex justify-between items-center'>
         <h1 className='text-2xl font-bold '>v8-store</h1>
         <button onClick={opencart} className='bg-yellow-400 text-black px-4 py-2 rounded-xl' >Cart{cartcount}</button>
    </nav>
  )
}

export default Navbar