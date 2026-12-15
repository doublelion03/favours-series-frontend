/**
 * Admin Products page
 * Create product with Featured flag + image upload
 */

import { useEffect, useState } from 'react'
import {
  getProducts,
  createProduct,
  deleteProduct,
  getCategories,
  uploadProductImage,
} from '../../services/api'
import { Product, Category } from '../../types'

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    categoryId: '',
    isFeatured: false,
  })
  const [uploadingId, setUploadingId] = useState<string | null>(null)

  const load = async () => {
    setLoading(true)
    try {
      const [p, c] = await Promise.all([getProducts({ limit: 100 }), getCategories()])
      setProducts(p.data.products || [])
      setCategories(c.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await createProduct({
        name: form.name,
        description: form.description,
        price: Number(form.price),
        categoryId: form.categoryId,
        isFeatured: form.isFeatured,
      })
      setShowForm(false)
      setForm({ name: '', description: '', price: '', categoryId: '', isFeatured: false })
      load()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to create product')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return
    try {
      await deleteProduct(id)
      load()
    } catch {
      alert('Failed to delete')
    }
  }

  const handleImageUpload = async (productId: string, file: File | null) => {
    if (!file) return
    setUploadingId(productId)
    try {
      await uploadProductImage(productId, file)
      load()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Image upload failed')
    } finally {
      setUploadingId(null)
    }
  }

  const flatCategories: { id: string; name: string }[] = []
  categories.forEach((c) => {
    flatCategories.push({ id: c.id, name: c.name })
    c.children?.forEach((child) => {
      flatCategories.push({ id: child.id, name: `${c.name} → ${child.name}` })
    })
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary-600 text-white px-4 py-2 rounded-md text-sm hover:bg-primary-700"
        >
          {showForm ? 'Cancel' : 'Add Product'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white border rounded-lg p-4 mb-6 space-y-3">
          <input
            required
            placeholder="Product name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border rounded px-3 py-2 text-sm"
          />
          <textarea
            required
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border rounded px-3 py-2 text-sm"
            rows={3}
          />
          <input
            required
            type="number"
            placeholder="Price (₦)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full border rounded px-3 py-2 text-sm"
          />
          <select
            required
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">Select category</option>
            {flatCategories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
              className="rounded border-gray-300"
            />
            Mark as Featured (shows on homepage)
          </label>

          <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded text-sm">
            Create Product
          </button>
        </form>
      )}

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="bg-white border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Price</th>
                <th className="text-left p-3">Category</th>
                <th className="text-left p-3">Featured</th>
                <th className="text-left p-3">Image</th>
                <th className="text-right p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="p-3 font-medium">{p.name}</td>
                  <td className="p-3">₦{Number(p.price).toLocaleString()}</td>
                  <td className="p-3">{p.category?.name || '—'}</td>
                  <td className="p-3">{p.isFeatured ? 'Yes' : '—'}</td>
                  <td className="p-3">
                    <label className="text-xs text-primary-700 hover:underline cursor-pointer">
                      {uploadingId === p.id ? 'Uploading...' : 'Upload'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploadingId === p.id}
                        onChange={(e) => handleImageUpload(p.id, e.target.files?.[0] || null)}
                      />
                    </label>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-red-600 hover:underline text-xs"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <p className="p-4 text-gray-500 text-center">No products yet.</p>
          )}
        </div>
      )}
    </div>
  )
}
