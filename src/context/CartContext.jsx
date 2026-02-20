import { createContext, useState, useContext, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [state, setState] = useState(() => {
    const ls = localStorage.getItem('cart')
    const initialCart = ls ? JSON.parse(ls) : []
    return { cart: initialCart }
  })
  const { cart } = state

  const addToCart = (product) => {
    const updatedCart = [...cart]
    const index = cart.findIndex((item) => item.id === product.id)
    if (index !== -1) {
      updatedCart[index].qty += 1
    } else {
      updatedCart.push({ ...product, qty: 1 })
    }
    setState({ cart: updatedCart })
  }

  const removeFromCart = (id) => {
    setState((p) => ({ cart: p.cart.filter((i) => i.id !== id) }))
  }

  const clearCart = () => setState({ cart: [] })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])
  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
