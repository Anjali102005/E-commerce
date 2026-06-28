import React from 'react'

const OrderSummary = ({
  cart,
  subtotal,
  shippingFee,
  setOrderSummary,
  setOrderPlaced,
  setCart
}) => {
  const orderTotal = subtotal + shippingFee

  const handlePlaceOrder = () => {
    setOrderSummary(false)
    setOrderPlaced(true)
    setCart([]);
  }

  return (
    <section className="flex justify-center items-center bg-black/95 fixed inset-0 z-40">
      <div className="bg-zinc-100 p-8 w-[600px] rounded-lg border border-zinc-300 shadow-lg">

        <h2 className="text-3xl text-zinc-800 font-bold mb-5 text-center">
          Order Summary
        </h2>

        {/* Cart Items */}
        <div className="max-h-[300px] overflow-y-auto">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center py-3 border-b border-zinc-300"
              >
                <span className="text-zinc-800">{item.name}</span>
                <span className="text-zinc-800">Qty: {item.quantity}</span>
                <span className="text-zinc-800 font-medium">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))
          ) : (
            <p className="text-center text-zinc-500 py-4">
              Your cart is empty
            </p>
          )}
        </div>

        {/* Price Summary */}
        <div className="mt-6">
          <div className="flex justify-between py-2">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between py-2">
            <span>Shipping & Handling</span>
            <span>${shippingFee.toFixed(2)}</span>
          </div>

          <div className="flex justify-between py-3 mt-2 border-t border-zinc-300 mb-5">
            <span className="text-blue-600 font-bold text-xl">
              Order Total
            </span>
            <span className="text-blue-600 font-bold text-xl">
              ${orderTotal.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex mt-10 gap-x-3">
          <button
            className="bg-zinc-800 flex-1 py-3 active:bg-zinc-900 text-white rounded-lg cursor-pointer"
            onClick={() => setOrderSummary(false)}
          >
            Cancel
          </button>

          <button
            className="bg-blue-600 flex-1 py-3 active:bg-blue-700 text-white rounded-lg cursor-pointer"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>

      </div>
    </section>
  )
}

export default OrderSummary