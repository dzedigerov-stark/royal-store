
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h2 className="text-lg font-bold">
          {product.name}
        </h2>

        <p className="text-gray-500 mt-2">
          {product.category}
        </p>

        <p className="text-xl font-bold mt-3">
          {product.price} сом
        </p>

        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-black text-white py-3 mt-4 hover:bg-gray-800"
        >
          В корзину
        </button>
      </div>
    </div>
  )
}

export default ProductCard
