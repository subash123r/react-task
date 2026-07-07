import React from 'react'

function Cartmodel({closecart,cartItems,removefromcart}) {
  return (
   <div className="fixed inset-0 bg-black bg-opacity-5 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-80 shadow-xl">
        <h2 className="text-xl font-bold text-indigo-600 mb-4">
          Your Cart
        </h2>
        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <ul className="space-y-2">
            {cartItems.map((item) => (
              
              <li key={item.id} className="flex justify-between">
                <img src={item.image} alt={item.title} className="h-12 w-12 object-contain" />
                <span>{item.title}</span>
                <span>${item.price}</span>
                <button onClick={() => removefromcart(item.id)} className='bg-red-700 rounded-lg text-white  ' >
                  remove
                </button>
              </li>
            ))}
          </ul>
        )}

        <button
          onClick={closecart}
          className="mt-4 bg-indigo-500 text-white w-full py-2 rounded-lg hover:bg-indigo-600"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default Cartmodel