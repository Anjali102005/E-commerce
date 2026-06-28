import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Banner from '../Banner/Banner'
import Products from '../Products/Products'
import Cart from '../Cart/Cart'
import Whislist from '../Whislist/Whislist'
import OrderSummary from '../OrderSummary/OrderSummary'
import OrderPlace from '../OrderPlace/OrderPlace'

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)
  const [activePanel, setActivePanel] = useState(null)
  const [showOrderSummary, setOrderSummary] = useState(false)
   const [orderPlaced, setOrderPlaced] = useState(false)
  const [cart, setCart] = useState(()=>{
    const storeCart = localStorage.getItem('cart')
     return  storeCart? JSON.parse(storeCart) : []
  });
  const [wishlist,setWishlist] = useState([]);

  // calculations
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const totalItems = cart.reduce(
    (acc, item) => acc + item.quantity,
    0
  )

  const shippingFee = totalItems * 2
  const orderTotal = subtotal + shippingFee

  useEffect(() => {
    const changeNavbar = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', changeNavbar)

    return () => {
      window.removeEventListener('scroll', changeNavbar)
    }
  }, []);
// localStorage
  useEffect(()=>{
    localStorage.setItem('cart',JSON.stringify(cart));

  },[cart])

  const handleScroll = () => {
    const section = document.getElementById('product-section')

    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // open/close cart or wishlist
  const handlePanel = (tabName) => {
    setActivePanel((prev) => (prev === tabName ? null : tabName))
  }

  const handleclose = () => setActivePanel(null)

  // remove item
  const removeItem = (product) => {
    setCart(cart.filter((item) => item.id !== product.id))
  }

  // decrement quantity
  const quantityDecrement = (product) => {
    setCart(
      cart.map((item) =>
        item.id === product.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    )
  }

  // increment quantity
  const quantityIncrement = (product) => {
    setCart(
      cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  // add to cart
  const addToCart = (product) => {
    const alreadyAdded = cart.find((item) => item.id === product.id)

    if (alreadyAdded) {
      alert('Item is already in the cart')
      return
    }

    setCart([...cart, { ...product, quantity: 1 }])
  }

const addToWishlist = (product)=>{
  const isInWishlist = wishlist.some(item=>item.id === product.id);

  if(isInWishlist){
    setWishlist(wishlist.filter(item=>item.id !== product.id))

  }


  else{
    const addedDate = new Date().toLocaleString('en-GB')
    setWishlist([...wishlist,{...product,addedDate}])
  }
}

// clear wishlist

const clearwishlist = ()=>{
  setWishlist([]);
}



  return (
    <div>
      <Navbar
        handleScroll={handleScroll}
        setSearchTerm={setSearchTerm}
        isScrolled={isScrolled}
        handlePanel={handlePanel}
        totalItems={totalItems}
        wishlist={wishlist}
      />

      <Banner />

      <Products
        searchTerm={searchTerm}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
        wishlist={wishlist}
      />

      <Cart
        activePanel={activePanel}
        handleclose={handleclose}
        cart={cart}
        removeItem={removeItem}
        quantityIncrement={quantityIncrement}
        quantityDecrement={quantityDecrement}
        subtotal={subtotal}
        shippingFee={shippingFee}
        orderTotal={orderTotal}
        setOrderSummary={setOrderSummary}
      />

      <Whislist
        activePanel={activePanel}
        handleclose={handleclose}
        wishlist={wishlist}
        addToCart={addToCart}
        clearwishlist={clearwishlist}
      />

      {showOrderSummary && (
        <OrderSummary
          cart={cart}
          subtotal={subtotal}
          shippingFee={shippingFee}
          orderTotal={orderTotal}
          setOrderPlaced={setOrderPlaced}
           setOrderSummary={setOrderSummary}
           setCart={setCart}
        />
      )}

     
     {
      orderPlaced && 
      <OrderPlace
      setOrderPlaced={setOrderPlaced}
      />

     }
    </div>
  )
}

export default Home