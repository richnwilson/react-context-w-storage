import { createContext, useState, useEffect, useContext } from 'react'
import axios from 'axios'

const ProductContext = createContext()

export function ProductProvider({ children }) {
  const [state, setState] = useState({
    products: [],
    loading: true,
    error: false,
  })
  const { products, loading, error } = state

  useEffect(() => {
    ;(async () => {
      try {
        const { data = [] } = await axios(`${import.meta.env.VITE_API}`)
        setState({ ...state, products: data, error: false, loading: false })
      } catch (e) {
        setState({
          ...state,
          coins: [],
          error: e?.message || 'General Error',
          loading: false,
        })
      }
    })()
  }, [])

  return (
    <ProductContext.Provider value={{ products, loading, error }}>
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts() {
  return useContext(ProductContext)
}
