import { Edit, Package } from 'lucide-react';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
}

export function ProductCard({ product, onEdit }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 flex items-center justify-center">
        <Package className="w-16 h-16 text-blue-500" />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-lg text-gray-800 line-clamp-1">
            {product.name}
          </h3>
          <button
            onClick={() => onEdit(product)}
            className="text-gray-400 hover:text-blue-500 transition-colors"
            title="Edit Product"
          >
            <Edit className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold text-gray-900">
            ₹{product.price}
          </span>
          <span className="text-sm px-2 py-1 bg-gray-100 text-gray-700 rounded">
            {product.category}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className={`${product.stock > 10 ? 'text-green-600' : 'text-orange-600'}`}>
            Stock: {product.stock}
          </span>
          <span className={`px-2 py-1 rounded text-xs ${
            product.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
          }`}>
            {product.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>
    </div>
  );
}
