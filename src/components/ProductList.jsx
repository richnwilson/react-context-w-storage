import ProductCard from './ProductCard'
import Loader from './Loader'
import { useProducts } from '../context/ProductContext'
const ProductList = () => {
  const { products, loading, error } = useProducts()
  return (
    <>
      {loading && <Loader />}
      {error && <p className='error'>{error}</p>}
      {!loading && !error && (
        <div className='grid grid-cols1 sm:grid-cols-2 md:grid-cols-3'>
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No data available</p>
          )}
        </div>
      )}
    </>
  )
}

export default ProductList
