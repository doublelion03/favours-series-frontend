/**
 * Shop / Product listing page
 */

import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getProducts, getCategories } from '../../services/api'
import { Product, Category } from '../../types'

export default function ShopPage() {
  const { categorySlug } = useParams()
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search') || ''

  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const [prodRes, catRes] = await Promise.all([
          getProducts({ category: categorySlug, search: search || undefined }),
          getCategories(),
        ])
        setProducts(prodRes.data.products || [])
        setCategories(catRes.data || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [categorySlug, search])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar filters */}
        <aside className="w-full md:w-56 shrink-0">
          <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                to="/shop"
                className={!categorySlug ? 'text-primary-700 font-medium' : 'text-gray-600 hover:text-primary-700'}
              >
                All Products
              </Link>
            </li>
            {categories.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/shop/${cat.slug}`}
                  className={categorySlug === cat.slug ? 'text-primary-700 font-medium' : 'text-gray-600 hover:text-primary-700'}
                >
                  {cat.name}
                </Link>
                {cat.children && cat.children.length > 0 && (
                  <ul className="ml-3 mt-1 space-y-1">
                    {cat.children.map((child) => (
                      <li key={child.id}>
                        <Link
                          to={`/shop/${child.slug}`}
                          className={categorySlug === child.slug ? 'text-primary-700 font-medium' : 'text-gray-500 hover:text-primary-700'}
                        >
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-gray-900 mb-6">
            {categorySlug ? categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1) : 'All Products'}
          </h1>

          {loading ? (
            <p className="text-gray-500">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="text-gray-500">No products found.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  className="group border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition"
                >
                  <div className="aspect-square bg-gray-100">
                    {product.images?.[0] ? (
                      <img
                        src={product.images[0].url.startsWith('http') ? product.images[0].url : `${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000'}${product.images[0].url}`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-primary-700">
                      {product.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-primary-800">
                      ₦{Number(product.price).toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
