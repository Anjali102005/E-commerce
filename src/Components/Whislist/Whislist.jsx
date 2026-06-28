import React from 'react'

const Whislist = ({ activePanel, handleclose, wishlist,addToCart,clearwishlist }) => {
  return (
    <div
      className={`flex flex-col justify-between gap-5 bg-zinc-100 fixed top-0 right-0 bottom-0 z-40 left-auto w-[400px] border border-zinc-300 py-7 transform transition-transform duration-300
      ${activePanel === 'wishlist' ? 'translate-x-0' : 'translate-x-full'}`}
    >
      {/* heading */}
      <div className="px-10">
        <h3 className="text-3xl font-bold text-zinc-800 text-center">
          Your Wishlist
        </h3>
      </div>

      {/* wishlist items */}
      <div className="flex-1 flex flex-col gap-2 overflow-y-auto">
        {wishlist.length === 0 ? (
          <p className="text-center text-zinc-800">
            Your Wishlist is Empty
          </p>
        ) : (
          wishlist.map((product, index) => (
            <div
              key={product.id}
              className={`flex items-center gap-3 px-5 py-3 border-y border-zinc-300
              ${index % 2 === 0 ? 'bg-blue-100' : 'bg-white'}`}
            >
              {/* image */}
              <div className="w-20 h-20">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* details */}
              <div className="flex-1">
                {/* top row */}
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-zinc-800 text-lg">
                    {product.name}
                  </h4>
                  <p className='text-sm text-zinc-500'> Added:{product.addedDate}</p>
                </div>

                {/* bottom row */}
                <div className="flex justify-between items-center mt-2">
                  <div>
                    {product.onSale && (
                      <span className="text-zinc-600 font-semibold text-lg line-through mr-4">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    )}

                    <span className="text-red-600 font-semibold text-lg">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  <button className="bg-blue-600 text-white text-sm px-5 py-[5px] rounded-full active:bg-blue-700 cursor-pointer"
                  onClick={()=>addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* buttons */}
      <div className="flex gap-x-2 px-10">
        <button
          className="bg-blue-600 text-white flex-1 h-[7vh] cursor-pointer active:bg-blue-700"
          onClick={handleclose}
        >
          Close
        </button>

        <button className="bg-blue-600 text-white flex-1 h-[7vh] cursor-pointer active:bg-blue-700"
        onClick={clearwishlist}>
          Clear All
        </button>
      </div>
    </div>
  )
}

export default Whislist