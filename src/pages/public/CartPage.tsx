/**
 * Cart page
 */

import { Link } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalAmount, totalItems } = useCart()
  const { user } = useAuth()

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Your cart is empty</h1>
        <Link to="/shop" className="mt-4 inline-block text-primary-700 hover:underline">
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        Cart ({totalItems} {totalItems === 1 ? 'item' : 'items'})
      </h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={`${item.productId}-${item.variantId || 'default'}`}
            className="flex gap-4 border border-gray-200 rounded-lg p-4"
          >
            <div className="flex-1">
              <p className="font-medium text-gray-900">{item.name}</p>
              {(item.size || item.color) && (
                <p className="text-sm text-gray-500">
                  {[item.size, item.color].filter(Boolean).join(' / ')}
                </p>
              )}
              <p className="mt-1 text-sm font-semibold text-primary-800">
                ₦{item.price.toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) =>
                  updateQuantity(item.productId, Number(e.target.value), item.variantId)
                }
                className="w-16 border border-gray-300 rounded px-2 py-1 text-sm"
              />
              <button
                onClick={() => removeItem(item.productId, item.variantId)}
                className="text-sm text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t pt-6">
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>₦{totalAmount.toLocaleString()}</span>
        </div>

        {user ? (
          <Link
            to="/checkout"
            className="mt-4 block w-full text-center bg-primary-600 text-white py-3 rounded-md font-medium hover:bg-primary-700"
          >
            Proceed to Checkout
          </Link>
        ) : (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600 mb-3">
              Please log in or create an account to checkout.
            </p>
            <div className="flex gap-3 justify-center">
              <Link
                to="/login"
                className="bg-primary-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-primary-700"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="border border-primary-600 text-primary-700 px-5 py-2 rounded-md text-sm font-medium hover:bg-primary-50"
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
