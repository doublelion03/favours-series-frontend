/**
 * Product detail page
 * - Does not auto-select out-of-stock variants
 * - Requires valid in-stock variant when variants exist
 * - Quantity capped to available stock
 */

import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductBySlug } from '../../services/api'
import { Product, ProductVariant } from '../../types'
import { useCart } from '../../contexts/CartContext'

export default function ProductPage() {
  const { slug } = useParams()
  const { addItem } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      if (!slug) return
      try {
        const res = await getProductBySlug(slug)
        setProduct(res.data)
        const firstAvailable = res.data.variants?.find((v: ProductVariant) => v.stock > 0)
        setSelectedVariant(firstAvailable || null)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [slug])

  const hasVariants = !!(product?.variants && product.variants.length > 0)
  const maxStock = selectedVariant ? selectedVariant.stock : 99

  const canAddToCart = () => {
    if (!product) return false
    if (hasVariants && !selectedVariant) return false
    if (selectedVariant && selectedVariant.stock <= 0) return false
    if (quantity < 1 || quantity > maxStock) return false
    return true
  }

  const handleAddToCart = () => {
    if (!product) return
    setError('')

    if (hasVariants && !selectedVariant) {
      setError('Please select an available option.')
      return
    }
    if (selectedVariant && selectedVariant.stock < quantity) {
      setError('Not enough stock for the selected quantity.')
      return
    }

    addItem({
      productId: product.id,
      variantId: selectedVariant?.id || null,
      name: product.name,
      price: Number(product.price),
      quantity,
      size: selectedVariant?.size,
      color: selectedVariant?.color,
      image: product.images?.[0]?.url,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>
  if (!product) return <div className="p-8 text-center text-gray-500">Product not found.</div>

  const imageUrl = product.images?.[0]?.url
    ? product.images[0].url.startsWith('http')
      ? product.images[0].url
      : `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}${product.images[0].url}`
    : null

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
          )}
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{product.name}</h1>
          <div className="mt-2 flex items-center gap-3">
            <p className="text-xl font-bold text-primary-800">
              ₦{Number(product.price).toLocaleString()}
            </p>
            {product.compareAtPrice && Number(product.compareAtPrice) > Number(product.price) && (
              <p className="text-sm text-gray-400 line-through">
                ₦{Number(product.compareAtPrice).toLocaleString()}
              </p>
            )}
          </div>

          {product.description && (
            <p className="mt-4 text-gray-600 whitespace-pre-line">{product.description}</p>
          )}

          {hasVariants && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select option</label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const unavailable = v.stock <= 0
                  return (
                    <button
                      key={v.id}
                      onClick={() => {
                        if (!unavailable) {
                          setSelectedVariant(v)
                          setQuantity(1)
                          setError('')
                        }
                      }}
                      disabled={unavailable}
                      className={`px-3 py-1.5 border rounded text-sm ${
                        selectedVariant?.id === v.id
                          ? 'border-primary-600 bg-primary-50 text-primary-800'
                          : unavailable
                          ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {[v.size, v.color].filter(Boolean).join(' / ') || 'Default'}
                      {unavailable && ' (Out of stock)'}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <label className="text-sm font-medium text-gray-700">Quantity</label>
            <input
              type="number"
              min={1}
              max={maxStock}
              value={quantity}
              onChange={(e) => {
                const val = Math.max(1, Math.min(maxStock, Number(e.target.value) || 1))
                setQuantity(val)
              }}
              className="w-20 border border-gray-300 rounded px-2 py-1.5 text-sm"
            />
            {selectedVariant && (
              <span className="text-xs text-gray-500">{selectedVariant.stock} available</span>
            )}
          </div>

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

          <button
            onClick={handleAddToCart}
            disabled={!canAddToCart()}
            className="mt-6 w-full sm:w-auto bg-primary-600 text-white px-6 py-3 rounded-md font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {added ? 'Added to cart' : 'Add to Cart'}
          </button>

          <div className="mt-4">
            <Link to="/shop" className="text-sm text-primary-700 hover:underline">
              ← Back to shop
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
