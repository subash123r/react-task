import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './assets/Components/Navbar'
import Product from './assets/Components/Product'
import Cartmodel from './assets/Components/Cartmodel'


function App() {
  const [cartItems, setCartItems] = useState([]);
  const [Iscartopen, setIscartopen] = useState(false)

  const opencart=()=>(
      setIscartopen(true)
  )

   const closecart=()=>(
      setIscartopen(false)
  )

const removefromcart = (productid) => {
  setCartItems(cartItems.filter((item) => item.id !== productid));
};

  return (
    <>
     <Navbar cartcount={cartItems.length} opencart={opencart} />
     <Product cartItems={cartItems} setCartItems={setCartItems} />
     {
      Iscartopen &&  (
        <Cartmodel closecart={closecart} cartItems={cartItems} removefromcart={removefromcart}/>
      )
     }
    </>
  )
}

export default App
