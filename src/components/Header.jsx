import { FaShoppingCart, FaTrash } from 'react-icons/fa'
import { useCart } from '../context/CartContext'
import { useState } from 'react'

const Header = () => {
  const [state, setState] = useState({ showDropdown: false })
  const { showDropdown } = state
  const { cart, removeFromCart, clearCart } = useCart()
  const itemCount = cart.reduce((acc, curr) => acc + curr.qty, 0)
  const total = cart
    .reduce((acc, curr) => acc + curr.price * curr.qty, 0)
    .toFixed(2)
  return (
    <header className='bg-white shadow-md p-4 flex justify-between items-center'>
      <h1 className='text-2xl font-bold text-blue-600'>My Shopping App</h1>
      <div className='relative'>
        <button
          onClick={() => setState({ showDropdown: !showDropdown })}
          className='cursor-pointer'
        >
          <FaShoppingCart className='text-2xl text-gray-700' />
          {itemCount > 0 && (
            <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full'>
              {itemCount}
            </span>
          )}
        </button>
        {showDropdown && (
          <div className='absolute right-0 mt-2 w-80 bg-white border rounded shadow-lg z-50'>
            <div className='p-4'>
              <h2 className='font-semi-bold text-l mb-2'>Cart Items</h2>
              {cart.length > 0 ? (
                <>
                  <ul className='max-h-60 overflow-y-auto divide-y divide-gray-200'>
                    {cart.map(({ id, name, qty, price }) => (
                      <li
                        key={id}
                        className='flex justify-between items-center py-2'
                      >
                        <div>
                          <p className='font-semi-bold'>{name}</p>
                          <p className='text-sm text-gray-500'>
                            {qty} x ${price}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(id)}
                          className='text-red-500 cursor-pointer'
                        >
                          <FaTrash />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className='mt-4 flex justify-between font-semi-bold'>
                    <span>Total</span>
                    <span>${total}</span>
                  </div>
                  <button
                    onClick={clearCart}
                    className='mt-3 w-full bg-red-500 text-white py-1 rounded transition hover:bg-red-600'
                  >
                    Clear Cart
                  </button>
                </>
              ) : (
                <p className='text-gray-500 text-sm'>Cart is empty.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
